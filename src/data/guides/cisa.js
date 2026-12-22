export const guide = {
  "id": "cisa",
  "code": "CISA",
  "title": "Certified Information Systems Auditor (CISA)",
  "provider": "ISACA",
  "topics": [
    {
      "id": "cisa-t-1",
      "domain": "Information Systems Auditing Process",
      "title": "Information Systems Auditing Process Core Patterns",
      "definition": "Information Systems Auditing Process represents 18% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Systems Auditing Process.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Systems Auditing Process is 18% of CISA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Systems Auditing Process' (18%) on CISA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-t-2",
      "domain": "Governance and Management of IT",
      "title": "Governance and Management of IT Core Patterns",
      "definition": "Governance and Management of IT represents 18% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Governance and Management of IT.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Governance and Management of IT is 18% of CISA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Governance and Management of IT' (18%) on CISA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-t-3",
      "domain": "Information Systems Acquisition, Development, and Implementation",
      "title": "Information Systems Acquisition, Development, and Implementation Core Patterns",
      "definition": "Information Systems Acquisition, Development, and Implementation represents 12% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Systems Acquisition, Development, and Implementation.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Systems Acquisition, Development, and Implementation is 12% of CISA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Systems Acquisition, Development, and Implementation' (12%) on CISA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-t-4",
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Information Systems Operations and Business Resilience Core Patterns",
      "definition": "Information Systems Operations and Business Resilience represents 26% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Systems Operations and Business Resilience.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Systems Operations and Business Resilience is 26% of CISA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Systems Operations and Business Resilience' (26%) on CISA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-t-5",
      "domain": "Protection of Information Assets",
      "title": "Protection of Information Assets Core Patterns",
      "definition": "Protection of Information Assets represents 26% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Protection of Information Assets.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Protection of Information Assets is 26% of CISA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Protection of Information Assets' (26%) on CISA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-t-6",
      "domain": "Information Systems Auditing Process",
      "title": "An IS auditor is reviewing identity and access management...",
      "definition": "Replacing static credentials with short-lived tokens and scoping permissions to explicit needs enforces the principle of least privilege. This effectively mitigates the risk of credential compromise in a multi-tenant cloud ecosystem.",
      "characteristics": [
        "Best Practice: Replace static credentials with short-lived tokens and restrict service account permissions to explicit operational requirements.",
        "Why distractors fail: Password managers do not adequately secure machine-to-machine service accounts against modern interception techniques.",
        "Why distractors fail: Compliance attestations are administrative controls that fail to provide technical prevention against credential exposure."
      ],
      "examTip": "Replace static credentials with short-lived tokens and restrict service account permissions to explicit operational requirements.",
      "quickCheck": {
        "question": "An IS auditor is reviewing identity and access management controls within a multi-tenant cloud environment. The audit reveals that service accounts utilized by third-party analytics tools have unbounded static credentials with full storage bucket access. What primary remediation strategy must the IS auditor mandate to ensure robust security governance?",
        "answer": "Replace static credentials with short-lived tokens and restrict service account permissions to explicit operational requirements."
      },
      "commonTrap": "Password managers do not adequately secure machine-to-machine service accounts against modern interception techniques."
    },
    {
      "id": "cisa-t-7",
      "domain": "Governance and Management of IT",
      "title": "A national healthcare network experiences severe application lag because...",
      "definition": "Decoupling heavy tasks via an asynchronous message broker ensures web request threads remain free and responsive. This pattern eliminates lag and significantly improves user experience during intensive operations.",
      "characteristics": [
        "Best Practice: Adopt an asynchronous message broker architecture to decouple file processing from web request threads.",
        "Why distractors fail: Increasing timeout thresholds does not fix the lag; it only makes users wait longer for a response.",
        "Why distractors fail: Instructing users to compress files is impractical and can corrupt crucial diagnostic image details."
      ],
      "examTip": "Adopt an asynchronous message broker architecture to decouple file processing from web request threads.",
      "quickCheck": {
        "question": "A national healthcare network experiences severe application lag because medical imaging files are processed synchronously within the main web request thread. The auditor needs to recommend an architectural pattern to improve responsiveness. Which approach is most effective?",
        "answer": "Adopt an asynchronous message broker architecture to decouple file processing from web request threads."
      },
      "commonTrap": "Increasing timeout thresholds does not fix the lag; it only makes users wait longer for a response."
    },
    {
      "id": "cisa-t-8",
      "domain": "Information Systems Operations and Business Resilience",
      "title": "A large retail bank uses a mainframe-based core banking...",
      "definition": "Partitioning allows multiple batch processes to run concurrently on non-overlapping data segments, drastically reducing the total execution time. This maintains strict transactional integrity while resolving the bottleneck caused by serial processing of a single large table.",
      "characteristics": [
        "Best Practice: Implement a partitioned database structure to enable parallel batch processing across independent segments of the historical transaction data.",
        "Why distractors fail: Disk I/O speed is rarely the primary constraint in mainframe batch jobs compared to database lock contention and serial logic.",
        "Why distractors fail: Offloading read-only tasks helps during the day but does not reduce the fundamental serial overhead of the core batch write jobs."
      ],
      "examTip": "Implement a partitioned database structure to enable parallel batch processing across independent segments of the historical transaction data.",
      "quickCheck": {
        "question": "A large retail bank uses a mainframe-based core banking system that supports legacy batch jobs. The IT audit team identifies that the batch processing window is shrinking, threatening to overlap with online transaction hours. The current jobs perform excessive read-writes against a single centralized database table. Which optimization strategy provides the best balance between maintaining audit trail integrity and significantly reducing the batch window duration?",
        "answer": "Implement a partitioned database structure to enable parallel batch processing across independent segments of the historical transaction data."
      },
      "commonTrap": "Disk I/O speed is rarely the primary constraint in mainframe batch jobs compared to database lock contention and serial logic."
    },
    {
      "id": "cisa-t-9",
      "domain": "Information Systems Operations and Business Resilience",
      "title": "A global logistics provider is evaluating the security controls...",
      "definition": "Provisioning individual accounts combined with activity monitoring ensures complete non-repudiation and individual accountability for all database actions. This directly satisfies standard IT governance and auditing requirements.",
      "characteristics": [
        "Best Practice: Provision individual user accounts for each database engineer and enable comprehensive database activity monitoring",
        "Why distractors fail: Assigning administrative rights to general office workers violates least-privilege principles and creates immense security risks.",
        "Why distractors fail: Publishing administrative passwords on a physical bulletin board drastically increases vulnerability to unauthorized system breaches."
      ],
      "examTip": "Provision individual user accounts for each database engineer and enable comprehensive database activity monitoring",
      "quickCheck": {
        "question": "A global logistics provider is evaluating the security controls protecting its core freight tracking database. The audit committee discovers that database administrator accounts are shared among multiple database engineers, making individual accountability impossible during forensic investigations. What corrective control measure should the IS auditor require the organization to implement immediately?",
        "answer": "Provision individual user accounts for each database engineer and enable comprehensive database activity monitoring"
      },
      "commonTrap": "Assigning administrative rights to general office workers violates least-privilege principles and creates immense security risks."
    },
    {
      "id": "cisa-t-10",
      "domain": "Protection of Information Assets",
      "title": "An aerospace manufacturer is auditing its collaborative research platform...",
      "definition": "ABAC provides the fine-grained control necessary to adjust permissions based on dynamic attributes like project status or clearance. This is ideal for managing complex international partnerships where access needs change frequently and require automated enforcement.",
      "characteristics": [
        "Best Practice: Implement Attribute-Based Access Control (ABAC) to dynamically grant permissions based on project status, user clearance, and current location.",
        "Why distractors fail: RBAC becomes difficult to manage at scale as the number of roles increases, leading to 'role explosion' and complex administrative overhead.",
        "Why distractors fail: IP-based restrictions are insufficient for global partners and do not address the need for granular, context-aware permission management."
      ],
      "examTip": "Implement Attribute-Based Access Control (ABAC) to dynamically grant permissions based on project status, user clearance, and current location.",
      "quickCheck": {
        "question": "An aerospace manufacturer is auditing its collaborative research platform used by international partners. The platform allows external access to proprietary schematics. The audit reveals that access control is currently managed by static group memberships, leading to excessive permissions for long-term partners. The manufacturer needs a flexible access control model that enforces principle of least privilege while allowing for rapid onboarding and offboarding of international partners as project requirements evolve.",
        "answer": "Implement Attribute-Based Access Control (ABAC) to dynamically grant permissions based on project status, user clearance, and current location."
      },
      "commonTrap": "RBAC becomes difficult to manage at scale as the number of roles increases, leading to 'role explosion' and complex administrative overhead."
    }
  ]
};
export default guide;
