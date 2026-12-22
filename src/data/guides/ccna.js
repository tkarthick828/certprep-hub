export const guide = {
  "id": "ccna",
  "code": "CCNA",
  "title": "Cisco Certified Network Associate (200-301)",
  "provider": "Cisco",
  "topics": [
    {
      "id": "ccna-t-1",
      "domain": "Network Fundamentals",
      "title": "Network Fundamentals Core Patterns",
      "definition": "Network Fundamentals represents 20% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Network Fundamentals.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Network Fundamentals is 20% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Network Fundamentals' (20%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-2",
      "domain": "Network Access",
      "title": "Network Access Core Patterns",
      "definition": "Network Access represents 20% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Network Access.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Network Access is 20% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Network Access' (20%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-3",
      "domain": "IP Connectivity",
      "title": "IP Connectivity Core Patterns",
      "definition": "IP Connectivity represents 25% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under IP Connectivity.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: IP Connectivity is 25% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'IP Connectivity' (25%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-4",
      "domain": "IP Services",
      "title": "IP Services Core Patterns",
      "definition": "IP Services represents 10% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under IP Services.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: IP Services is 10% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'IP Services' (10%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-5",
      "domain": "Security Fundamentals",
      "title": "Security Fundamentals Core Patterns",
      "definition": "Security Fundamentals represents 15% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Security Fundamentals.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Security Fundamentals is 15% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Security Fundamentals' (15%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-6",
      "domain": "Automation and Programmability",
      "title": "Automation and Programmability Core Patterns",
      "definition": "Automation and Programmability represents 10% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "characteristics": [
        "Master the core frameworks, standards, and controls tested under Automation and Programmability.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "examTip": "Allocate study time proportionally: Automation and Programmability is 10% of CCNA.",
      "quickCheck": {
        "question": "What is the primary exam priority in 'Automation and Programmability' (10%) on CCNA?",
        "answer": "Applying vendor/framework best practices aligned with risk, security, and operational goals."
      },
      "commonTrap": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-t-7",
      "domain": "Network Fundamentals",
      "title": "A campus network is experiencing intermittent packet drops during...",
      "definition": "A strict priority queue ensures that the most critical traffic is serviced immediately, while WRR provides fair and predictable service for the remaining traffic classes. This combination is ideal for high-speed trunk links.",
      "characteristics": [
        "Best Practice: Configure a strict priority queue for the most critical traffic and use weighted round robin (WRR) for the remaining traffic classes.",
        "Why distractors fail: CBWFQ is excellent for bandwidth guarantees but does not offer the low-latency priority handling of a strict priority queue.",
        "Why distractors fail: ECN is a proactive mechanism but does not provide the immediate traffic prioritization needed for critical data flows."
      ],
      "examTip": "Configure a strict priority queue for the most critical traffic and use weighted round robin (WRR) for the remaining traffic classes.",
      "quickCheck": {
        "question": "A campus network is experiencing intermittent packet drops during periods of high traffic on a 10Gbps trunk between the distribution and core layers. The drops are occurring on the egress queue of the distribution switch. The engineer wants to ensure that critical traffic is not dropped while allowing best-effort traffic to use the remaining bandwidth. Which QoS mechanism is best suited to satisfy this requirement in an environment with high-speed uplinks?",
        "answer": "Configure a strict priority queue for the most critical traffic and use weighted round robin (WRR) for the remaining traffic classes."
      },
      "commonTrap": "CBWFQ is excellent for bandwidth guarantees but does not offer the low-latency priority handling of a strict priority queue."
    },
    {
      "id": "ccna-t-8",
      "domain": "IP Connectivity",
      "title": "An enterprise network engineer is configuring static routes across...",
      "definition": "A floating static route uses a higher administrative distance than the primary route, ensuring it remains inactive until the primary path fails. This provides a reliable backup mechanism without active load balancing.",
      "characteristics": [
        "Best Practice: Deploy floating static routes by setting a higher administrative distance on the backup route than the primary path for reliable failover.",
        "Why distractors fail: Unequal administrative distances do not balance traffic but rather establish a primary and backup path without active-active load sharing.",
        "Why distractors fail: Identical administrative distances trigger equal-cost multi-pathing, which violates the requirement for an idle backup link."
      ],
      "examTip": "Deploy floating static routes by setting a higher administrative distance on the backup route than the primary path for reliable failover.",
      "quickCheck": {
        "question": "An enterprise network engineer is configuring static routes across redundant serial links to balance traffic and ensure automatic failover. The primary link should handle all standard traffic while a backup link remains idle unless failure occurs. How can the engineer achieve this specific forwarding behavior?",
        "answer": "Deploy floating static routes by setting a higher administrative distance on the backup route than the primary path for reliable failover."
      },
      "commonTrap": "Unequal administrative distances do not balance traffic but rather establish a primary and backup path without active-active load sharing."
    },
    {
      "id": "ccna-t-9",
      "domain": "IP Connectivity",
      "title": "A network administrator is troubleshooting an EIGRP routing issue...",
      "definition": "EIGRP requires the primary subnet and K-values to match for adjacency formation. Unlike OSPF, EIGRP does not require Hello intervals to match, but primary subnets must align for the neighbor relationship to be established over the serial link.",
      "characteristics": [
        "Best Practice: The primary IP addresses must belong to the same subnet, and the configured Hello intervals must be identical on both router interfaces.",
        "Why distractors fail: Authentication is an optional security feature and is not required for the adjacency to form, as long as both sides remain unconfigured.",
        "Why distractors fail: While Hello intervals do not need to match, the claim that they are ignored is misleading; primary subnets remain a hard requirement for adjacency."
      ],
      "examTip": "The primary IP addresses must belong to the same subnet, and the configured Hello intervals must be identical on both router interfaces.",
      "quickCheck": {
        "question": "A network administrator is troubleshooting an EIGRP routing issue where two routers in the same autonomous system fail to form an adjacency. Both routers are connected via a point-to-point serial link, and show ip protocols confirms the AS numbers and K-values match. The engineer suspects an issue with the Hello packets. Which specific parameter must match exactly between the two routers for an EIGRP adjacency to form on a shared segment, preventing an adjacency stuck in the 'stuck in active' state?",
        "answer": "The primary IP addresses must belong to the same subnet, and the configured Hello intervals must be identical on both router interfaces."
      },
      "commonTrap": "Authentication is an optional security feature and is not required for the adjacency to form, as long as both sides remain unconfigured."
    },
    {
      "id": "ccna-t-10",
      "domain": "Security Fundamentals",
      "title": "An enterprise network experiences frequent DHCP starvation attacks where...",
      "definition": "DHCP Snooping is specifically designed to prevent DHCP starvation by validating DHCP messages and rate-limiting them on untrusted ports. By defining the uplink as trusted, the switch ensures only legitimate DHCP responses from the authorized server are processed by clients.",
      "characteristics": [
        "Best Practice: Enable DHCP Snooping on all untrusted access ports and configure a trusted uplink to the DHCP server to validate all client lease requests.",
        "Why distractors fail: Port Security limits MAC addresses but does not inherently validate DHCP traffic or prevent a single authorized device from requesting multiple IPs.",
        "Why distractors fail: While 802.1X provides strong identity, it is a more complex and costly deployment that does not natively replace the need for DHCP Snooping controls."
      ],
      "examTip": "Enable DHCP Snooping on all untrusted access ports and configure a trusted uplink to the DHCP server to validate all client lease requests.",
      "quickCheck": {
        "question": "An enterprise network experiences frequent DHCP starvation attacks where unauthorized devices exhaust the scope by requesting multiple IP addresses. The security team needs a cost-effective, scalable solution on the existing Cisco Catalyst access layer switches to prevent these address exhaustion events. The solution must integrate directly with the current hardware switching fabric to ensure that only authorized clients obtain IP addresses from the legitimate server.",
        "answer": "Enable DHCP Snooping on all untrusted access ports and configure a trusted uplink to the DHCP server to validate all client lease requests."
      },
      "commonTrap": "Port Security limits MAC addresses but does not inherently validate DHCP traffic or prevent a single authorized device from requesting multiple IPs."
    }
  ]
};
export default guide;
