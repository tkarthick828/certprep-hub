export const guide = {
  "id": "cism",
  "code": "CISM",
  "title": "Certified Information Security Manager (CISM)",
  "provider": "ISACA",
  "topics": [
    {
      "id": "cism-t-1",
      "domain": "Information Security Governance",
      "title": "Information Security Governance Core Patterns",
      "definition": "Information Security Governance represents 17% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Security Governance.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Security Governance is 17% of CISM.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Security Governance' (17%) on CISM?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-t-2",
      "domain": "Information Security Risk Management",
      "title": "Information Security Risk Management Core Patterns",
      "definition": "Information Security Risk Management represents 20% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Security Risk Management.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Security Risk Management is 20% of CISM.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Security Risk Management' (20%) on CISM?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-t-3",
      "domain": "Information Security Program",
      "title": "Information Security Program Core Patterns",
      "definition": "Information Security Program represents 33% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Information Security Program.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Information Security Program is 33% of CISM.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Information Security Program' (33%) on CISM?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-t-4",
      "domain": "Incident Management",
      "title": "Incident Management Core Patterns",
      "definition": "Incident Management represents 30% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Incident Management.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Incident Management is 30% of CISM.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Incident Management' (30%) on CISM?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-t-5",
      "domain": "Information Security Risk Management",
      "title": "Your enterprise cloud environment is experiencing significant latency spikes...",
      "definition": "Implementing granular quality of service policies ensures mission-critical applications receive sufficient resources during peak times. This approach effectively balances performance requirements with cost-efficiency by preventing low-priority tasks from driving unnecessary cloud spend.",
      "characteristics": [
        "Best Practice: Implement infrastructure-level request throttling and prioritize mission-critical workloads using granular quality of service policies.",
        "Why distractors fail: Horizontal scaling is cost-prohibitive and fails to address the underlying issue of resource contention from non-critical tasks.",
        "Why distractors fail: Global rate limiting may inadvertently block legitimate mission-critical traffic and does not optimize internal resource allocation."
      ],
      "examTip": "Implement infrastructure-level request throttling and prioritize mission-critical workloads using granular quality of service policies.",
      "quickCheck": {
        "question": "Your enterprise cloud environment is experiencing significant latency spikes during batch processing jobs, leading to increased costs and degraded service availability. An initial assessment reveals that non-critical analytics tasks are consuming excessive compute resources during peak business hours, causing resource starvation for mission-critical applications. As the security manager, which strategy should you implement to balance operational requirements, cost-efficiency, and system performance while maintaining security posture according to organizational risk management frameworks?",
        "answer": "Implement infrastructure-level request throttling and prioritize mission-critical workloads using granular quality of service policies."
      },
      "commonTrap": "Horizontal scaling is cost-prohibitive and fails to address the underlying issue of resource contention from non-critical tasks."
    },
    {
      "id": "cism-t-6",
      "domain": "Information Security Risk Management",
      "title": "A global telecommunications provider is transitioning its legacy billing...",
      "definition": "Automated scanning combined with image signing ensures that only verified, secure code enters the production environment. This approach effectively mitigates supply chain risks while supporting the speed of a containerized deployment model.",
      "characteristics": [
        "Best Practice: Implement automated image scanning in the CI/CD pipeline and enforce strict image signing to ensure only verified code is deployed.",
        "Why distractors fail: Blocking all vulnerabilities can halt production if false positives occur or if patching is delayed for complex legacy dependencies.",
        "Why distractors fail: Manual verification does not scale and is prone to human error, failing to provide the required automated security assurance."
      ],
      "examTip": "Implement automated image scanning in the CI/CD pipeline and enforce strict image signing to ensure only verified code is deployed.",
      "quickCheck": {
        "question": "A global telecommunications provider is transitioning its legacy billing system to a containerized architecture on a hybrid cloud. The security architect discovers that container images contain outdated libraries that are not detected until runtime, increasing the risk of exploitation. To remediate this while maintaining deployment velocity, which control should the organization implement to verify the integrity of the container supply chain before these images are deployed into the production environment?",
        "answer": "Implement automated image scanning in the CI/CD pipeline and enforce strict image signing to ensure only verified code is deployed."
      },
      "commonTrap": "Blocking all vulnerabilities can halt production if false positives occur or if patching is delayed for complex legacy dependencies."
    },
    {
      "id": "cism-t-7",
      "domain": "Information Security Program",
      "title": "A global aerospace firm is integrating a sensitive supply...",
      "definition": "A centralized IAM framework ensures consistent policy enforcement while reducing the risks associated with manual, unmonitored overrides. This approach aligns with governance best practices by providing a single source of truth for access across international boundaries.",
      "characteristics": [
        "Best Practice: Implement a centralized identity and access management framework with role-based policies that enforce uniform standards globally.",
        "Why distractors fail: Local overrides undermine global security posture and increase the risk of inconsistent policy application.",
        "Why distractors fail: Distributed ledger technology adds unnecessary complexity and does not address the core need for standardized governance."
      ],
      "examTip": "Implement a centralized identity and access management framework with role-based policies that enforce uniform standards globally.",
      "quickCheck": {
        "question": "A global aerospace firm is integrating a sensitive supply chain management system across multiple international regional offices. During a recent audit, you identified that cross-border data synchronization often fails when regional security policies conflict with corporate-wide access controls. The IT team reports that manual overrides are currently being used to bypass these sync errors, creating potential visibility gaps. Which action should the CISM prioritize to ensure consistent security governance while maintaining operational availability across these disparate global regional nodes?",
        "answer": "Implement a centralized identity and access management framework with role-based policies that enforce uniform standards globally."
      },
      "commonTrap": "Local overrides undermine global security posture and increase the risk of inconsistent policy application."
    },
    {
      "id": "cism-t-8",
      "domain": "Information Security Program",
      "title": "A leading agricultural technology firm utilizes a network of...",
      "definition": "Secure boot, signed firmware, and encrypted transport protect remote IoT devices from unauthorized code injection. These controls ensure that only authentic, trusted software updates can be applied to edge hardware.",
      "characteristics": [
        "Best Practice: Implement secure boot mechanisms, cryptographically signed firmware updates, and encrypted wireless transport protocols.",
        "Why distractors fail: Disabling encryption leaves wireless communications wide open to eavesdropping, packet tampering, and man-in-the-middle attacks.",
        "Why distractors fail: Physically recalling all remote sensors is financially and logistically prohibitive for large-scale agricultural deployments."
      ],
      "examTip": "Implement secure boot mechanisms, cryptographically signed firmware updates, and encrypted wireless transport protocols.",
      "quickCheck": {
        "question": "A leading agricultural technology firm utilizes a network of remote IoT soil sensors communicating over wireless links to a central farm management server. Security audits reveal that the sensor firmware lacks digital signature verification, allowing threat actors to inject malicious code over the air. What remediation action must the information security manager implement?",
        "answer": "Implement secure boot mechanisms, cryptographically signed firmware updates, and encrypted wireless transport protocols."
      },
      "commonTrap": "Disabling encryption leaves wireless communications wide open to eavesdropping, packet tampering, and man-in-the-middle attacks."
    },
    {
      "id": "cism-t-9",
      "domain": "Incident Management",
      "title": "A critical legacy application in your production environment is...",
      "definition": "Utilizing a read-only replica allows for necessary data backups without interfering with the primary transactional database's integrity or performance. This approach maintains business continuity while providing the required data protection without creating resource contention.",
      "characteristics": [
        "Best Practice: Implement a read-only replica for backup operations to offload processing demands and prevent direct impact on the primary transaction environment.",
        "Why distractors fail: Shifting schedules may not fully prevent corruption if transactions remain high-volume and resource contention is the underlying cause.",
        "Why distractors fail: Strict locking often causes significant application timeouts and service degradation, which is unacceptable for high-volume enterprise systems."
      ],
      "examTip": "Implement a read-only replica for backup operations to offload processing demands and prevent direct impact on the primary transaction environment.",
      "quickCheck": {
        "question": "A critical legacy application in your production environment is experiencing intermittent data corruption following a recent patch deployment. The incident response team confirms the corruption occurs only when multiple high-volume transactions overlap with automated database backup routines. To ensure business continuity while maintaining strict data consistency, which technical mitigation strategy should the information security manager prioritize to address the identified vulnerability?",
        "answer": "Implement a read-only replica for backup operations to offload processing demands and prevent direct impact on the primary transaction environment."
      },
      "commonTrap": "Shifting schedules may not fully prevent corruption if transactions remain high-volume and resource contention is the underlying cause."
    },
    {
      "id": "cism-t-10",
      "domain": "Incident Management",
      "title": "During an incident response exercise, an enterprise discovers that...",
      "definition": "Enforcing strict segregation of duties and revoking direct production write access for developers while utilizing controlled pipelines eliminates unauthorized modifications. This satisfies regulatory compliance and robust governance standards.",
      "characteristics": [
        "Best Practice: Enforce strict segregation of duties by revoking direct production write access for developers and implementing controlled deployment pipelines.",
        "Why distractors fail: Providing developers with permanent master encryption keys violates segregation of duties and compromises data integrity.",
        "Why distractors fail: Outsourcing database management without verification or agreements introduces severe third-party risk and compliance violations."
      ],
      "examTip": "Enforce strict segregation of duties by revoking direct production write access for developers and implementing controlled deployment pipelines.",
      "quickCheck": {
        "question": "During an incident response exercise, an enterprise discovers that internal developers have unrestricted write access to production database clusters. The board mandates immediate remediation to satisfy regulatory compliance and risk governance mandates. How should the security team proceed?",
        "answer": "Enforce strict segregation of duties by revoking direct production write access for developers and implementing controlled deployment pipelines."
      },
      "commonTrap": "Providing developers with permanent master encryption keys violates segregation of duties and compromises data integrity."
    }
  ]
};
export default guide;
