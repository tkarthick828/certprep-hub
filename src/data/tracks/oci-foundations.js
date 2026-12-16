export const track = {
  "id": "oci-foundations",
  "slug": "oci-foundations",
  "code": "OCI-FOUND",
  "title": "Oracle Cloud Infrastructure Foundations Associate",
  "provider": "Oracle",
  "interactiveItems": [
    {
      "id": "oci-foundations-cli-1",
      "title": "VCN CIDR Allocation",
      "category": "CLI",
      "codeSnippet": "oci network vcn create --compartment-id ocid1.compartment... --cidr-block 10.0.0.0/16 --display-name prod-vcn",
      "tokens": [
        {
          "fragment": "--cidr-block",
          "label": "VCN CIDR Allocation",
          "explanation": "Defines the private IPv4 address space for the Virtual Cloud Network.",
          "examTrap": "Use Service Gateway for private OCI Object Storage access, not NAT Gateway."
        }
      ],
      "relatedDomain": "Core OCI Services (Compute, Storage, Networking)"
    },
    {
      "id": "oci-foundations-cli-2",
      "title": "OCI IAM Aggregate Resource-Type",
      "category": "CLI",
      "codeSnippet": "oci iam policy create --compartment-id <tenancy-ocid> --statements '[\"Allow group NetAdmins to manage virtual-network-family in compartment Prod\"]'",
      "tokens": [
        {
          "fragment": "virtual-network-family",
          "label": "OCI IAM Aggregate Resource-Type",
          "explanation": "Grants permissions across VCNs, subnets, route tables, and security lists.",
          "examTrap": "OCI IAM denies by default; explicit Allow statements are required."
        }
      ],
      "relatedDomain": "Security and Identity"
    },
    {
      "id": "oci-foundations-cli-3",
      "title": "OCI GenAI Serving Mode",
      "category": "Prompt / Config",
      "codeSnippet": "oci generative-ai-inference chat-result --compartment-id <ocid> --serving-mode ON_DEMAND",
      "tokens": [
        {
          "fragment": "ON_DEMAND",
          "label": "OCI GenAI Serving Mode",
          "explanation": "Pay-per-token shared inference for standard foundation models.",
          "examTrap": "T-Few fine-tuning and guaranteed SLA throughput require DEDICATED AI clusters."
        }
      ],
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "oci-foundations-rule-1",
      "title": "OCI Regions, Availability Domains, Fault Domains & VCNs",
      "category": "Architecture Rule",
      "codeSnippet": "OCI organizes physical infrastructure into Regions, Availability Domains (ADs — isolated data centers), and Fault Domains (FDs — anti-affinity hardware groups inside an AD), connected via Virtual Cloud Networks (VCNs).",
      "tokens": [
        {
          "fragment": "Core OCI Services (Compute, Storage, Networking)",
          "label": "OCI Regions, Availability Domains, Fault Domains & VCNs",
          "explanation": "Each Availability Domain has 3 Fault Domains to protect against single-rack/power failures.",
          "examTrap": "Confusing NAT Gateway (internet outbound for private subnets) with Service Gateway (private OCI backbone access)."
        }
      ],
      "relatedDomain": "Core OCI Services (Compute, Storage, Networking)"
    },
    {
      "id": "oci-foundations-rule-2",
      "title": "OCI Compartments, IAM Policies & Cloud Guard",
      "category": "Architecture Rule",
      "codeSnippet": "OCI isolates and organizes resources logically using Compartments, governed by human-readable IAM Policies (`Allow group X to manage Y in compartment Z`).",
      "tokens": [
        {
          "fragment": "Security and Identity",
          "label": "OCI Compartments, IAM Policies & Cloud Guard",
          "explanation": "Compartments are global, logical containers—resources in different regions can live in the same compartment.",
          "examTrap": "Assuming Compartments are tied to a single OCI Region."
        }
      ],
      "relatedDomain": "Security and Identity"
    },
    {
      "id": "oci-foundations-rule-3",
      "title": "CAPEX vs OPEX in Cloud Computing",
      "category": "Architecture Rule",
      "codeSnippet": "Cloud computing shifts financial models from Capital Expenditure (upfront hardware investments) to Operational Expenditure (pay-as-you-go utility billing).",
      "tokens": [
        {
          "fragment": "Cloud Concepts",
          "label": "CAPEX vs OPEX in Cloud Computing",
          "explanation": "No upfront hardware capacity planning required",
          "examTrap": "Confusing OpEx with fixed yearly maintenance contracts."
        }
      ],
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "oci-foundations-rule-4",
      "title": "Cloud Deployment Models",
      "category": "Architecture Rule",
      "codeSnippet": "Classification models defining how cloud infrastructure is hosted, managed, and shared among users.",
      "tokens": [
        {
          "fragment": "Cloud Concepts",
          "label": "Cloud Deployment Models",
          "explanation": "Public Cloud infrastructure is owned and operated by a third-party provider like OCI",
          "examTrap": "Assuming a hybrid cloud implies running two completely separate public clouds without integration."
        }
      ],
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "oci-foundations-rule-5",
      "title": "OCI Tenancy and Console",
      "category": "Architecture Rule",
      "codeSnippet": "A tenancy is the root secure and isolated partition of your OCI account, managed via a web-based administrative console.",
      "tokens": [
        {
          "fragment": "Getting Started with OCI",
          "label": "OCI Tenancy and Console",
          "explanation": "Created automatically by Oracle when you sign up for an account",
          "examTrap": "Thinking a tenancy is just a single project folder rather than the entire enterprise account root."
        }
      ],
      "relatedDomain": "Getting Started with OCI"
    }
  ],
  "interviewScenarios": [
    {
      "id": "oci-foundations-sc-1",
      "question": "How many Fault Domains exist within each OCI Availability Domain?",
      "contextTags": [
        "OCI-FOUND",
        "Core OCI Services (Compute, Storage, Networking)"
      ],
      "keySignals": [
        "Each Availability Domain has 3 Fault Domains to protect against s",
        "VCNs use Internet Gateways (public), NAT Gateways (outbound-only "
      ],
      "detailedAnswer": "Three (3) Fault Domains. OCI organizes physical infrastructure into Regions, Availability Domains (ADs — isolated data centers), and Fault Domains (FDs — anti-affinity hardware groups inside an AD), connected via Virtual Cloud Networks (VCNs).",
      "commonMistake": "Confusing NAT Gateway (internet outbound for private subnets) with Service Gateway (private OCI backbone access)."
    },
    {
      "id": "oci-foundations-sc-2",
      "question": "A user belongs to a group with no IAM Policies attached. What access do they have to OCI resources?",
      "contextTags": [
        "OCI-FOUND",
        "Security and Identity"
      ],
      "keySignals": [
        "Compartments are global, logical containers—resources in differen",
        "OCI IAM follows least privilege: access is denied by default unle"
      ],
      "detailedAnswer": "None—OCI IAM denies all access by default. OCI isolates and organizes resources logically using Compartments, governed by human-readable IAM Policies (`Allow group X to manage Y in compartment Z`).",
      "commonMistake": "Assuming Compartments are tied to a single OCI Region."
    },
    {
      "id": "oci-foundations-sc-3",
      "question": "Which financial model describes OCI subscription pricing?",
      "contextTags": [
        "OCI-FOUND",
        "Cloud Concepts"
      ],
      "keySignals": [
        "No upfront hardware capacity planning required",
        "Billing scales linearly with actual consumption"
      ],
      "detailedAnswer": "Operational Expenditure (OPEX) Cloud computing shifts financial models from Capital Expenditure (upfront hardware investments) to Operational Expenditure (pay-as-you-go utility billing).",
      "commonMistake": "Confusing OpEx with fixed yearly maintenance contracts."
    },
    {
      "id": "oci-foundations-sc-4",
      "question": "Which cloud deployment model features dedicated hardware managed on-premises by a public cloud vendor?",
      "contextTags": [
        "OCI-FOUND",
        "Cloud Concepts"
      ],
      "keySignals": [
        "Public Cloud infrastructure is owned and operated by a third-part",
        "Private Cloud is dedicated solely to a single organization, offer"
      ],
      "detailedAnswer": "Hybrid Cloud (Cloud at Customer) Classification models defining how cloud infrastructure is hosted, managed, and shared among users.",
      "commonMistake": "Assuming a hybrid cloud implies running two completely separate public clouds without integration."
    },
    {
      "id": "oci-foundations-sc-5",
      "question": "What is the highest-level container for your resources in OCI?",
      "contextTags": [
        "OCI-FOUND",
        "Getting Started with OCI"
      ],
      "keySignals": [
        "Created automatically by Oracle when you sign up for an account",
        "Assigned a unique cloud home region upon creation"
      ],
      "detailedAnswer": "Tenancy A tenancy is the root secure and isolated partition of your OCI account, managed via a web-based administrative console.",
      "commonMistake": "Thinking a tenancy is just a single project folder rather than the entire enterprise account root."
    },
    {
      "id": "oci-foundations-sc-6",
      "question": "How much persistent storage is provided for free with OCI Cloud Shell?",
      "contextTags": [
        "OCI-FOUND",
        "Getting Started with OCI"
      ],
      "keySignals": [
        "OCI Cloud Shell is a free, browser-based Linux terminal pre-confi",
        "Cloud Shell provides 5 GB of persistent storage in your home regi"
      ],
      "detailedAnswer": "5 GB Developer tools that provide programmatic and command-line interfaces to manage OCI services without installing local software.",
      "commonMistake": "Believing Cloud Shell storage is ephemeral and gets erased immediately when closing the browser tab."
    }
  ]
};
export default track;
