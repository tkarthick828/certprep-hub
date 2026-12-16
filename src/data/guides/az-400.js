export const guide = {
  "id": "az-400",
  "code": "AZ-400",
  "title": "Microsoft Certified: DevOps Engineer Expert",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az400-01",
      "domain": "Design and Implement Build and Release Pipelines",
      "title": "Azure Pipelines YAML, Environments & Deployment Gates",
      "definition": "Azure Pipelines uses multi-stage YAML pipelines with Environments, Approvals, and automated Gates (Azure Monitor alerts, REST APIs, Security Scans) to govern production releases.",
      "characteristics": [
        "Self-hosted agents are required for private VNet access, custom software, or large build caches.",
        "Pipeline Caching speeds up NuGet/npm/Maven restores; Artifacts pass build outputs between stages.",
        "Use Service Connections with Workload Identity Federation (OIDC) instead of long-lived client secrets."
      ],
      "examTip": "Need passwordless authentication from Azure Pipelines or GitHub Actions to Azure? Use Workload Identity Federation (OIDC).",
      "commonTrap": "Using Microsoft-hosted agents to deploy directly to a private AKS cluster with no public endpoint.",
      "quickCheck": {
        "question": "A YAML pipeline must pause before deploying to Production until an Azure Monitor alert query returns zero active Sev-1 incidents. What should you configure?",
        "answer": "An Environment Check / Gate (Query Azure Monitor alerts) on the Production environment."
      }
    },
    {
      "id": "az400-02",
      "domain": "Design and Implement a Source Control Strategy",
      "title": "Git Branching, Branch Policies & GitHub Advanced Security",
      "definition": "Enterprise source control enforces code quality via Branch Policies (minimum reviewers, build validation, linked work items) and secret/dependency scanning.",
      "characteristics": [
        "Trunk-Based Development uses short-lived feature branches + feature flags for continuous integration.",
        "Squash merge keeps `main` history linear; rebase replays commits cleanly.",
        "Enable Push Protection / Secret Scanning to block credentials before they hit the remote repo."
      ],
      "examTip": "Require a passing PR build before merging to `main`? Configure a Build Validation branch policy.",
      "commonTrap": "Relying on manual code reviews alone without automated Build Validation and Secret Scanning.",
      "quickCheck": {
        "question": "A team wants every Pull Request into `main` to automatically run unit tests and block merging if tests fail. What should be enabled?",
        "answer": "A Build Validation policy on the `main` branch."
      }
    },
    {
      "id": "az400-03",
      "domain": "Design and Implement Processes and Communications",
      "title": "Work Item Integration and GitHub Pull Request Linking",
      "definition": "The mechanism of connecting Azure Boards work items directly to Git commits and pull requests to ensure automated traceability and status updates across the development lifecycle.",
      "characteristics": [
        "Use AB#<id> syntax in commit messages to automatically link work items",
        "Configure branch policies to require an associated work item before merging",
        "Transition work item states automatically upon pull request completion"
      ],
      "examTip": "Look for keywords like 'traceability' or 'automatic state transition' when questions ask how to connect planning to source control.",
      "commonTrap": "Assuming work items update automatically without configuring the specific trigger or pipeline integration rules.",
      "quickCheck": {
        "question": "What syntax is used in a commit message to link an Azure Boards work item ID 42?",
        "answer": "AB#42"
      }
    },
    {
      "id": "az400-04",
      "domain": "Design and Implement Processes and Communications",
      "title": "Service Hooks and Webhook Integration",
      "definition": "Event-driven integration features that allow Azure DevOps to notify external systems like Slack, Microsoft Teams, or Jira when specific project events occur.",
      "characteristics": [
        "Triggers on events such as build completion, code pushed, or pull request created",
        "Uses HTTPS payloads to securely transmit event data to target webhooks",
        "Supports authentication tokens and basic auth for endpoint security"
      ],
      "examTip": "When the exam asks for external real-time chat notifications based on CI/CD events, select Service Hooks.",
      "commonTrap": "Confusing Service Hooks with Service Connections, which are used to securely connect Azure DevOps to external cloud subscriptions.",
      "quickCheck": {
        "question": "Which Azure DevOps feature sends real-time HTTP payloads to external tools when an event occurs?",
        "answer": "Service Hooks"
      }
    },
    {
      "id": "az400-05",
      "domain": "Design and Implement Processes and Communications",
      "title": "Azure DevOps Dashboard and Widget Customization",
      "definition": "Configurable visual workspace panes providing team members real-time visibility into project health, build status, velocity, and code quality metrics.",
      "characteristics": [
        "Supports out-of-the-box widgets like Burn-down, Query Results, and Build History",
        "Allows team-specific or project-wide dashboard views with scoped permissions",
        "Integrates markdown widgets for team documentation and release notes"
      ],
      "examTip": "If a scenario asks to provide stakeholders with a consolidated view of burndown and pipeline health without accessing raw code, recommend Dashboards.",
      "commonTrap": "Thinking dashboards update instantly without acknowledging query caching or refresh intervals.",
      "quickCheck": {
        "question": "Which widget allows you to display custom text and instructions on an Azure DevOps dashboard?",
        "answer": "Markdown widget"
      }
    },
    {
      "id": "az400-06",
      "domain": "Develop a Security and Compliance Plan",
      "title": "Azure Key Vault Integration and Secret Management",
      "definition": "A centralized cloud service for securely storing secrets, certificates, and encryption keys, injected into pipelines without exposing plain-text values.",
      "characteristics": [
        "Accessed in pipelines using the Azure Key Vault task with a service principal or managed identity",
        "Supports secret versioning to handle credential rotation seamlessly",
        "Limits access scope through Azure RBAC and Key Vault access policies"
      ],
      "examTip": "Always choose Managed Identity or Service Connection linked to Azure Key Vault over passing passwords as pipeline variables.",
      "commonTrap": "Storing secrets in Azure DevOps library variable groups without marking them as secret, which logs them in plaintext.",
      "quickCheck": {
        "question": "What is the most secure way to authenticate a pipeline to Azure Key Vault without storing credentials?",
        "answer": "Managed Identity"
      }
    },
    {
      "id": "az400-07",
      "domain": "Develop a Security and Compliance Plan",
      "title": "Dependabot and Secret Scanning in GitHub",
      "definition": "Automated security features designed to detect vulnerable dependencies and accidentally leaked credentials in source code repositories.",
      "characteristics": [
        "Dependabot alerts repository owners and creates pull requests for security patches",
        "Secret scanning detects exposed keys like Azure connection strings and API tokens",
        "GitHub Advanced Security enables push protection to block commits containing secrets"
      ],
      "examTip": "Remember that Secret Scanning and Push Protection actively block risky commits before they enter the repository.",
      "commonTrap": "Confusing Dependabot version updates with Dependabot security alerts; alerts specifically target known vulnerabilities.",
      "quickCheck": {
        "question": "What GitHub feature prevents a developer from pushing code containing an exposed API key?",
        "answer": "Push protection"
      }
    },
    {
      "id": "az400-08",
      "domain": "Develop a Security and Compliance Plan",
      "title": "Container Vulnerability Scanning with Microsoft Defender for Cloud",
      "definition": "An integrated security solution that scans container images stored in registries like Azure Container Registry (ACR) for known vulnerabilities.",
      "characteristics": [
        "Scans images upon push or on a regular scheduled basis",
        "Integrates findings directly into Microsoft Defender for Cloud dashboard",
        "Provides Common Vulnerabilities and Exposures (CVE) ratings for discovered flaws"
      ],
      "examTip": "When asked how to scan Docker images in ACR before deployment, use Microsoft Defender for Cloud integration.",
      "commonTrap": "Assuming Azure DevOps pipeline tasks alone can replace registry-level vulnerability management and compliance auditing.",
      "quickCheck": {
        "question": "Where does Microsoft Defender for Cloud check container images for vulnerabilities in Azure?",
        "answer": "Azure Container Registry (ACR)"
      }
    },
    {
      "id": "az400-09",
      "domain": "Implement an Instrumentation Strategy",
      "title": "Application Insights and Log Analytics Integration",
      "definition": "An extensible Application Performance Management (APM) service that collects telemetry, exception data, and usage metrics from live web applications.",
      "characteristics": [
        "Aggregates logs into Azure Monitor Log Analytics workspaces using Kusto Query Language (KQL)",
        "Supports automatic instrumentation for .NET, Node.js, Java, and Python apps",
        "Enables continuous monitoring and alert rule generation based on failure rates or latency"
      ],
      "examTip": "Expect questions featuring KQL queries when troubleshooting live application telemetry or tracing distributed microservices.",
      "commonTrap": "Confusing infrastructure metrics (CPU/Memory) with application performance telemetry captured by Application Insights.",
      "quickCheck": {
        "question": "What query language is used to analyze logs stored in Azure Monitor Log Analytics?",
        "answer": "Kusto Query Language (KQL)"
      }
    },
    {
      "id": "az400-10",
      "domain": "Implement an Instrumentation Strategy",
      "title": "Health Probes and Synthetic Monitoring",
      "definition": "Proactive testing mechanisms that evaluate the operational readiness and availability of deployed web applications from external geographic locations.",
      "characteristics": [
        "Utilizes availability tests in Application Insights to ping endpoints periodically",
        "Supports multi-step web tests to simulate user login and checkout workflows",
        "Triggers action groups to alert engineering teams when availability drops below thresholds"
      ],
      "examTip": "If a requirement states you must test app availability from multiple global regions, configure Application Insights availability tests.",
      "commonTrap": "Relying solely on internal server-up checks instead of synthetic end-user transaction monitoring.",
      "quickCheck": {
        "question": "Which Application Insights feature simulates user requests globally to check endpoint availability?",
        "answer": "Availability tests"
      }
    }
  ]
};
export default guide;
