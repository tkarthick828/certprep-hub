export const track = {
  "id": "gh-300",
  "slug": "gh-300",
  "code": "GH-300",
  "title": "GitHub Copilot Certification",
  "provider": "GitHub",
  "interactiveItems": [
    {
      "id": "gh-300-cli-1",
      "title": "OIDC Federated Auth",
      "category": "Prompt / Config",
      "codeSnippet": "permissions:\n  contents: read\n  id-token: write",
      "tokens": [
        {
          "fragment": "id-token: write",
          "label": "OIDC Federated Auth",
          "explanation": "Requests a short-lived OIDC JWT to authenticate to AWS/Azure/GCP without static secrets.",
          "examTrap": "Never store long-lived cloud IAM keys in GitHub Actions Secrets when OIDC is available."
        }
      ],
      "relatedDomain": "How GitHub Copilot works and handles data"
    },
    {
      "id": "gh-300-cli-2",
      "title": "Protected Branch Dispatch",
      "category": "CLI",
      "codeSnippet": "gh workflow run deploy.yml --ref main -f environment=production",
      "tokens": [
        {
          "fragment": "--ref main",
          "label": "Protected Branch Dispatch",
          "explanation": "Triggers workflow_dispatch on a protected branch with environment approval gates.",
          "examTrap": "Using pull_request_target with untrusted fork code can leak repository secrets."
        }
      ],
      "relatedDomain": "Prompt crafting and prompt engineering"
    },
    {
      "id": "gh-300-cli-3",
      "title": "Token Hygiene",
      "category": "Prompt / Config",
      "codeSnippet": "uses: actions/checkout@v4\nwith:\n  persist-credentials: false",
      "tokens": [
        {
          "fragment": "persist-credentials: false",
          "label": "Token Hygiene",
          "explanation": "Prevents the GITHUB_TOKEN from remaining in .git/config after checkout.",
          "examTrap": "Defaulting to write-all GITHUB_TOKEN violates least privilege."
        }
      ],
      "relatedDomain": "Developer use cases for AI"
    },
    {
      "id": "gh-300-rule-1",
      "title": "How Copilot Builds Prompt Context",
      "category": "Architecture Rule",
      "codeSnippet": "GitHub Copilot constructs prompts dynamically from the cursor location, open editor tabs, neighboring files, and chat context.",
      "tokens": [
        {
          "fragment": "How GitHub Copilot works and handles data",
          "label": "How Copilot Builds Prompt Context",
          "explanation": "Keep related interface definitions, type schemas, and sample tests open in adjacent editor tabs.",
          "examTrap": "Expecting inline autocomplete to read 5,000 closed files across the repo instead of open editor tabs."
        }
      ],
      "relatedDomain": "How GitHub Copilot works and handles data"
    },
    {
      "id": "gh-300-rule-2",
      "title": "Repository Custom Instructions (.github/copilot-instructions.md)",
      "category": "Architecture Rule",
      "codeSnippet": "Repository-level custom instructions automatically prepend team coding standards and tech stack rules to Copilot Chat prompts.",
      "tokens": [
        {
          "fragment": "Prompt crafting and prompt engineering",
          "label": "Repository Custom Instructions (.github/copilot-instructions.md)",
          "explanation": "Store team-wide guidelines in .github/copilot-instructions.md at the root of the repository.",
          "examTrap": "Leaving coding standards inside Chat prompts every morning instead of committing `.github/copilot-instructions.md`."
        }
      ],
      "relatedDomain": "Prompt crafting and prompt engineering"
    },
    {
      "id": "gh-300-rule-3",
      "title": "Copilot Chat Participants & Slash Commands",
      "category": "Architecture Rule",
      "codeSnippet": "Chat participants (@workspace, @terminal, @vscode) and slash commands (/tests, /fix, /explain, /doc) scope Copilot Chat to specific contexts.",
      "tokens": [
        {
          "fragment": "Developer use cases for AI",
          "label": "Copilot Chat Participants & Slash Commands",
          "explanation": "@workspace indexes the full repository to answer multi-file architecture and cross-module questions.",
          "examTrap": "Expecting slash commands like `/tests` alone to cover undocumented business invariants without explicit edge cases."
        }
      ],
      "relatedDomain": "Developer use cases for AI"
    },
    {
      "id": "gh-300-rule-4",
      "title": "Content Exclusions & Public Code Matching Filter",
      "category": "Architecture Rule",
      "codeSnippet": "GitHub Copilot Business and Enterprise offer administrative controls to protect confidential files and prevent public code duplication.",
      "tokens": [
        {
          "fragment": "Privacy fundamentals and context exclusions",
          "label": "Content Exclusions & Public Code Matching Filter",
          "explanation": "Content Exclusions block Copilot from reading or suggesting code in specified file paths (e.g., secrets/**, *.env, keys/*).",
          "examTrap": "Treating Content Exclusions as replacement for secret scanning/gitignore on sensitive `.env` files."
        }
      ],
      "relatedDomain": "Privacy fundamentals and context exclusions"
    },
    {
      "id": "gh-300-rule-5",
      "title": "Copilot Code Review, Autofix & Limitations",
      "category": "Architecture Rule",
      "codeSnippet": "AI-generated code accelerates development but requires human verification, security scanning, and test validation.",
      "tokens": [
        {
          "fragment": "Responsible AI",
          "label": "Copilot Code Review, Autofix & Limitations",
          "explanation": "Copilot can hallucinate deprecated library APIs or subtle edge-case bugs if prompts lack version context.",
          "examTrap": "Merging Copilot Autofix or suggested snippets straight to production without running unit tests & SAST review."
        }
      ],
      "relatedDomain": "Responsible AI"
    }
  ],
  "interviewScenarios": [
    {
      "id": "gh-300-sc-1",
      "question": "How does Copilot discover custom TypeScript interfaces defined in another file of your repo?",
      "contextTags": [
        "GH-300",
        "How GitHub Copilot works and handles data"
      ],
      "keySignals": [
        "Keep related interface definitions, type schemas, and sample test",
        "Write clear function names, type annotations, and descriptive doc"
      ],
      "detailedAnswer": "By prioritizing open editor tabs and semantically related neighboring files in the workspace. GitHub Copilot constructs prompts dynamically from the cursor location, open editor tabs, neighboring files, and chat context.",
      "commonMistake": "Expecting inline autocomplete to read 5,000 closed files across the repo instead of open editor tabs."
    },
    {
      "id": "gh-300-sc-2",
      "question": "Where should you commit team-wide Copilot Chat conventions so every contributor inherits them automatically?",
      "contextTags": [
        "GH-300",
        "Prompt crafting and prompt engineering"
      ],
      "keySignals": [
        "Store team-wide guidelines in ",
        "Specify preferred test frameworks (e"
      ],
      "detailedAnswer": ".github/copilot-instructions.md Repository-level custom instructions automatically prepend team coding standards and tech stack rules to Copilot Chat prompts.",
      "commonMistake": "Leaving coding standards inside Chat prompts every morning instead of committing `.github/copilot-instructions.md`."
    },
    {
      "id": "gh-300-sc-3",
      "question": "Which chat participant should you invoke to ask where authentication middleware is wired across the entire repository?",
      "contextTags": [
        "GH-300",
        "Developer use cases for AI"
      ],
      "keySignals": [
        "@workspace indexes the full repository to answer multi-file archi",
        "/tests generates unit tests matching existing test patterns; /fix"
      ],
      "detailedAnswer": "@workspace Chat participants (@workspace, @terminal, @vscode) and slash commands (/tests, /fix, /explain, /doc) scope Copilot Chat to specific contexts.",
      "commonMistake": "Expecting slash commands like `/tests` alone to cover undocumented business invariants without explicit edge cases."
    },
    {
      "id": "gh-300-sc-4",
      "question": "How do you prevent Copilot from indexing or suggesting completions inside a repository’s /compliance-secrets folder?",
      "contextTags": [
        "GH-300",
        "Privacy fundamentals and context exclusions"
      ],
      "keySignals": [
        "Content Exclusions block Copilot from reading or suggesting code ",
        "Public code matching filter suppresses suggestions that verbatim "
      ],
      "detailedAnswer": "Configure Content Exclusions in repository or organization Copilot settings. GitHub Copilot Business and Enterprise offer administrative controls to protect confidential files and prevent public code duplication.",
      "commonMistake": "Treating Content Exclusions as replacement for secret scanning/gitignore on sensitive `.env` files."
    },
    {
      "id": "gh-300-sc-5",
      "question": "Which GitHub feature automatically generates remediation suggestions for CodeQL security alerts on a Pull Request?",
      "contextTags": [
        "GH-300",
        "Responsible AI"
      ],
      "keySignals": [
        "Copilot can hallucinate deprecated library APIs or subtle edge-ca",
        "Pair Copilot with GitHub Advanced Security (CodeQL + Secret Scann"
      ],
      "detailedAnswer": "GitHub Copilot Autofix. AI-generated code accelerates development but requires human verification, security scanning, and test validation.",
      "commonMistake": "Merging Copilot Autofix or suggested snippets straight to production without running unit tests & SAST review."
    },
    {
      "id": "gh-300-sc-6",
      "question": "Which Copilot plan introduces custom organization Knowledge Bases for indexing internal engineering documentation?",
      "contextTags": [
        "GH-300",
        "GitHub Copilot plans and features"
      ],
      "keySignals": [
        "Copilot Business adds org-wide policy management, Content Exclusi",
        "Copilot Enterprise adds organization Knowledge Bases (indexing in"
      ],
      "detailedAnswer": "GitHub Copilot Enterprise. GitHub Copilot tiers differ in centralized policy governance, audit logging, and organization-wide knowledge bases.",
      "commonMistake": "Expecting GitHub Copilot Business to include GitHub.com Repository Knowledge Bases (Enterprise-only)."
    }
  ]
};
export default track;
