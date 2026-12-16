export const guide = {
  "id": "az-305",
  "code": "AZ-305",
  "title": "Microsoft Certified: Azure Solutions Architect Expert",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az305-01",
      "domain": "Design Identity, Governance, and Monitoring Solutions",
      "title": "Azure Landing Zones, Management Groups & Azure Policy",
      "definition": "Enterprise Azure governance organizes subscriptions under hierarchical Management Groups, enforcing compliance guardrails with Azure Policy and role-based access via Entra ID.",
      "characteristics": [
        "Management Groups nest up to 6 levels deep; Policies and RBAC inherit downward to Subscriptions and Resource Groups.",
        "Use Entra ID Privileged Identity Management (PIM) for just-in-time (JIT) elevated admin access.",
        "Azure Monitor + Log Analytics Workspaces centralize telemetry across hybrid and multi-subscription workloads."
      ],
      "examTip": "Need to block deployment of unapproved VM SKUs or non-compliant regions across all subscriptions? Assign an Azure Policy at the Management Group level.",
      "commonTrap": "Using RBAC alone to restrict resource types or regions instead of Azure Policy.",
      "quickCheck": {
        "question": "An architect must prevent teams from creating Public IP addresses across 15 subscriptions. What is the cleanest solution?",
        "answer": "Assign a Deny Azure Policy at the parent Management Group."
      }
    },
    {
      "id": "az305-02",
      "domain": "Design Data Storage Solutions",
      "title": "Azure Blob Storage Tiering Strategies",
      "definition": "Automating the movement of blob data across Hot, Cool, Cold, and Archive tiers based on access patterns to minimize storage costs.",
      "characteristics": [
        "Hot and Cool tiers support real-time data access with varying latency and storage versus transaction costs.",
        "Cold tier is optimized for infrequently accessed data that needs to be stored for at least 90 days.",
        "Archive tier provides lowest storage cost but requires rehydration taking up to 15 hours before reading."
      ],
      "examTip": "If the question asks for long-term compliance data that is rarely accessed, select Archive tier with Lifecycle Management policies.",
      "commonTrap": "Assuming immediate read access for Archive data without accounting for the mandatory rehydration time and associated retrieval costs.",
      "quickCheck": {
        "question": "What is the minimum storage duration required for data placed in the Azure Blob Cold tier?",
        "answer": "90 days"
      }
    },
    {
      "id": "az305-03",
      "domain": "Design Data Storage Solutions",
      "title": "Azure SQL Database Service Tiers and Deployment Options",
      "definition": "Selecting the right deployment model (Single Database, Elastic Pool, or Managed Instance) and purchasing model (DTU vs vCore) for application workloads.",
      "characteristics": [
        "Elastic Pools share resources among multiple databases, ideal for multi-tenant SaaS applications with fluctuating usage.",
        "Azure SQL Managed Instance provides near 100% compatibility with SQL Server on-premises for lift-and-shift migrations.",
        "Hyperscale tier scales storage up to 100 TB independently of compute resources using a distributed storage architecture."
      ],
      "examTip": "Choose Azure SQL Managed Instance when the application requires cross-database queries, CLR, or SQL Agent jobs.",
      "commonTrap": "Proposing a standard single Azure SQL database when multiple databases with unpredictable spikes need to share a pooled resource budget.",
      "quickCheck": {
        "question": "Which Azure SQL deployment option supports native cross-database queries and SQL Agent jobs?",
        "answer": "Azure SQL Managed Instance"
      }
    },
    {
      "id": "az305-04",
      "domain": "Design Data Storage Solutions",
      "title": "Azure Cosmos DB Consistency Models",
      "definition": "Choosing the appropriate consistency level to balance data read performance, availability, and global latency in distributed NoSQL workloads.",
      "characteristics": [
        "Strong consistency guarantees linearizability and monotonic reads but increases latency and reduces availability.",
        "Eventual consistency offers the lowest latency and highest availability with out-of-order reads possible.",
        "Bounded Staleness ensures reads lag behind writes by a maximum of K operations or T time intervals."
      ],
      "examTip": "Session consistency is the default and best choice for user-profile applications, balancing strong single-client guarantees with high performance.",
      "commonTrap": "Selecting Strong consistency by default for global applications, which severely harms global write latency and multi-region availability.",
      "quickCheck": {
        "question": "Which Cosmos DB consistency level guarantees that reads will never lag behind writes by more than a specified time interval?",
        "answer": "Bounded Staleness"
      }
    },
    {
      "id": "az305-05",
      "domain": "Design Business Continuity Solutions",
      "title": "Azure Backup and Recovery Services Vaults",
      "definition": "Designing comprehensive backup strategies for Azure VMs, SQL databases, and file shares using Recovery Services or Backup vaults.",
      "characteristics": [
        "Recovery Services Vault manages backups for Azure VMs, SQL in Azure VMs, Azure Files, and on-premises workloads via MARS.",
        "Backup Vault is a newer resource type designed for backing up operational data sources like Azure Disks and Azure Blobs.",
        "Cross-Region Restore (CRR) allows restoring backed-up data in a secondary paired Azure region during an outage."
      ],
      "examTip": "Always verify if the exam scenario requires backing up newer operational data sources like Azure Managed Disks, which require a Backup Vault rather than a Recovery Services Vault.",
      "commonTrap": "Assuming Recovery Services Vault supports all modern operational backup targets without checking vault compatibility limits.",
      "quickCheck": {
        "question": "Which vault type must be used to configure backups for Azure Managed Disks?",
        "answer": "Backup Vault"
      }
    },
    {
      "id": "az305-06",
      "domain": "Design Business Continuity Solutions",
      "title": "Azure Site Recovery (ASR) Disaster Recovery Architecture",
      "definition": "Replicating workloads from a primary site to a secondary target region to ensure business continuity during catastrophic infrastructure failures.",
      "characteristics": [
        "ASR supports replication of physical servers, VMware, Hyper-V, and Azure Virtual Machines to another Azure region.",
        "Recovery Plan objects allow sequencing the startup order of multi-tier applications using custom scripts or manual actions.",
        "Test failover operations can be performed anytime without impacting active production replication or application uptime."
      ],
      "examTip": "Test failovers do not impact ongoing replication; always recommend regular test failovers to validate disaster recovery readiness and compliance.",
      "commonTrap": "Confusing Backup (snapshots and vault storage) with Site Recovery (near-continuous live replication and orchestration).",
      "quickCheck": {
        "question": "Does running a test failover in Azure Site Recovery interrupt ongoing production data replication?",
        "answer": "No"
      }
    },
    {
      "id": "az305-07",
      "domain": "Design Business Continuity Solutions",
      "title": "Azure Database Geo-Replication and Failover Groups",
      "definition": "Configuring automatic and manual replication channels across Azure regions for relational and NoSQL databases to achieve low RPO and RTO.",
      "characteristics": [
        "Active geo-replication allows creating up to four readable secondary databases in the same or different Azure regions.",
        "Auto-failover groups manage replication and failover of a group of databases across regions with a single DNS endpoint listener.",
        "Cosmos DB supports automatic multi-region writes with multi-master replication for sub-10ms global latency."
      ],
      "examTip": "When designing high availability across regions for Azure SQL, recommend Auto-Failover Groups over manual geo-replication to automate failover logic.",
      "commonTrap": "Designing complex custom application logic for database failover instead of using built-in Azure SQL Auto-Failover Groups.",
      "quickCheck": {
        "question": "What feature provides automated failover management for a collection of Azure SQL databases across regions?",
        "answer": "Auto-Failover Groups"
      }
    },
    {
      "id": "az305-08",
      "domain": "Design Infrastructure Solutions",
      "title": "Azure Virtual Network Peering and Transit Routing",
      "definition": "Connecting virtual networks privately across regions or subscriptions using high-speed Microsoft backbone routing.",
      "characteristics": [
        "VNet peering is non-transitive by default; spoke VNets cannot communicate through a hub VNet unless gateway transit or custom routing is configured.",
        "Global VNet peering enables low-latency connectivity between virtual networks in different Azure regions.",
        "Network Security Groups (NSGs) and User Defined Routes (UDRs) remain fully effective across peered virtual networks."
      ],
      "examTip": "If a hub-and-spoke architecture requires spoke-to-spoke communication via the hub, you must enable Gateway Transit on the hub and Remote Gateways on the spokes, or deploy an Azure Firewall/NVA.",
      "commonTrap": "Assuming VNet peering is automatically transitive and allows all spokes to reach each other without a hub transit configuration.",
      "quickCheck": {
        "question": "Is Azure Virtual Network peering transitive by default?",
        "answer": "No"
      }
    },
    {
      "id": "az305-09",
      "domain": "Design Infrastructure Solutions",
      "title": "Azure Load Balancer vs Azure Application Gateway vs Azure Front Door",
      "definition": "Selecting the correct load balancing and traffic routing service based on OSI layer, protocol, and global versus regional scope.",
      "characteristics": [
        "Azure Load Balancer operates at Layer 4 (TCP/UDP) providing high-performance, ultra-low latency regional load balancing.",
        "Azure Application Gateway operates at Layer 7 (HTTP/HTTPS) offering WAF, cookie-based session affinity, and URL path-based routing.",
        "Azure Front Door is a global Layer 7 load balancer with integrated CDN, anycast routing, and Web Application Firewall."
      ],
      "examTip": "Use Application Gateway for regional web apps needing SSL termination and path routing; use Front Door for global multi-region web applications.",
      "commonTrap": "Using Azure Load Balancer for HTTP/S traffic when URL path-based routing or SSL termination is required.",
      "quickCheck": {
        "question": "Which Azure load balancing service provides global Layer 7 routing with built-in CDN capabilities?",
        "answer": "Azure Front Door"
      }
    },
    {
      "id": "az305-10",
      "domain": "Design Infrastructure Solutions",
      "title": "Azure Compute Selection: VMs, Container Apps, and AKS",
      "definition": "Choosing the appropriate compute workload abstraction based on operational complexity, scaling requirements, and application architecture.",
      "characteristics": [
        "Azure Virtual Machines provide maximum control and are ideal for lift-and-shift of legacy monolithic applications.",
        "Azure Container Apps (ACA) provides serverless container hosting powered by Kubernetes without requiring direct cluster management.",
        "Azure Kubernetes Service (AKS) offers full control over enterprise-grade Kubernetes clusters for complex microservices orchestration."
      ],
      "examTip": "For modern microservices where the team wants containerization without managing underlying nodes, choose Azure Container Apps over AKS.",
      "commonTrap": "Proposing full AKS clusters for simple containerized web apps that could easily run on Azure Container Apps or App Service.",
      "quickCheck": {
        "question": "Which Azure compute service offers serverless container orchestration without direct management of Kubernetes master nodes?",
        "answer": "Azure Container Apps"
      }
    }
  ]
};
export default guide;
