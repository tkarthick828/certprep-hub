export const track = {
  "id": "pmp",
  "slug": "pmp",
  "code": "PMP",
  "title": "PMI Project Management Professional (PMP)",
  "provider": "PMI",
  "interactiveItems": [
    {
      "id": "pmp-cli-1",
      "title": "Proactive Risk Management",
      "category": "Architecture Rule",
      "codeSnippet": "Risk = Uncertain Future Event | Issue = Occurred Event",
      "tokens": [
        {
          "fragment": "Risk",
          "label": "Proactive Risk Management",
          "explanation": "Risks are logged in the Risk Register with probability/impact and mitigation plans.",
          "examTrap": "Treating an active Issue as a Risk delays immediate workaround execution."
        }
      ],
      "relatedDomain": "People"
    },
    {
      "id": "pmp-cli-2",
      "title": "Cost Performance Index",
      "category": "Prompt / Config",
      "codeSnippet": "CPI = EV / AC  |  SPI = EV / PV",
      "tokens": [
        {
          "fragment": "CPI",
          "label": "Cost Performance Index",
          "explanation": "CPI < 1.0 indicates over budget; SPI < 1.0 indicates behind schedule.",
          "examTrap": "Confusing CV (EV - AC) with SV (EV - PV) on earned value questions."
        }
      ],
      "relatedDomain": "Process"
    },
    {
      "id": "pmp-cli-3",
      "title": "Model Degradation Signal",
      "category": "Architecture Rule",
      "codeSnippet": "Data Drift (Input Distribution) vs. Concept Drift (Target Relationship)",
      "tokens": [
        {
          "fragment": "Concept Drift",
          "label": "Model Degradation Signal",
          "explanation": "Concept drift occurs when the statistical relationship between features and labels shifts.",
          "examTrap": "Retraining on stale labels without updating ground truth does not fix concept drift."
        }
      ],
      "relatedDomain": "Process"
    },
    {
      "id": "pmp-rule-1",
      "title": "Servant Leadership, Conflict Resolution & Stakeholder Engagement",
      "category": "Architecture Rule",
      "codeSnippet": "Modern PMP emphasizes servant leadership—removing impediments, coaching self-organizing teams, and resolving conflict collaboratively (Collaborate/Problem-Solve).",
      "tokens": [
        {
          "fragment": "People",
          "label": "Servant Leadership, Conflict Resolution & Stakeholder Engagement",
          "explanation": "Always assess/analyze the situation and meet with the team member or stakeholder BEFORE escalating to sponsors or HR.",
          "examTrap": "Choosing 'Escalate to the project sponsor' as the first response to a team conflict."
        }
      ],
      "relatedDomain": "People"
    },
    {
      "id": "pmp-rule-2",
      "title": "Critical Path Method",
      "category": "Architecture Rule",
      "codeSnippet": "A schedule network analysis technique used to estimate the minimum project duration and determine the amount of scheduling flexibility on logical network paths.",
      "tokens": [
        {
          "fragment": "Process",
          "label": "Critical Path Method",
          "explanation": "Calculates the longest path through the project network",
          "examTrap": "Assuming the critical path is always the one with the most expensive tasks or that it can never change during execution."
        }
      ],
      "relatedDomain": "Process"
    },
    {
      "id": "pmp-rule-3",
      "title": "Earned Value Management",
      "category": "Architecture Rule",
      "codeSnippet": "An industry standard method that combines scope, schedule, and resource measurements to assess project performance and progress.",
      "tokens": [
        {
          "fragment": "Process",
          "label": "Earned Value Management",
          "explanation": "Compares Planned Value, Earned Value, and Actual Cost",
          "examTrap": "Confusing Schedule Variance (EV - PV) with Cost Variance (EV - AC). Remember that variance is always Earned minus Actual/Planned."
        }
      ],
      "relatedDomain": "Process"
    },
    {
      "id": "pmp-rule-4",
      "title": "Risk Response Strategies",
      "category": "Architecture Rule",
      "codeSnippet": "Actions taken by the project team to address individual and overall project risks by enhancing opportunities and reducing threats.",
      "tokens": [
        {
          "fragment": "Process",
          "label": "Risk Response Strategies",
          "explanation": "Threat strategies include: Escalate, Avoid, Transfer, Mitigate, and Accept",
          "examTrap": "Confusing Mitigation (reducing probability or impact) with Avoidance (eliminating the threat entirely by changing the plan)."
        }
      ],
      "relatedDomain": "Process"
    },
    {
      "id": "pmp-rule-5",
      "title": "Agile Release Planning",
      "category": "Architecture Rule",
      "codeSnippet": "A high-level timeline for releasing software or deliverables, typically spanning three to six months, driven by product backlog prioritization.",
      "tokens": [
        {
          "fragment": "Process",
          "label": "Agile Release Planning",
          "explanation": "Based on product roadmap and team velocity",
          "examTrap": "Treating agile release planning as an unchangeable baseline like a traditional predictive project management schedule."
        }
      ],
      "relatedDomain": "Process"
    }
  ],
  "interviewScenarios": [
    {
      "id": "pmp-sc-1",
      "question": "Two senior developers disagree on an architecture approach, delaying a sprint. What should the project manager do first?",
      "contextTags": [
        "PMP",
        "People"
      ],
      "keySignals": [
        "Always assess/analyze the situation and meet with the team member",
        "Collaborate/Problem-Solve is the preferred win-win conflict resol"
      ],
      "detailedAnswer": "Facilitate a collaborative problem-solving session with both developers to evaluate options objectively. Modern PMP emphasizes servant leadership—removing impediments, coaching self-organizing teams, and resolving conflict collaboratively (Collaborate/Problem-Solve).",
      "commonMistake": "Choosing 'Escalate to the project sponsor' as the first response to a team conflict."
    },
    {
      "id": "pmp-sc-2",
      "question": "What is the total float of any activity on the critical path in a standard schedule?",
      "contextTags": [
        "PMP",
        "Process"
      ],
      "keySignals": [
        "Calculates the longest path through the project network",
        "Has zero or negative total float on critical path activities"
      ],
      "detailedAnswer": "Zero or negative. A schedule network analysis technique used to estimate the minimum project duration and determine the amount of scheduling flexibility on logical network paths.",
      "commonMistake": "Assuming the critical path is always the one with the most expensive tasks or that it can never change during execution."
    },
    {
      "id": "pmp-sc-3",
      "question": "If EV is 500 and AC is 600, what is the Cost Performance Index (CPI)?",
      "contextTags": [
        "PMP",
        "Process"
      ],
      "keySignals": [
        "Compares Planned Value, Earned Value, and Actual Cost",
        "Calculates Schedule Variance and Cost Variance to measure deviati"
      ],
      "detailedAnswer": "0.83 An industry standard method that combines scope, schedule, and resource measurements to assess project performance and progress.",
      "commonMistake": "Confusing Schedule Variance (EV - PV) with Cost Variance (EV - AC). Remember that variance is always Earned minus Actual/Planned."
    },
    {
      "id": "pmp-sc-4",
      "question": "Which risk response strategy involves purchasing insurance?",
      "contextTags": [
        "PMP",
        "Process"
      ],
      "keySignals": [
        "Threat strategies include: Escalate, Avoid, Transfer, Mitigate, a",
        "Opportunity strategies include: Escalate, Exploit, Share, Enhance"
      ],
      "detailedAnswer": "Transfer Actions taken by the project team to address individual and overall project risks by enhancing opportunities and reducing threats.",
      "commonMistake": "Confusing Mitigation (reducing probability or impact) with Avoidance (eliminating the threat entirely by changing the plan)."
    },
    {
      "id": "pmp-sc-5",
      "question": "What primary metric is used to forecast delivery capacity in agile release planning?",
      "contextTags": [
        "PMP",
        "Process"
      ],
      "keySignals": [
        "Based on product roadmap and team velocity",
        "Defines feature sets for upcoming iterations or releases"
      ],
      "detailedAnswer": "Velocity A high-level timeline for releasing software or deliverables, typically spanning three to six months, driven by product backlog prioritization.",
      "commonMistake": "Treating agile release planning as an unchangeable baseline like a traditional predictive project management schedule."
    },
    {
      "id": "pmp-sc-6",
      "question": "Which process uses quality audits to ensure the team is following organizational guidelines?",
      "contextTags": [
        "PMP",
        "Process"
      ],
      "keySignals": [
        "Manage Quality (QA) focuses on process improvement and quality au",
        "Control Quality (QC) inspects specific deliverables for defects b"
      ],
      "detailedAnswer": "Manage Quality The distinction between processes that ensure quality standards are met throughout the project lifecycle and those that verify specific deliverables meet requirements.",
      "commonMistake": "Selecting a quality control inspection when the scenario asks how to improve overall organizational project processes."
    }
  ]
};
export default track;
