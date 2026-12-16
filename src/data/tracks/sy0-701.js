export const track = {
  "id": "sy0-701",
  "slug": "sy0-701",
  "code": "SY0-701",
  "title": "CompTIA Security+ (SY0-701)",
  "provider": "CompTIA",
  "interactiveItems": [
    {
      "id": "sy0-701-cli-1",
      "title": "TCP SYN Stealth Scan",
      "category": "CLI",
      "codeSnippet": "nmap -sS -p 22,80,443 --open 10.10.0.0/24",
      "tokens": [
        {
          "fragment": "-sS",
          "label": "TCP SYN Stealth Scan",
          "explanation": "Sends SYN packets and resets before completing the 3-way handshake.",
          "examTrap": "UDP scans (-sU) are much slower because there is no handshake ACK."
        }
      ],
      "relatedDomain": "Security Operations"
    },
    {
      "id": "sy0-701-cli-2",
      "title": "Certificate Inspection",
      "category": "CLI",
      "codeSnippet": "openssl x509 -in server.crt -text -noout",
      "tokens": [
        {
          "fragment": "x509",
          "label": "Certificate Inspection",
          "explanation": "Verifies SANs, issuer chain, and expiration dates on TLS certificates.",
          "examTrap": "Self-signed certs fail chain-of-trust validation in browsers unless explicitly trusted."
        }
      ],
      "relatedDomain": "General Security Concepts"
    },
    {
      "id": "sy0-701-cli-3",
      "title": "Automated Incident Response",
      "category": "Prompt / Config",
      "codeSnippet": "SIEM: Correlate logs -> SOAR: Execute automated containment playbook",
      "tokens": [
        {
          "fragment": "SOAR",
          "label": "Automated Incident Response",
          "explanation": "SOAR automates repetitive containment steps (e.g., isolating an infected host).",
          "examTrap": "SIEM aggregates and alerts; it does not execute automated remediation without SOAR."
        }
      ],
      "relatedDomain": "Security Architecture"
    },
    {
      "id": "sy0-701-rule-1",
      "title": "NIST Incident Response Lifecycle Phases",
      "category": "Architecture Rule",
      "codeSnippet": "A structured four-phase incident response framework ensures breaches are contained, eradicated, and documented while preserving forensic integrity.",
      "tokens": [
        {
          "fragment": "Security Operations",
          "label": "NIST Incident Response Lifecycle Phases",
          "explanation": "Exact sequence: 1. Preparation → 2. Detection & Analysis → 3. Containment, Eradication & Recovery → 4. Post-Incident Activity.",
          "examTrap": "Wiping and re-imaging an actively compromised server before isolating it and capturing volatile memory."
        }
      ],
      "relatedDomain": "Security Operations"
    },
    {
      "id": "sy0-701-rule-2",
      "title": "Symmetric vs. Asymmetric Encryption & Hashing",
      "category": "Architecture Rule",
      "codeSnippet": "Cryptographic primitives protect confidentiality, integrity, authentication, and non-repudiation across networks and storage.",
      "tokens": [
        {
          "fragment": "General Security Concepts",
          "label": "Symmetric vs. Asymmetric Encryption & Hashing",
          "explanation": "Symmetric (AES-256, ChaCha20): single shared secret key; ultra-fast for bulk disk/TLS data encryption.",
          "examTrap": "Using symmetric AES alone for non-repudiation or confusing hashing (one-way) with encryption (reversible)."
        }
      ],
      "relatedDomain": "General Security Concepts"
    },
    {
      "id": "sy0-701-rule-3",
      "title": "Zero Trust Architecture (Control Plane vs. Data Plane)",
      "category": "Architecture Rule",
      "codeSnippet": "Zero Trust removes implicit network-location trust, verifying identity, device health, and least-privilege context on every request.",
      "tokens": [
        {
          "fragment": "Security Architecture",
          "label": "Zero Trust Architecture (Control Plane vs. Data Plane)",
          "explanation": "Control Plane: Policy Engine (PE) and Policy Administrator (PA) evaluate trust signals and make access decisions.",
          "examTrap": "Granting standing implicit trust once a user connects inside a corporate VPN perimeter."
        }
      ],
      "relatedDomain": "Security Architecture"
    },
    {
      "id": "sy0-701-rule-4",
      "title": "Social Engineering & Application Attack Vectors",
      "category": "Architecture Rule",
      "codeSnippet": "Recognizing attack signatures allows security engineers to deploy targeted technical and administrative controls.",
      "tokens": [
        {
          "fragment": "Threats, Vulnerabilities, and Mitigations",
          "label": "Social Engineering & Application Attack Vectors",
          "explanation": "SQL Injection (SQLi): attacker injects SQL syntax into unvalidated inputs; mitigated by parameterized queries / prepared statements.",
          "examTrap": "Concatenating user inputs into SQL strings alongside client-side JavaScript validation only."
        }
      ],
      "relatedDomain": "Threats, Vulnerabilities, and Mitigations"
    },
    {
      "id": "sy0-701-rule-5",
      "title": "Identity, PAM, Federation & Kerberos / SAML / OIDC",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise identity architectures centralize authentication and restrict privileged administrative access.",
      "tokens": [
        {
          "fragment": "Security Operations",
          "label": "Identity, PAM, Federation & Kerberos / SAML / OIDC",
          "explanation": "Privileged Access Management (PAM): enforces Just-In-Time (JIT) elevation, password vaulting, and session recording for admins.",
          "examTrap": "Allowing NTP clock drift (>5 mins) between domain controllers, breaking Kerberos TGT validation."
        }
      ],
      "relatedDomain": "Security Operations"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sy0-701-sc-1",
      "question": "An analyst confirms ransomware is actively encrypting a workstation. What is the immediate next step after Detection & Analysis?",
      "contextTags": [
        "SY0-701",
        "Security Operations"
      ],
      "keySignals": [
        "Exact sequence: 1",
        "Contain compromised hosts (VLAN isolation/firewall block) BEFORE "
      ],
      "detailedAnswer": "Containment (isolate the host from the network immediately). A structured four-phase incident response framework ensures breaches are contained, eradicated, and documented while preserving forensic integrity.",
      "commonMistake": "Wiping and re-imaging an actively compromised server before isolating it and capturing volatile memory."
    },
    {
      "id": "sy0-701-sc-2",
      "question": "Which cryptographic property proves a sender cannot deny having signed a contract?",
      "contextTags": [
        "SY0-701",
        "General Security Concepts"
      ],
      "keySignals": [
        "Symmetric (AES-256, ChaCha20): single shared secret key; ultra-fa",
        "Asymmetric (RSA, ECC): public/private key pair; used for key exch"
      ],
      "detailedAnswer": "Non-repudiation (via asymmetric digital signatures). Cryptographic primitives protect confidentiality, integrity, authentication, and non-repudiation across networks and storage.",
      "commonMistake": "Using symmetric AES alone for non-repudiation or confusing hashing (one-way) with encryption (reversible)."
    },
    {
      "id": "sy0-701-sc-3",
      "question": "In NIST Zero Trust architecture, which component enforces the allow/deny decision directly in the traffic path?",
      "contextTags": [
        "SY0-701",
        "Security Architecture"
      ],
      "keySignals": [
        "Control Plane: Policy Engine (PE) and Policy Administrator (PA) e",
        "Data Plane: Policy Enforcement Point (PEP) enables, monitors, and"
      ],
      "detailedAnswer": "Policy Enforcement Point (PEP) in the Data Plane. Zero Trust removes implicit network-location trust, verifying identity, device health, and least-privilege context on every request.",
      "commonMistake": "Granting standing implicit trust once a user connects inside a corporate VPN perimeter."
    },
    {
      "id": "sy0-701-sc-4",
      "question": "Which coding practice permanently eliminates SQL Injection vulnerabilities in web applications?",
      "contextTags": [
        "SY0-701",
        "Threats, Vulnerabilities, and Mitigations"
      ],
      "keySignals": [
        "SQL Injection (SQLi): attacker injects SQL syntax into unvalidate",
        "Cross-Site Scripting (XSS): malicious JavaScript executes in a vi"
      ],
      "detailedAnswer": "Parameterized queries (prepared statements). Recognizing attack signatures allows security engineers to deploy targeted technical and administrative controls.",
      "commonMistake": "Concatenating user inputs into SQL strings alongside client-side JavaScript validation only."
    },
    {
      "id": "sy0-701-sc-5",
      "question": "Which PAM capability grants temporary administrator privileges only for a 2-hour maintenance window and revokes them automatically?",
      "contextTags": [
        "SY0-701",
        "Security Operations"
      ],
      "keySignals": [
        "Privileged Access Management (PAM): enforces Just-In-Time (JIT) e",
        "SAML 2"
      ],
      "detailedAnswer": "Just-In-Time (JIT) privileged access. Enterprise identity architectures centralize authentication and restrict privileged administrative access.",
      "commonMistake": "Allowing NTP clock drift (>5 mins) between domain controllers, breaking Kerberos TGT validation."
    },
    {
      "id": "sy0-701-sc-6",
      "question": "A server asset worth $100,000 suffers a 30% exposure factor once every 2 years (ARO = 0.5). What is the ALE?",
      "contextTags": [
        "SY0-701",
        "Security Program Management and Oversight"
      ],
      "keySignals": [
        "ALE = SLE × ARO (Annualized Loss Expectancy = Single Loss Expecta",
        "RPO = maximum acceptable data loss (determines backup frequency);"
      ],
      "detailedAnswer": "$15,000 (SLE = $30,000 × ARO 0.5 = $15,000). Quantitative and qualitative risk analysis aligns security investments and business continuity targets with business impact.",
      "commonMistake": "Confusing RAID redundancy (hardware fault tolerance) with an immutable 3-2-1 disaster recovery backup."
    }
  ]
};
export default track;
