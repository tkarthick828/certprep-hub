export const guide = {
  "id": "sc-200",
  "code": "SC-200",
  "title": "Microsoft Certified: Security Operations Analyst Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "sc-200-t-1",
      "domain": "Manage a security operations environment",
      "title": "Manage a security operations environment Core Patterns",
      "definition": "Manage a security operations environment accounts for 25% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Manage a security operations environment.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Manage a security operations environment."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Manage a security operations environment (25% weight).",
      "quickCheck": {
        "question": "How should SC-200 workloads enforce least-privilege access in Manage a security operations environment?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-t-2",
      "domain": "Configure protections and detections",
      "title": "Configure protections and detections Core Patterns",
      "definition": "Configure protections and detections accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Configure protections and detections.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Configure protections and detections."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Configure protections and detections (20% weight).",
      "quickCheck": {
        "question": "How should SC-200 workloads enforce least-privilege access in Configure protections and detections?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-t-3",
      "domain": "Manage incident response",
      "title": "Manage incident response Core Patterns",
      "definition": "Manage incident response accounts for 35% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Manage incident response.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Manage incident response."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Manage incident response (35% weight).",
      "quickCheck": {
        "question": "How should SC-200 workloads enforce least-privilege access in Manage incident response?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-t-4",
      "domain": "Perform threat hunting",
      "title": "Perform threat hunting Core Patterns",
      "definition": "Perform threat hunting accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Perform threat hunting.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Perform threat hunting."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Perform threat hunting (20% weight).",
      "quickCheck": {
        "question": "How should SC-200 workloads enforce least-privilege access in Perform threat hunting?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-t-5",
      "domain": "Manage a security operations environment",
      "title": "A security engineer notices that Microsoft Sentinel incidents are…",
      "definition": "Assigning the Microsoft Sentinel Responder role grants the necessary permissions to retrieve incident data and update status. This approach adheres to the principle of least privilege by scoping access strictly to the required resource.",
      "characteristics": [
        "Best Practice: Assign the Microsoft Sentinel Responder role to the Logic App managed identity within the specific Resource Group or workspace scope.",
        "Why distractors fail: Using Global Administrator credentials is a significant security risk and does not resolve identity-based access errors.",
        "Why distractors fail: The Contributor role provides excessive permissions, violating the principle of least privilege required for security automation."
      ],
      "examTip": "Assign the Microsoft Sentinel Responder role to the Logic App managed identity within the specific Resource Group or workspace scope.",
      "quickCheck": {
        "question": "A security engineer notices that Microsoft Sentinel incidents are failing to trigger automated playbooks after a recent change in workspace permissions. The playbooks are configured with a managed identity, but the triggered Logic Apps report an 'Unauthorized' status when attempting to access the workspace data. You must ensure the automation can execute without granting broad administrative rights to the service principal while maintaining the principle of least privilege within the production subscription environment.",
        "answer": "Assign the Microsoft Sentinel Responder role to the Logic App managed identity within the specific Resource Group or workspace scope."
      },
      "commonTrap": "Using Global Administrator credentials is a significant security risk and does not resolve identity-based access errors."
    },
    {
      "id": "sc-200-t-6",
      "domain": "Configure protections and detections",
      "title": "An enterprise security engineer needs to migrate existing custom…",
      "definition": "Exporting ARM templates preserves all configurations, schedules, and thresholds, enabling seamless deployment via CI/CD pipelines. This automated approach eliminates manual errors and ensures workspace parity.",
      "characteristics": [
        "Best Practice: Export the ARM templates of the existing rules and deploy them to the new workspace via CI/CD pipelines.",
        "Why distractors fail: Manual copy-pasting is tedious, highly prone to human error, and fails to scale for large rule sets.",
        "Why distractors fail: Azure Site Recovery replicates virtual machines and disks, not Sentinel workspace rules and analytics configurations."
      ],
      "examTip": "Export the ARM templates of the existing rules and deploy them to the new workspace via CI/CD pipelines.",
      "quickCheck": {
        "question": "An enterprise security engineer needs to migrate existing custom analytics rules and playbooks from a legacy Microsoft Sentinel workspace to a new production workspace. The solution must preserve all rule configurations, schedule intervals, and alert thresholds without manual recreation in the portal. What is the optimal deployment approach?",
        "answer": "Export the ARM templates of the existing rules and deploy them to the new workspace via CI/CD pipelines."
      },
      "commonTrap": "Manual copy-pasting is tedious, highly prone to human error, and fails to scale for large rule sets."
    },
    {
      "id": "sc-200-t-7",
      "domain": "Configure protections and detections",
      "title": "Your Security Operations Center manages a high-volume Microsoft Sentinel…",
      "definition": "Optimizing Kusto Query Language queries by filtering early and projecting only necessary columns drastically reduces CPU usage and memory consumption, mitigating throttling. This directly addresses performance bottlenecks without incurring additional costs or losing critical security data.",
      "characteristics": [
        "Best Practice: Refactor the Kusto Query Language statements in the custom rules to filter out low-severity events early, project only required columns, and utilize materialized views or summaries where applicable.",
        "Why distractors fail: Bypassing the workspace prevents native Microsoft Sentinel analytics and threat intelligence matching from functioning on those logs.",
        "Why distractors fail: Query timeout thresholds and concurrency limits cannot be modified by administrators to bypass workspace capacity throttling limits."
      ],
      "examTip": "Refactor the Kusto Query Language statements in the custom rules to filter out low-severity events early, project only required columns, and utilize materialized views or summaries where applicable.",
      "quickCheck": {
        "question": "Your Security Operations Center manages a high-volume Microsoft Sentinel workspace experiencing unexpected data ingestion throttling. Analysts report that custom analytic rules running every five minutes against the CommonSecurityLog table are failing or timing out due to workspace capacity limits. You must optimize the query performance and resource consumption without dropping high-severity security telemetry or modifying the workspace pricing tier. Which remediation step should you implement first?",
        "answer": "Refactor the Kusto Query Language statements in the custom rules to filter out low-severity events early, project only required columns, and utilize materialized views or summaries where applicable."
      },
      "commonTrap": "Bypassing the workspace prevents native Microsoft Sentinel analytics and threat intelligence matching from functioning on those logs."
    },
    {
      "id": "sc-200-t-8",
      "domain": "Manage incident response",
      "title": "An advanced security audit requires that all administrative modifications…",
      "definition": "Streaming Azure Activity Logs—which record control plane modifications such as analytics rule updates—to a workspace with immutability policies guarantees compliance with WORM retention standards. This leverages native platform capabilities securely.",
      "characteristics": [
        "Best Practice: Configure Azure Activity Log streaming to a Log Analytics workspace featuring an immutable storage lock with WORM policies enabled.",
        "Why distractors fail: Scheduled PowerShell runbooks are vulnerable to tampering and fail to provide continuous, near-real-time immutable audit logging.",
        "Why distractors fail: Custom polling scripts introduce single points of failure and lack native cryptographic immutability guarantees required by audits."
      ],
      "examTip": "Configure Azure Activity Log streaming to a Log Analytics workspace featuring an immutable storage lock with WORM policies enabled.",
      "quickCheck": {
        "question": "An advanced security audit requires that all administrative modifications made to Microsoft Sentinel analytics rules, automation rules, and workspace security settings must be immutably recorded and retained for a minimum period of seven years in a write-once-read-many storage tier. Which native platform capability should you configure to capture these administrative audit trails securely?",
        "answer": "Configure Azure Activity Log streaming to a Log Analytics workspace featuring an immutable storage lock with WORM policies enabled."
      },
      "commonTrap": "Scheduled PowerShell runbooks are vulnerable to tampering and fail to provide continuous, near-real-time immutable audit logging."
    },
    {
      "id": "sc-200-t-9",
      "domain": "Manage incident response",
      "title": "Your SOC utilizes Microsoft Sentinel livestreams to monitor active…",
      "definition": "Microsoft Sentinel livestreams support a specific subset of KQL operators and do not allow stateful operators like summarize or join. Ensuring adherence to supported operators resolves the syntax validation failure.",
      "characteristics": [
        "Best Practice: Review the KQL syntax to ensure it conforms to supported livestream operators, avoiding unsupported commands like summarize or join.",
        "Why distractors fail: Reinstalling local agents has no effect on KQL syntax validation performed within the cloud-based Microsoft Sentinel query editor.",
        "Why distractors fail: Converting livestreams to batch scheduled rules defeats the purpose of real-time monitoring and investigative streaming workflows."
      ],
      "examTip": "Review the KQL syntax to ensure it conforms to supported livestream operators, avoiding unsupported commands like summarize or join.",
      "quickCheck": {
        "question": "Your SOC utilizes Microsoft Sentinel livestreams to monitor active investigations in real time. An analyst reports that a newly created livestream query fails immediately with a syntax validation error upon execution. You must correct the query structure to restore real-time monitoring capabilities.",
        "answer": "Review the KQL syntax to ensure it conforms to supported livestream operators, avoiding unsupported commands like summarize or join."
      },
      "commonTrap": "Reinstalling local agents has no effect on KQL syntax validation performed within the cloud-based Microsoft Sentinel query editor."
    },
    {
      "id": "sc-200-t-10",
      "domain": "Perform threat hunting",
      "title": "You are conducting a threat hunting exercise to detect…",
      "definition": "Joining DeviceProcessEvents with DeviceImageLoadEvents enables analysts to inspect every DLL loaded by a running process, helping identify instances where applications load payloads from user-writable directories. This technique directly surfaces DLL sideloading anomalies.",
      "characteristics": [
        "Best Practice: Join DeviceProcessEvents with DeviceImageLoadEvents on DeviceId to identify processes loading DLLs from writable user directories.",
        "Why distractors fail: AzureActivity monitors cloud control plane operations and lacks the endpoint DLL loading telemetry required for sideloading analysis.",
        "Why distractors fail: SigninLogs record cloud identity authentications and provide no visibility into local endpoint binary execution or image loads."
      ],
      "examTip": "Join DeviceProcessEvents with DeviceImageLoadEvents on DeviceId to identify processes loading DLLs from writable user directories.",
      "quickCheck": {
        "question": "You are conducting a threat hunting exercise to detect adversaries utilizing DLL sideloading to execute malicious payloads within legitimate application contexts. Your hunting query must correlate unsigned binary execution with loaded DLL paths.",
        "answer": "Join DeviceProcessEvents with DeviceImageLoadEvents on DeviceId to identify processes loading DLLs from writable user directories."
      },
      "commonTrap": "AzureActivity monitors cloud control plane operations and lacks the endpoint DLL loading telemetry required for sideloading analysis."
    }
  ]
};
export default guide;
