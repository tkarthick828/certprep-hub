export const guide = {
  "id": "oci-foundations",
  "code": "OCI-FOUND",
  "title": "Oracle Cloud Infrastructure Foundations Associate",
  "provider": "Oracle",
  "topics": [
    {
      "id": "oci-01",
      "domain": "Core OCI Services (Compute, Storage, Networking)",
      "title": "OCI Regions, Availability Domains, Fault Domains & VCNs",
      "definition": "OCI organizes physical infrastructure into Regions, Availability Domains (ADs — isolated data centers), and Fault Domains (FDs — anti-affinity hardware groups inside an AD), connected via Virtual Cloud Networks (VCNs).",
      "characteristics": [
        "Each Availability Domain has 3 Fault Domains to protect against single-rack/power failures.",
        "VCNs use Internet Gateways (public), NAT Gateways (outbound-only private), and Service Gateways (private access to OCI services like Object Storage).",
        "OCI Object Storage offers Standard, Infrequent Access, and Archive tiers with Auto-Tiering."
      ],
      "examTip": "Private instances need to reach OCI Object Storage without traversing the public internet? Use a Service Gateway.",
      "commonTrap": "Confusing NAT Gateway (internet outbound for private subnets) with Service Gateway (private OCI backbone access).",
      "quickCheck": {
        "question": "How many Fault Domains exist within each OCI Availability Domain?",
        "answer": "Three (3) Fault Domains."
      }
    },
    {
      "id": "oci-02",
      "domain": "Security and Identity",
      "title": "OCI Compartments, IAM Policies & Cloud Guard",
      "definition": "OCI isolates and organizes resources logically using Compartments, governed by human-readable IAM Policies (`Allow group X to manage Y in compartment Z`).",
      "characteristics": [
        "Compartments are global, logical containers—resources in different regions can live in the same compartment.",
        "OCI IAM follows least privilege: access is denied by default unless explicitly granted by a Policy.",
        "OCI Cloud Guard continuously monitors configurations and detects security posture drift."
      ],
      "examTip": "Compartments can be nested up to 6 levels deep and span across all OCI Regions.",
      "commonTrap": "Assuming Compartments are tied to a single OCI Region.",
      "quickCheck": {
        "question": "A user belongs to a group with no IAM Policies attached. What access do they have to OCI resources?",
        "answer": "None—OCI IAM denies all access by default."
      }
    },
    {
      "id": "ocifoundations-03",
      "domain": "Cloud Concepts",
      "title": "CAPEX vs OPEX in Cloud Computing",
      "definition": "Cloud computing shifts financial models from Capital Expenditure (upfront hardware investments) to Operational Expenditure (pay-as-you-go utility billing).",
      "characteristics": [
        "No upfront hardware capacity planning required",
        "Billing scales linearly with actual consumption",
        "Eliminates data center maintenance overhead"
      ],
      "examTip": "If a question asks about avoiding upfront data center costs, choose OPEX or Pay-as-you-go.",
      "commonTrap": "Confusing OpEx with fixed yearly maintenance contracts.",
      "quickCheck": {
        "question": "Which financial model describes OCI subscription pricing?",
        "answer": "Operational Expenditure (OPEX)"
      }
    },
    {
      "id": "ocifoundations-04",
      "domain": "Cloud Concepts",
      "title": "Cloud Deployment Models",
      "definition": "Classification models defining how cloud infrastructure is hosted, managed, and shared among users.",
      "characteristics": [
        "Public Cloud infrastructure is owned and operated by a third-party provider like OCI",
        "Private Cloud is dedicated solely to a single organization, offering maximum control",
        "Hybrid Cloud combines on-premises environments with public cloud services for workload portability"
      ],
      "examTip": "OCI operates primarily as a public cloud provider while supporting hybrid extensions via Dedicated Region Cloud@Customer.",
      "commonTrap": "Assuming a hybrid cloud implies running two completely separate public clouds without integration.",
      "quickCheck": {
        "question": "Which cloud deployment model features dedicated hardware managed on-premises by a public cloud vendor?",
        "answer": "Hybrid Cloud (Cloud at Customer)"
      }
    },
    {
      "id": "ocifoundations-05",
      "domain": "Getting Started with OCI",
      "title": "OCI Tenancy and Console",
      "definition": "A tenancy is the root secure and isolated partition of your OCI account, managed via a web-based administrative console.",
      "characteristics": [
        "Created automatically by Oracle when you sign up for an account",
        "Assigned a unique cloud home region upon creation",
        "Serves as the ultimate container for all your organization cloud resources"
      ],
      "examTip": "Remember that a tenancy equates to your root compartment and cannot be deleted directly without Oracle support.",
      "commonTrap": "Thinking a tenancy is just a single project folder rather than the entire enterprise account root.",
      "quickCheck": {
        "question": "What is the highest-level container for your resources in OCI?",
        "answer": "Tenancy"
      }
    },
    {
      "id": "ocifoundations-06",
      "domain": "Getting Started with OCI",
      "title": "OCI CLI and Cloud Shell",
      "definition": "Developer tools that provide programmatic and command-line interfaces to manage OCI services without installing local software.",
      "characteristics": [
        "OCI Cloud Shell is a free, browser-based Linux terminal pre-configured with the OCI CLI",
        "Cloud Shell provides 5 GB of persistent storage in your home region root directory",
        "The OCI CLI enables automation of resource creation using standard command syntax"
      ],
      "examTip": "Cloud Shell requires no local configuration because it authenticates automatically using your console login credentials.",
      "commonTrap": "Believing Cloud Shell storage is ephemeral and gets erased immediately when closing the browser tab.",
      "quickCheck": {
        "question": "How much persistent storage is provided for free with OCI Cloud Shell?",
        "answer": "5 GB"
      }
    },
    {
      "id": "ocifoundations-07",
      "domain": "Governance, Pricing, and Billing",
      "title": "OCI Free Tier and Always Free Resources",
      "definition": "A program offering perpetual access to specific low-capacity cloud resources alongside a trial credit period.",
      "characteristics": [
        "Always Free resources never expire and include up to 2 Autonomous Databases and 4 Ampere ARM compute VMs",
        "Promotion credits expire after 30 days if not upgraded to a Paid Pay As You Go account",
        "Always Free resources are subject to capacity limits and reclamation if idle"
      ],
      "examTip": "Always Free resources will not incur charges, but exceeding their caps requires an explicit account upgrade.",
      "commonTrap": "Assuming trial credits automatically roll over into free tier limits without user action.",
      "quickCheck": {
        "question": "Do Always Free OCI resources expire after a specific trial duration?",
        "answer": "No"
      }
    },
    {
      "id": "ocifoundations-08",
      "domain": "Governance, Pricing, and Billing",
      "title": "OCI Budgets and Cost Tracking Tags",
      "definition": "Governance features allowing organizations to monitor spending thresholds and allocate cloud costs granularly by department or project.",
      "characteristics": [
        "Budgets trigger automated email alerts when spending reaches specified percentage thresholds",
        "Cost Tracking Tags are specialized metadata tags used to aggregate billing data across compartments",
        "Tag namespaces must be defined before creating individual free-form or defined tags"
      ],
      "examTip": "Use Cost Tracking Tags when finance needs to allocate cloud bills across multiple non-hierarchical business units.",
      "commonTrap": "Confusing standard free-form tags with Cost Tracking Tags for billing aggregation.",
      "quickCheck": {
        "question": "What feature allows you to set spending limits and receive email alerts before costs get too high?",
        "answer": "OCI Budgets"
      }
    },
    {
      "id": "ocifoundations-09",
      "domain": "Governance, Pricing, and Billing",
      "title": "OCI Support Levels",
      "definition": "Tiered technical assistance plans determining response times, available proactive services, and developer support channels.",
      "characteristics": [
        "Basic Support is included for free with all tenancies, offering documentation and community forums",
        "Developer Support is designed for small teams with a 24-hour response time for non-technical issues",
        "Enterprise and Premier Support provide 24/7 coverage for severe production outages with 15-minute response targets"
      ],
      "examTip": "For critical production environments requiring rapid incident response, always select Enterprise or Premier Support.",
      "commonTrap": "Assuming Basic Support includes guaranteed phone or chat SLAs for emergency production issues.",
      "quickCheck": {
        "question": "Which OCI support tier is included at no additional cost for all customer accounts?",
        "answer": "Basic Support"
      }
    },
    {
      "id": "ocifoundations-10",
      "domain": "Governance, Pricing, and Billing",
      "title": "Universal Credits Pricing Model",
      "definition": "A flexible payment model where customers purchase cloud credits upfront and spend them across any eligible IaaS or PaaS service.",
      "characteristics": [
        "Provides steep discounts compared to standard pay-as-you-go hourly rates",
        "Allows seamless switching between cloud services without renegotiating contracts",
        "Enables predictable budgeting through upfront commitment pricing"
      ],
      "examTip": "Universal Credits give you full access to all current and future OCI cloud services under a single contract.",
      "commonTrap": "Thinking Universal Credits lock you into using only a single specific service like Compute or Storage.",
      "quickCheck": {
        "question": "What OCI pricing model provides discounts for committing to a fixed spending amount upfront?",
        "answer": "Universal Credits"
      }
    }
  ]
};
export default guide;
