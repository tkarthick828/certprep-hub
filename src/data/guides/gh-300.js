export const guide = {
  "id": "gh-300",
  "code": "GH-300",
  "title": "GitHub Copilot Certification",
  "provider": "GitHub",
  "topics": [
    {
      "id": "gh-01",
      "domain": "How GitHub Copilot works and handles data",
      "title": "How Copilot Builds Prompt Context",
      "definition": "GitHub Copilot constructs prompts dynamically from the cursor location, open editor tabs, neighboring files, and chat context.",
      "characteristics": [
        "Keep related interface definitions, type schemas, and sample tests open in adjacent editor tabs.",
        "Write clear function names, type annotations, and descriptive docstrings before generating implementations.",
        "Provide concrete input/output examples in comments (few-shot prompting) for complex regex or data transformations."
      ],
      "examTip": "Closing irrelevant tabs and opening the target interface file immediately improves inline completion relevance.",
      "quickCheck": {
        "question": "How does Copilot discover custom TypeScript interfaces defined in another file of your repo?",
        "answer": "By prioritizing open editor tabs and semantically related neighboring files in the workspace."
      },
      "commonTrap": "Expecting inline autocomplete to read 5,000 closed files across the repo instead of open editor tabs."
    },
    {
      "id": "gh-02",
      "domain": "Prompt crafting and prompt engineering",
      "title": "Repository Custom Instructions (.github/copilot-instructions.md)",
      "definition": "Repository-level custom instructions automatically prepend team coding standards and tech stack rules to Copilot Chat prompts.",
      "characteristics": [
        "Store team-wide guidelines in .github/copilot-instructions.md at the root of the repository.",
        "Specify preferred test frameworks (e.g., Vitest vs. Jest), error-handling conventions, and API patterns.",
        "Use prompt files (.github/prompts/*.prompt.md) for reusable task-specific workflows like PR checklists."
      ],
      "examTip": "Custom instructions apply automatically to Copilot Chat in that repo without repeating rules in every prompt.",
      "quickCheck": {
        "question": "Where should you commit team-wide Copilot Chat conventions so every contributor inherits them automatically?",
        "answer": ".github/copilot-instructions.md"
      },
      "commonTrap": "Leaving coding standards inside Chat prompts every morning instead of committing `.github/copilot-instructions.md`."
    },
    {
      "id": "gh-03",
      "domain": "Developer use cases for AI",
      "title": "Copilot Chat Participants & Slash Commands",
      "definition": "Chat participants (@workspace, @terminal, @vscode) and slash commands (/tests, /fix, /explain, /doc) scope Copilot Chat to specific contexts.",
      "characteristics": [
        "@workspace indexes the full repository to answer multi-file architecture and cross-module questions.",
        "/tests generates unit tests matching existing test patterns; /fix proposes patches for compiler/runtime errors.",
        "@terminal inspects shell commands and diagnoses CLI error output."
      ],
      "examTip": "Use @workspace when a question spans multiple files rather than just the active selection.",
      "quickCheck": {
        "question": "Which chat participant should you invoke to ask where authentication middleware is wired across the entire repository?",
        "answer": "@workspace"
      },
      "commonTrap": "Expecting slash commands like `/tests` alone to cover undocumented business invariants without explicit edge cases."
    },
    {
      "id": "gh-04",
      "domain": "Privacy fundamentals and context exclusions",
      "title": "Content Exclusions & Public Code Matching Filter",
      "definition": "GitHub Copilot Business and Enterprise offer administrative controls to protect confidential files and prevent public code duplication.",
      "characteristics": [
        "Content Exclusions block Copilot from reading or suggesting code in specified file paths (e.g., secrets/**, *.env, keys/*).",
        "Public code matching filter suppresses suggestions that verbatim match ~150+ characters of public GitHub repositories.",
        "Business and Enterprise tiers exclude customer prompts and suggestions from training GitHub’s base models."
      ],
      "examTip": "Content Exclusions configured at the Organization level cannot be overridden by individual repository admins.",
      "quickCheck": {
        "question": "How do you prevent Copilot from indexing or suggesting completions inside a repository’s /compliance-secrets folder?",
        "answer": "Configure Content Exclusions in repository or organization Copilot settings."
      },
      "commonTrap": "Treating Content Exclusions as replacement for secret scanning/gitignore on sensitive `.env` files."
    },
    {
      "id": "gh-05",
      "domain": "Responsible AI",
      "title": "Copilot Code Review, Autofix & Limitations",
      "definition": "AI-generated code accelerates development but requires human verification, security scanning, and test validation.",
      "characteristics": [
        "Copilot can hallucinate deprecated library APIs or subtle edge-case bugs if prompts lack version context.",
        "Pair Copilot with GitHub Advanced Security (CodeQL + Secret Scanning) to catch vulnerabilities before merge.",
        "Copilot Autofix suggests targeted remediation patches for CodeQL security alerts in pull requests."
      ],
      "examTip": "Developers remain accountable for reviewing, testing, and licensing compliance of all Copilot-assisted code.",
      "quickCheck": {
        "question": "Which GitHub feature automatically generates remediation suggestions for CodeQL security alerts on a Pull Request?",
        "answer": "GitHub Copilot Autofix."
      },
      "commonTrap": "Merging Copilot Autofix or suggested snippets straight to production without running unit tests & SAST review."
    },
    {
      "id": "gh-06",
      "domain": "GitHub Copilot plans and features",
      "title": "Copilot Individual vs. Business vs. Enterprise",
      "definition": "GitHub Copilot tiers differ in centralized policy governance, audit logging, and organization-wide knowledge bases.",
      "characteristics": [
        "Copilot Business adds org-wide policy management, Content Exclusions, audit logs, and IP indemnity.",
        "Copilot Enterprise adds organization Knowledge Bases (indexing internal docs/Markdown) and PR summary generation.",
        "Usage Metrics API tracks seat adoption, acceptance rates, and language breakdowns across teams."
      ],
      "examTip": "Need Copilot Chat grounded in internal Markdown documentation sets across multiple repos? Choose Copilot Enterprise.",
      "quickCheck": {
        "question": "Which Copilot plan introduces custom organization Knowledge Bases for indexing internal engineering documentation?",
        "answer": "GitHub Copilot Enterprise."
      },
      "commonTrap": "Expecting GitHub Copilot Business to include GitHub.com Repository Knowledge Bases (Enterprise-only)."
    },
    {
      "id": "gh-07",
      "domain": "Testing with GitHub Copilot",
      "title": "Unit Testing Workflows with `/tests`, Fixtures & Edge-Case Prompts",
      "definition": "Effective testing with GitHub Copilot pairs contextual scoping (`@workspace`, active implementation tab open) with explicit assertions, mocking rules, and `/tests` generation.",
      "characteristics": [
        "Keep the source module open AND mention your target framework (`Vitest`, `Jest`, `Pytest`, `JUnit`) + mocking style (`vi.mock`, `unittest.mock`) cleanly in prompts.",
        "Select a specific function and run `/tests` in Inline Chat / Copilot Chat to scaffold happy-path, null/boundary, and exception-throwing tests.",
        "Specify repo-wide testing standards inside `.github/copilot-instructions.md` so Copilot stops defaulting to legacy test runners."
      ],
      "examTip": "Copilot generates weak \"happy path only\" tests unless you explicitly prompt for boundary inputs, error branches, and framework conventions.",
      "commonTrap": "Blindly trusting generated assertions without running the test suite — Copilot can mock away the real bug or assert incorrect expected values.",
      "quickCheck": {
        "question": "A team uses Pytest with `pytest-mock`, yet `/tests` keeps generating standard `unittest.TestCase` classes. How do you fix this repo-wide?",
        "answer": "Document Pytest + `pytest-mock` conventions inside `.github/copilot-instructions.md` and mention edge-case inputs in the prompt."
      }
    },
    {
      "id": "gh-08",
      "domain": "Developer use cases for AI",
      "title": "Enterprise Workflows: Copilot Knowledge Bases, PR Summaries & CLI",
      "definition": "Beyond IDE autocomplete, Copilot accelerates code reviews, automated pull request summaries, terminal commands (`gh copilot suggest/explain`), and multi-repo Knowledge Base Q&A.",
      "characteristics": [
        "Copilot Enterprise enables Organization Knowledge Bases—indexing curated Markdown docs across multiple GitHub repos for grounded Chat.",
        "Pull Request Summaries in Copilot Enterprise generate change overviews and highlight affected files directly inside GitHub PR descriptions.",
        "GitHub Copilot in the CLI (`gh copilot suggest` / `gh copilot explain`) translates natural language into shell/git/gh commands safely before execution."
      ],
      "examTip": "Remember: Knowledge Bases and GitHub.com Pull Request Summaries require **Copilot Enterprise** (not Copilot Business or Individual).",
      "commonTrap": "Assuming Copilot Business includes GitHub.com Knowledge Bases indexing internal Markdown wikis across repositories.",
      "quickCheck": {
        "question": "Which GitHub Copilot tier is required so developers can chat on GitHub.com grounded in cross-repository internal Markdown Knowledge Bases?",
        "answer": "GitHub Copilot Enterprise."
      }
    },
    {
      "id": "gh300-09",
      "domain": "Responsible AI",
      "title": "Mitigating Bias and Ensuring Fairness in AI-Generated Code",
      "definition": "Responsible AI principles require developers to actively evaluate GitHub Copilot outputs for algorithmic bias, systemic inequities, and unintended stereotypes present in training data.",
      "characteristics": [
        "Requires active human oversight and review for all generated code suggestions",
        "Identifies potential security vulnerabilities and non-inclusive language in prompts",
        "Encourages diversity in prompt crafting to avoid skewed or narrow code implementations"
      ],
      "examTip": "Always select answers that position the human developer as the ultimate decision-maker responsible for code correctness and ethical compliance.",
      "commonTrap": "Assuming that GitHub Copilot automatically screens out all biased patterns or that the AI possesses moral intent.",
      "quickCheck": {
        "question": "Who holds ultimate responsibility for verifying the ethical compliance and correctness of Copilot-generated code?",
        "answer": "The human developer."
      }
    },
    {
      "id": "gh300-10",
      "domain": "GitHub Copilot plans and features",
      "title": "GitHub Copilot Business Seat Management and Provisioning",
      "definition": "Copilot Business requires organization or enterprise administrators to explicitly assign and manage seats for individual members to grant access to the extension.",
      "characteristics": [
        "Licenses are managed via organization settings under the Copilot tab",
        "Seats can be assigned to individual users or entire security groups depending on policy",
        "Removing a seat immediately revokes the user's access to Copilot features across all IDEs"
      ],
      "examTip": "Remember that purchasing a Copilot Business subscription does not automatically assign seats; explicit assignment by an admin is mandatory.",
      "commonTrap": "Confusing Enterprise organization-wide automatic seat assignment with Business manual seat allocation.",
      "quickCheck": {
        "question": "What must an administrator do after purchasing GitHub Copilot Business licenses for an organization?",
        "answer": "Explicitly assign the seats to individual organization members or teams."
      }
    }
  ]
};
export default guide;
