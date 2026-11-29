"""
Automated Blueprint Watcher & Question Bank Sync Agent
Checks official certification blueprint sources every 5-10 days (via GitHub Actions cron),
detects domain weightage or exam format changes using Gemini structured extraction,
and automatically regenerates affected question domains + commits updates.
"""
import os
import sys
import json
import hashlib
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional
import urllib.request

from pydantic import BaseModel, Field
from google import genai
from google.genai import types

ROOT_DIR = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT_DIR / "public" / "data" / "catalog.json"
STATE_PATH = ROOT_DIR / "pipeline" / "blueprint_watch_state.json"


class DomainSpec(BaseModel):
    name: str
    weight: int


class ExtractedBlueprint(BaseModel):
    changed_from_current: bool = Field(
        description="True ONLY if official exam question count, duration, pass mark, or domain weights clearly differ from the current catalog entry."
    )
    effective_date_label: str = Field(
        description="Human-readable effective date or version label found on the page, e.g., 'Effective Dec 7, 2026' or 'Updated Jan 30, 2027'."
    )
    exam_question_count: Optional[int] = None
    duration_minutes: Optional[int] = None
    pass_mark_display: Optional[str] = None
    domains: List[DomainSpec] = []
    change_summary: str = Field(
        description="Concise 1-sentence summary of what changed, or 'No blueprint changes detected.'"
    )


def fetch_page_text(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; CertPrepBlueprintWatcher/1.0)"
        },
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        raw = resp.read().decode("utf-8", errors="ignore")
    # Strip scripts/styles and collapse whitespace
    import re
    cleaned = re.sub(r"<script[\s\S]*?</script>", " ", raw, flags=re.I)
    cleaned = re.sub(r"<style[\s\S]*?</style>", " ", cleaned, flags=re.I)
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned[:28000]


def load_state() -> dict:
    if STATE_PATH.exists():
        try:
            return json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"hashes": {}, "last_run": None}


def save_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, indent=2), encoding="utf-8")


def main() -> None:
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("[blueprint-watcher] GEMINI_API_KEY not set; skipping check.")
        sys.exit(0)

    client = genai.Client(api_key=api_key)
    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    state = load_state()
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    updated_exams = []

    for cert in catalog:
        source_url = cert.get("officialSourceUrl")
        if not source_url:
            continue

        print(f"[blueprint-watcher] Checking {cert['code']} ({source_url})...")
        try:
            page_text = fetch_page_text(source_url)
        except Exception as exc:
            print(f"  -> Fetch skipped ({exc})")
            continue

        content_hash = hashlib.sha256(page_text.encode("utf-8")).hexdigest()
        prev_hash = state["hashes"].get(cert["id"])
        state["hashes"][cert["id"]] = content_hash

        # Skip LLM call if page text hash is identical to last run
        if prev_hash == content_hash:
            cert["lastVerifiedDate"] = today_str
            print(f"  -> Unchanged (hash match). Verified date refreshed to {today_str}.")
            continue

        prompt = f"""
Compare the current CertPrep Hub catalog entry for {cert['title']} ({cert['code']}) against the live official certification webpage text below.

CURRENT CATALOG ENTRY:
{json.dumps({
    "examQuestionCount": cert["examQuestionCount"],
    "durationMinutes": cert["durationMinutes"],
    "passMarkDisplay": cert["passMarkDisplay"],
    "blueprintVersion": cert.get("blueprintVersion", ""),
    "domains": cert["domains"],
}, indent=2)}

LIVE WEBPAGE TEXT:
{page_text}

Rules:
- Set changed_from_current=true ONLY if official question counts, time limit, passing score, or domain weight percentages have explicitly changed.
- Ensure extracted domain weights sum to 100 when domains are returned.
"""

        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=ExtractedBlueprint,
                    temperature=0.1,
                ),
            )
            result = ExtractedBlueprint.model_validate_json(response.text)
        except Exception as exc:
            print(f"  -> Extraction error for {cert['code']}: {exc}")
            continue

        cert["lastVerifiedDate"] = today_str

        if result.changed_from_current and result.domains:
            total_w = sum(d.weight for d in result.domains)
            if total_w == 100:
                print(f"  -> CHANGE DETECTED for {cert['code']}: {result.change_summary}")
                cert["domains"] = [{"name": d.name, "weight": d.weight} for d in result.domains]
                if result.exam_question_count:
                    cert["examQuestionCount"] = result.exam_question_count
                if result.duration_minutes:
                    cert["durationMinutes"] = result.duration_minutes
                if result.pass_mark_display:
                    cert["passMarkDisplay"] = result.pass_mark_display
                if result.effective_date_label:
                    cert["blueprintVersion"] = f"Updated • {result.effective_date_label}"
                updated_exams.append(cert["id"])
            else:
                print(f"  -> Ignored partial domain extraction (sum={total_w} != 100)")
        else:
            print(f"  -> Confirmed current: {result.change_summary}")

    CATALOG_PATH.write_text(json.dumps(catalog, indent=2) + "\n", encoding="utf-8")
    state["last_run"] = today_str
    save_state(state)

    # Regenerate / rebalance question banks for any certification whose blueprint changed
    for exam_id in updated_exams:
        print(f"[blueprint-watcher] Re-syncing 500-question bank for {exam_id}...")
        subprocess.run(
            [sys.executable, str(ROOT_DIR / "pipeline" / "generate_bank.py"), "--exam", exam_id, "--count", "500"],
            check=False,
        )

    print(f"[blueprint-watcher] Done. Updated exams: {updated_exams or 'None'}")


if __name__ == "__main__":
    main()
