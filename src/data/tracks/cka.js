export const track = {
  "id": "cka",
  "slug": "cka",
  "code": "CKA",
  "title": "Certified Kubernetes Administrator (CKA)",
  "provider": "CNCF",
  "interactiveItems": [
    {
      "id": "cka-cli-1",
      "title": "etcd Snapshot Backup",
      "category": "CLI",
      "codeSnippet": "ETCDCTL_API=3 etcdctl snapshot save /opt/backup.db --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key",
      "tokens": [
        {
          "fragment": "ETCDCTL_API=3",
          "label": "etcd Snapshot Backup",
          "explanation": "Backs up the entire Kubernetes cluster state stored in etcd using mutual TLS certificates.",
          "examTrap": "Always restore to a new --data-dir and update the etcd static pod manifest hostPath volume."
        }
      ],
      "relatedDomain": "Troubleshooting"
    },
    {
      "id": "cka-cli-2",
      "title": "Safe Node Drain",
      "category": "CLI",
      "codeSnippet": "kubectl drain node01 --ignore-daemonsets --delete-emptydir-data",
      "tokens": [
        {
          "fragment": "--ignore-daemonsets",
          "label": "Safe Node Drain",
          "explanation": "Cordons the node and evicts pods safely before kubeadm upgrade or OS maintenance.",
          "examTrap": "Omitting --ignore-daemonsets causes drain to fail when DaemonSet pods are present."
        }
      ],
      "relatedDomain": "Cluster Architecture, Installation & Configuration"
    },
    {
      "id": "cka-cli-3",
      "title": "NetworkPolicy Isolation",
      "category": "Prompt / Config",
      "codeSnippet": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nspec:\n  podSelector:\n    matchLabels: { app: api }\n  policyTypes: [\"Ingress\", \"Egress\"]",
      "tokens": [
        {
          "fragment": "policyTypes",
          "label": "NetworkPolicy Isolation",
          "explanation": "Once selected by a NetworkPolicy, pods deny all non-explicitly allowed traffic in the listed policyTypes.",
          "examTrap": "Listing Ingress without an ingress rule blocks ALL inbound traffic to matched pods."
        }
      ],
      "relatedDomain": "Services & Networking"
    }
  ],
  "interviewScenarios": [
    {
      "id": "cka-sc-1",
      "question": "What is the primary exam focus of 'Troubleshooting' (30%) on CKA?",
      "contextTags": [
        "CKA",
        "Troubleshooting"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Troubleshooting.",
        "Expect multi-step scenario questions testing Troubleshooting under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Troubleshooting. Troubleshooting accounts for 30% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-sc-2",
      "question": "What is the primary exam focus of 'Cluster Architecture, Installation & Configuration' (25%) on CKA?",
      "contextTags": [
        "CKA",
        "Cluster Architecture, Installation & Configuration"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Cluster Architecture, Installation & Configuration.",
        "Expect multi-step scenario questions testing Cluster Architecture, Installation & Configuration under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Cluster Architecture, Installation & Configuration. Cluster Architecture, Installation & Configuration accounts for 25% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-sc-3",
      "question": "What is the primary exam focus of 'Services & Networking' (20%) on CKA?",
      "contextTags": [
        "CKA",
        "Services & Networking"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Services & Networking.",
        "Expect multi-step scenario questions testing Services & Networking under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Services & Networking. Services & Networking accounts for 20% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-sc-4",
      "question": "What is the primary exam focus of 'Workloads & Scheduling' (15%) on CKA?",
      "contextTags": [
        "CKA",
        "Workloads & Scheduling"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Workloads & Scheduling.",
        "Expect multi-step scenario questions testing Workloads & Scheduling under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Workloads & Scheduling. Workloads & Scheduling accounts for 15% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-sc-5",
      "question": "What is the primary exam focus of 'Storage' (10%) on CKA?",
      "contextTags": [
        "CKA",
        "Storage"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Storage.",
        "Expect multi-step scenario questions testing Storage under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Storage. Storage accounts for 10% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    }
  ]
};
export default track;
