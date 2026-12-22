export const track = {
  "id": "ccna",
  "slug": "ccna",
  "code": "CCNA",
  "title": "Cisco Certified Network Associate (200-301)",
  "provider": "Cisco",
  "interactiveItems": [
    {
      "id": "ccna-cli-1",
      "title": "IOS Routing & VLAN Verification",
      "category": "CLI",
      "codeSnippet": "show ip route\nshow ip ospf neighbor\nshow vlan brief",
      "tokens": [
        {
          "fragment": "show ip route",
          "label": "IOS Routing & VLAN Verification",
          "explanation": "Verifies longest-prefix-match routing entries, OSPF adjacency states (FULL), and switch VLAN assignments.",
          "examTrap": "Administrative Distance breaks ties between protocols (Connected 0 < Static 1 < OSPF 110 < RIP 120)."
        }
      ],
      "relatedDomain": "Network Fundamentals"
    },
    {
      "id": "ccna-cli-2",
      "title": "802.1Q VLAN Trunking",
      "category": "CLI",
      "codeSnippet": "interface GigabitEthernet0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30",
      "tokens": [
        {
          "fragment": "switchport mode trunk",
          "label": "802.1Q VLAN Trunking",
          "explanation": "Carries tagged frames for multiple VLANs between switches while keeping only the allowed VLAN list.",
          "examTrap": "Native VLAN mismatch on both ends of a trunk causes CDP warnings and potential VLAN hopping."
        }
      ],
      "relatedDomain": "Network Access"
    },
    {
      "id": "ccna-cli-3",
      "title": "Router Path Selection Order",
      "category": "Architecture Rule",
      "codeSnippet": "Longest Prefix Match -> Lowest Administrative Distance -> Lowest Metric",
      "tokens": [
        {
          "fragment": "Longest Prefix Match",
          "label": "Router Path Selection Order",
          "explanation": "Routers always prefer the most specific subnet mask (e.g., /26 beats /24) before checking AD or metric.",
          "examTrap": "A /26 OSPF route (AD 110) beats a /24 Static route (AD 1) because prefix length wins first."
        }
      ],
      "relatedDomain": "IP Connectivity"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ccna-sc-1",
      "question": "What is the primary exam priority in 'Network Fundamentals' (20%) on CCNA?",
      "contextTags": [
        "CCNA",
        "Network Fundamentals"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Network Fundamentals.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Network Fundamentals represents 20% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-sc-2",
      "question": "What is the primary exam priority in 'Network Access' (20%) on CCNA?",
      "contextTags": [
        "CCNA",
        "Network Access"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Network Access.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Network Access represents 20% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-sc-3",
      "question": "What is the primary exam priority in 'IP Connectivity' (25%) on CCNA?",
      "contextTags": [
        "CCNA",
        "IP Connectivity"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under IP Connectivity.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. IP Connectivity represents 25% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-sc-4",
      "question": "What is the primary exam priority in 'IP Services' (10%) on CCNA?",
      "contextTags": [
        "CCNA",
        "IP Services"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under IP Services.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. IP Services represents 10% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-sc-5",
      "question": "What is the primary exam priority in 'Security Fundamentals' (15%) on CCNA?",
      "contextTags": [
        "CCNA",
        "Security Fundamentals"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Security Fundamentals.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Security Fundamentals represents 15% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    },
    {
      "id": "ccna-sc-6",
      "question": "What is the primary exam priority in 'Automation and Programmability' (10%) on CCNA?",
      "contextTags": [
        "CCNA",
        "Automation and Programmability"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Automation and Programmability.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Automation and Programmability represents 10% of the CCNA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned Cisco answer."
    }
  ]
};
export default track;
