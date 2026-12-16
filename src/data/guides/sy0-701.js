export const guide = {
  "id": "sy0-701",
  "code": "SY0-701",
  "title": "CompTIA Security+ (SY0-701)",
  "provider": "CompTIA",
  "topics": [
    {
      "id": "sec-01",
      "domain": "Security Operations",
      "title": "NIST Incident Response Lifecycle Phases",
      "definition": "A structured four-phase incident response framework ensures breaches are contained, eradicated, and documented while preserving forensic integrity.",
      "characteristics": [
        "Exact sequence: 1. Preparation → 2. Detection & Analysis → 3. Containment, Eradication & Recovery → 4. Post-Incident Activity.",
        "Contain compromised hosts (VLAN isolation/firewall block) BEFORE wiping or re-imaging during Eradication.",
        "Conduct a Lessons Learned meeting in Post-Incident Activity to update playbooks and detection rules."
      ],
      "examTip": "Never skip Containment to jump straight to Eradication—wiping a live host destroys volatile RAM forensics.",
      "quickCheck": {
        "question": "An analyst confirms ransomware is actively encrypting a workstation. What is the immediate next step after Detection & Analysis?",
        "answer": "Containment (isolate the host from the network immediately)."
      },
      "commonTrap": "Wiping and re-imaging an actively compromised server before isolating it and capturing volatile memory."
    },
    {
      "id": "sec-02",
      "domain": "General Security Concepts",
      "title": "Symmetric vs. Asymmetric Encryption & Hashing",
      "definition": "Cryptographic primitives protect confidentiality, integrity, authentication, and non-repudiation across networks and storage.",
      "characteristics": [
        "Symmetric (AES-256, ChaCha20): single shared secret key; ultra-fast for bulk disk/TLS data encryption.",
        "Asymmetric (RSA, ECC): public/private key pair; used for key exchange, TLS certificates, and digital signatures (non-repudiation).",
        "Hashing (SHA-256, SHA-3): one-way fixed-length digest verifying file integrity (cannot be decrypted)."
      ],
      "examTip": "Digital signatures encrypt a hash with the SENDER’s private key and verify with the SENDER’s public key.",
      "quickCheck": {
        "question": "Which cryptographic property proves a sender cannot deny having signed a contract?",
        "answer": "Non-repudiation (via asymmetric digital signatures)."
      },
      "commonTrap": "Using symmetric AES alone for non-repudiation or confusing hashing (one-way) with encryption (reversible)."
    },
    {
      "id": "sec-03",
      "domain": "Security Architecture",
      "title": "Zero Trust Architecture (Control Plane vs. Data Plane)",
      "definition": "Zero Trust removes implicit network-location trust, verifying identity, device health, and least-privilege context on every request.",
      "characteristics": [
        "Control Plane: Policy Engine (PE) and Policy Administrator (PA) evaluate trust signals and make access decisions.",
        "Data Plane: Policy Enforcement Point (PEP) enables, monitors, and terminates the actual user-to-resource session.",
        "Microsegmentation isolates workloads east-west inside VPCs/datacenters so a single breach cannot move laterally."
      ],
      "examTip": "Zero Trust assumes the internal corporate network is already compromised (\"never trust, always verify\").",
      "quickCheck": {
        "question": "In NIST Zero Trust architecture, which component enforces the allow/deny decision directly in the traffic path?",
        "answer": "Policy Enforcement Point (PEP) in the Data Plane."
      },
      "commonTrap": "Granting standing implicit trust once a user connects inside a corporate VPN perimeter."
    },
    {
      "id": "sec-04",
      "domain": "Threats, Vulnerabilities, and Mitigations",
      "title": "Social Engineering & Application Attack Vectors",
      "definition": "Recognizing attack signatures allows security engineers to deploy targeted technical and administrative controls.",
      "characteristics": [
        "SQL Injection (SQLi): attacker injects SQL syntax into unvalidated inputs; mitigated by parameterized queries / prepared statements.",
        "Cross-Site Scripting (XSS): malicious JavaScript executes in a victim’s browser; mitigated by context-aware output encoding and CSP headers.",
        "Spear Phishing / Whaling / Business Email Compromise (BEC): targeted impersonation mitigated by DMARC/DKIM/SPF and out-of-band verification."
      ],
      "examTip": "Parameterized queries / prepared statements are the #1 defense against SQL Injection.",
      "quickCheck": {
        "question": "Which coding practice permanently eliminates SQL Injection vulnerabilities in web applications?",
        "answer": "Parameterized queries (prepared statements)."
      },
      "commonTrap": "Concatenating user inputs into SQL strings alongside client-side JavaScript validation only."
    },
    {
      "id": "sec-05",
      "domain": "Security Operations",
      "title": "Identity, PAM, Federation & Kerberos / SAML / OIDC",
      "definition": "Enterprise identity architectures centralize authentication and restrict privileged administrative access.",
      "characteristics": [
        "Privileged Access Management (PAM): enforces Just-In-Time (JIT) elevation, password vaulting, and session recording for admins.",
        "SAML 2.0: XML-based enterprise web SSO between an Identity Provider (IdP) and Service Provider (SP).",
        "OAuth 2.0 handles delegated authorization (scoped tokens), while OpenID Connect (OIDC) adds JSON-based user authentication."
      ],
      "examTip": "OAuth 2.0 = Authorization (\"what apps can access\"); OIDC / SAML = Authentication (\"who you are\").",
      "quickCheck": {
        "question": "Which PAM capability grants temporary administrator privileges only for a 2-hour maintenance window and revokes them automatically?",
        "answer": "Just-In-Time (JIT) privileged access."
      },
      "commonTrap": "Allowing NTP clock drift (>5 mins) between domain controllers, breaking Kerberos TGT validation."
    },
    {
      "id": "sec-06",
      "domain": "Security Program Management and Oversight",
      "title": "Risk Management, BIA (RTO, RPO, MTTR, MTBF) & Agreements",
      "definition": "Quantitative and qualitative risk analysis aligns security investments and business continuity targets with business impact.",
      "characteristics": [
        "ALE = SLE × ARO (Annualized Loss Expectancy = Single Loss Expectancy × Annualized Rate of Occurrence).",
        "RPO = maximum acceptable data loss (determines backup frequency); RTO = maximum tolerable downtime.",
        "MTBF = average uptime between hardware failures; MTTR = average time to repair a failed component."
      ],
      "examTip": "Backups run every 4 hours = 4-hour RPO.",
      "quickCheck": {
        "question": "A server asset worth $100,000 suffers a 30% exposure factor once every 2 years (ARO = 0.5). What is the ALE?",
        "answer": "$15,000 (SLE = $30,000 × ARO 0.5 = $15,000)."
      },
      "commonTrap": "Confusing RAID redundancy (hardware fault tolerance) with an immutable 3-2-1 disaster recovery backup."
    },
    {
      "id": "sec-07",
      "domain": "Threats, Vulnerabilities, and Mitigations",
      "title": "Vulnerability Scanning vs. Penetration Testing",
      "definition": "Continuous vulnerability assessment identifies known weaknesses, while penetration testing simulates active adversarial exploitation.",
      "characteristics": [
        "Credentialed scans log into hosts to inspect missing OS patches and registry/config flaws with far fewer false negatives.",
        "Non-credentialed scans probe external ports/services from an attacker’s unauthenticated perspective.",
        "Penetration tests require signed Rules of Engagement (RoE) defining scope, allowed exploits, and emergency contacts."
      ],
      "examTip": "CVSS measures technical vulnerability severity (0.0–10.0), not business asset criticality.",
      "quickCheck": {
        "question": "Why do security teams run credentialed vulnerability scans alongside external unauthenticated scans?",
        "answer": "Credentialed scans detect internal missing patches and misconfigurations invisible from external port probes."
      },
      "commonTrap": "Confusing passive/credentialed vulnerability scans with active exploitation during a penetration test."
    },
    {
      "id": "sec-08",
      "domain": "Security Architecture",
      "title": "Network Security Controls (NAC, WAF, IDS/IPS, VPN)",
      "definition": "Layered network defenses inspect traffic at the perimeter, application layer, and endpoint admission boundary.",
      "characteristics": [
        "802.1X Network Access Control (NAC): verifies device certificates and posture health before admitting endpoints onto the LAN/Wi-Fi.",
        "Web Application Firewall (WAF): inspects Layer 7 HTTP traffic to block SQLi, XSS, and OWASP Top 10 attacks.",
        "IPS sits inline to actively drop malicious packets; IDS passively alerts on mirrored traffic."
      ],
      "examTip": "Quarantining a laptop with an outdated antivirus signature onto a remediation VLAN = NAC.",
      "quickCheck": {
        "question": "Which control inspects endpoint patch/antivirus posture before allowing a laptop onto the corporate network?",
        "answer": "Network Access Control (NAC) using IEEE 802.1X."
      },
      "commonTrap": "Running permissive allow-any ingress firewall rules relying solely on host OS firewalls."
    },
    {
      "id": "sec-09",
      "domain": "Security Operations",
      "title": "SIEM, SOAR, EDR/XDR & DLP Detection-to-Response Stack",
      "definition": "Modern Security Operations combine SIEM log correlation, automated SOAR playbooks, EDR/XDR host containment, and DLP egress enforcement to shrink Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR).",
      "characteristics": [
        "SIEM collects, normalizes, and correlates logs across firewalls, AD, endpoints, and cloud APIs to fire prioritized alerts.",
        "SOAR executes automated incident playbooks (enrich IP reputation, isolate endpoint via EDR, open ticket, notify SOC).",
        "DLP blocks sensitive patterns (SSNs, credit cards, private keys) from leaving via email, USB, or web uploads."
      ],
      "examTip": "Need log aggregation + correlation? SIEM. Need automated playbook orchestration cutting MTTR? SOAR. Need endpoint process rollback/isolation? EDR.",
      "commonTrap": "Confusing SIEM (passive log aggregation & correlation) with SOAR (automated multi-tool response orchestration) or DLP (data egress prevention).",
      "quickCheck": {
        "question": "A SOC wants high-severity alerts to automatically query threat intel, disable the AD account, and quarantine the laptop without manual steps. Which platform performs this?",
        "answer": "SOAR (Security Orchestration, Automation, and Response) executing automated playbooks."
      }
    },
    {
      "id": "sec-10",
      "domain": "Security Program Management and Oversight",
      "title": "Control Categories, 3-2-1 Backups & Quantitative Risk Formulas",
      "definition": "Security Program Management classifies controls by function (Preventive, Detective, Corrective, Deterrent, Compensating) and measures business exposure via SLE/ARO/ALE and BIA metrics.",
      "characteristics": [
        "Compensating Control = alternative mitigation when a legacy/medical device cannot accept patches or standard agents (e.g., strict VLAN micro-segmentation).",
        "3-2-1 Backup Strategy (3 copies, 2 media types, 1 offsite/immutable) guarantees ransomware recovery — RAID is hardware availability, NOT a backup.",
        "SLE = Asset Value × Exposure Factor; ALE = Single Loss Expectancy × Annualized Rate of Occurrence (ARO)."
      ],
      "examTip": "Legacy system can’t be patched (`Windows XP` / medical IoT)? Compensating controls (network segmentation + IPS). Quantitative loss? SLE = AV×EF, ALE = SLE×ARO.",
      "commonTrap": "Treating RAID mirroring as a ransomware disaster-recovery backup or multiplying Asset Value directly by ARO without Exposure Factor.",
      "quickCheck": {
        "question": "A $100,000 server suffers a 40% loss factor from hardware theft occurring once every 2 years (ARO = 0.5). What is the Annualized Loss Expectancy (ALE)?",
        "answer": "SLE = $100,000 × 0.40 = $40,000; ALE = $40,000 × 0.5 = $20,000 per year."
      }
    }
  ]
};
export default guide;
