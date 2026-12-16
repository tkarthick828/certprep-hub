export const track = {
  "id": "az-400",
  "slug": "az-400",
  "code": "AZ-400",
  "title": "Microsoft Certified: DevOps Engineer Expert",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-400-cli-1",
      "title": "RBAC Assignment Scope",
      "category": "CLI",
      "codeSnippet": "az role assignment create --assignee <principal-id> --role \"Reader\" --scope /subscriptions/<sub-id>",
      "tokens": [
        {
          "fragment": "--scope",
          "label": "RBAC Assignment Scope",
          "explanation": "Applies least-privilege RBAC at subscription, resource group, or resource level.",
          "examTrap": "Azure RBAC controls WHO can act; Azure Policy controls WHAT configurations are allowed."
        }
      ],
      "relatedDomain": "Design and Implement Build and Release Pipelines"
    },
    {
      "id": "az-400-cli-2",
      "title": "NSG Rule Priority",
      "category": "CLI",
      "codeSnippet": "az network nsg rule create -g ProdRG --nsg-name WebNSG -n AllowHTTPS --priority 100 --access Allow",
      "tokens": [
        {
          "fragment": "--priority",
          "label": "NSG Rule Priority",
          "explanation": "Lower priority numbers (100-4096) are evaluated first.",
          "examTrap": "NSGs are stateful (return traffic is auto-allowed), unlike stateless AWS NACLs."
        }
      ],
      "relatedDomain": "Design and Implement a Source Control Strategy"
    },
    {
      "id": "az-400-cli-3",
      "title": "Managed Identity Secret Access",
      "category": "Prompt / Config",
      "codeSnippet": "az keyvault secret set --vault-name prod-kv --name db-conn --value \"@Microsoft.KeyVault(...)\"",
      "tokens": [
        {
          "fragment": "keyvault",
          "label": "Managed Identity Secret Access",
          "explanation": "Apps authenticate to Key Vault using Managed Identity without storing credentials.",
          "examTrap": "Never store Key Vault secrets in app settings as plain text."
        }
      ],
      "relatedDomain": "Design and Implement Processes and Communications"
    },
    {
      "id": "az-400-rule-1",
      "title": "Azure Pipelines YAML, Environments & Deployment Gates",
      "category": "Architecture Rule",
      "codeSnippet": "Azure Pipelines uses multi-stage YAML pipelines with Environments, Approvals, and automated Gates (Azure Monitor alerts, REST APIs, Security Scans) to govern production releases.",
      "tokens": [
        {
          "fragment": "Design and Implement Build and Release Pipelines",
          "label": "Azure Pipelines YAML, Environments & Deployment Gates",
          "explanation": "Self-hosted agents are required for private VNet access, custom software, or large build caches.",
          "examTrap": "Using Microsoft-hosted agents to deploy directly to a private AKS cluster with no public endpoint."
        }
      ],
      "relatedDomain": "Design and Implement Build and Release Pipelines"
    },
    {
      "id": "az-400-rule-2",
      "title": "Git Branching, Branch Policies & GitHub Advanced Security",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise source control enforces code quality via Branch Policies (minimum reviewers, build validation, linked work items) and secret/dependency scanning.",
      "tokens": [
        {
          "fragment": "Design and Implement a Source Control Strategy",
          "label": "Git Branching, Branch Policies & GitHub Advanced Security",
          "explanation": "Trunk-Based Development uses short-lived feature branches + feature flags for continuous integration.",
          "examTrap": "Relying on manual code reviews alone without automated Build Validation and Secret Scanning."
        }
      ],
      "relatedDomain": "Design and Implement a Source Control Strategy"
    },
    {
      "id": "az-400-rule-3",
      "title": "Work Item Integration and GitHub Pull Request Linking",
      "category": "Architecture Rule",
      "codeSnippet": "The mechanism of connecting Azure Boards work items directly to Git commits and pull requests to ensure automated traceability and status updates across the development lifecycle.",
      "tokens": [
        {
          "fragment": "Design and Implement Processes and Communications",
          "label": "Work Item Integration and GitHub Pull Request Linking",
          "explanation": "Use AB#<id> syntax in commit messages to automatically link work items",
          "examTrap": "Assuming work items update automatically without configuring the specific trigger or pipeline integration rules."
        }
      ],
      "relatedDomain": "Design and Implement Processes and Communications"
    },
    {
      "id": "az-400-rule-4",
      "title": "Service Hooks and Webhook Integration",
      "category": "Architecture Rule",
      "codeSnippet": "Event-driven integration features that allow Azure DevOps to notify external systems like Slack, Microsoft Teams, or Jira when specific project events occur.",
      "tokens": [
        {
          "fragment": "Design and Implement Processes and Communications",
          "label": "Service Hooks and Webhook Integration",
          "explanation": "Triggers on events such as build completion, code pushed, or pull request created",
          "examTrap": "Confusing Service Hooks with Service Connections, which are used to securely connect Azure DevOps to external cloud subscriptions."
        }
      ],
      "relatedDomain": "Design and Implement Processes and Communications"
    },
    {
      "id": "az-400-rule-5",
      "title": "Azure DevOps Dashboard and Widget Customization",
      "category": "Architecture Rule",
      "codeSnippet": "Configurable visual workspace panes providing team members real-time visibility into project health, build status, velocity, and code quality metrics.",
      "tokens": [
        {
          "fragment": "Design and Implement Processes and Communications",
          "label": "Azure DevOps Dashboard and Widget Customization",
          "explanation": "Supports out-of-the-box widgets like Burn-down, Query Results, and Build History",
          "examTrap": "Thinking dashboards update instantly without acknowledging query caching or refresh intervals."
        }
      ],
      "relatedDomain": "Design and Implement Processes and Communications"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-400-sc-1",
      "question": "A YAML pipeline must pause before deploying to Production until an Azure Monitor alert query returns zero active Sev-1 incidents. What should you configure?",
      "contextTags": [
        "AZ-400",
        "Design and Implement Build and Release Pipelines"
      ],
      "keySignals": [
        "Self-hosted agents are required for private VNet access, custom s",
        "Pipeline Caching speeds up NuGet/npm/Maven restores; Artifacts pa"
      ],
      "detailedAnswer": "An Environment Check / Gate (Query Azure Monitor alerts) on the Production environment. Azure Pipelines uses multi-stage YAML pipelines with Environments, Approvals, and automated Gates (Azure Monitor alerts, REST APIs, Security Scans) to govern production releases.",
      "commonMistake": "Using Microsoft-hosted agents to deploy directly to a private AKS cluster with no public endpoint."
    },
    {
      "id": "az-400-sc-2",
      "question": "A team wants every Pull Request into `main` to automatically run unit tests and block merging if tests fail. What should be enabled?",
      "contextTags": [
        "AZ-400",
        "Design and Implement a Source Control Strategy"
      ],
      "keySignals": [
        "Trunk-Based Development uses short-lived feature branches + featu",
        "Squash merge keeps `main` history linear; rebase replays commits "
      ],
      "detailedAnswer": "A Build Validation policy on the `main` branch. Enterprise source control enforces code quality via Branch Policies (minimum reviewers, build validation, linked work items) and secret/dependency scanning.",
      "commonMistake": "Relying on manual code reviews alone without automated Build Validation and Secret Scanning."
    },
    {
      "id": "az-400-sc-3",
      "question": "What syntax is used in a commit message to link an Azure Boards work item ID 42?",
      "contextTags": [
        "AZ-400",
        "Design and Implement Processes and Communications"
      ],
      "keySignals": [
        "Use AB#<id> syntax in commit messages to automatically link work ",
        "Configure branch policies to require an associated work item befo"
      ],
      "detailedAnswer": "AB#42 The mechanism of connecting Azure Boards work items directly to Git commits and pull requests to ensure automated traceability and status updates across the development lifecycle.",
      "commonMistake": "Assuming work items update automatically without configuring the specific trigger or pipeline integration rules."
    },
    {
      "id": "az-400-sc-4",
      "question": "Which Azure DevOps feature sends real-time HTTP payloads to external tools when an event occurs?",
      "contextTags": [
        "AZ-400",
        "Design and Implement Processes and Communications"
      ],
      "keySignals": [
        "Triggers on events such as build completion, code pushed, or pull",
        "Uses HTTPS payloads to securely transmit event data to target web"
      ],
      "detailedAnswer": "Service Hooks Event-driven integration features that allow Azure DevOps to notify external systems like Slack, Microsoft Teams, or Jira when specific project events occur.",
      "commonMistake": "Confusing Service Hooks with Service Connections, which are used to securely connect Azure DevOps to external cloud subscriptions."
    },
    {
      "id": "az-400-sc-5",
      "question": "Which widget allows you to display custom text and instructions on an Azure DevOps dashboard?",
      "contextTags": [
        "AZ-400",
        "Design and Implement Processes and Communications"
      ],
      "keySignals": [
        "Supports out-of-the-box widgets like Burn-down, Query Results, an",
        "Allows team-specific or project-wide dashboard views with scoped "
      ],
      "detailedAnswer": "Markdown widget Configurable visual workspace panes providing team members real-time visibility into project health, build status, velocity, and code quality metrics.",
      "commonMistake": "Thinking dashboards update instantly without acknowledging query caching or refresh intervals."
    },
    {
      "id": "az-400-sc-6",
      "question": "What is the most secure way to authenticate a pipeline to Azure Key Vault without storing credentials?",
      "contextTags": [
        "AZ-400",
        "Develop a Security and Compliance Plan"
      ],
      "keySignals": [
        "Accessed in pipelines using the Azure Key Vault task with a servi",
        "Supports secret versioning to handle credential rotation seamless"
      ],
      "detailedAnswer": "Managed Identity A centralized cloud service for securely storing secrets, certificates, and encryption keys, injected into pipelines without exposing plain-text values.",
      "commonMistake": "Storing secrets in Azure DevOps library variable groups without marking them as secret, which logs them in plaintext."
    }
  ]
};
export default track;
