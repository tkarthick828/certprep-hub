export const guide = {
  "id": "pmp",
  "code": "PMP",
  "title": "PMI Project Management Professional (PMP)",
  "provider": "PMI",
  "topics": [
    {
      "id": "pmp-01",
      "domain": "People",
      "title": "Servant Leadership, Conflict Resolution & Stakeholder Engagement",
      "definition": "Modern PMP emphasizes servant leadership—removing impediments, coaching self-organizing teams, and resolving conflict collaboratively (Collaborate/Problem-Solve).",
      "characteristics": [
        "Always assess/analyze the situation and meet with the team member or stakeholder BEFORE escalating to sponsors or HR.",
        "Collaborate/Problem-Solve is the preferred win-win conflict resolution technique.",
        "Use a Stakeholder Engagement Assessment Matrix to move resistant/unaware stakeholders to supportive."
      ],
      "examTip": "On PMP situational questions, never immediately fire someone, escalate to the sponsor, or ignore a risk—analyze, collaborate, and coach first.",
      "commonTrap": "Choosing 'Escalate to the project sponsor' as the first response to a team conflict.",
      "quickCheck": {
        "question": "Two senior developers disagree on an architecture approach, delaying a sprint. What should the project manager do first?",
        "answer": "Facilitate a collaborative problem-solving session with both developers to evaluate options objectively."
      }
    },
    {
      "id": "pmp-02",
      "domain": "Process",
      "title": "Critical Path Method",
      "definition": "A schedule network analysis technique used to estimate the minimum project duration and determine the amount of scheduling flexibility on logical network paths.",
      "characteristics": [
        "Calculates the longest path through the project network",
        "Has zero or negative total float on critical path activities",
        "Uses forward pass for early dates and backward pass for late dates"
      ],
      "examTip": "If a question asks how to shorten a schedule, always evaluate crashing and fast-tracking on the critical path first.",
      "commonTrap": "Assuming the critical path is always the one with the most expensive tasks or that it can never change during execution.",
      "quickCheck": {
        "question": "What is the total float of any activity on the critical path in a standard schedule?",
        "answer": "Zero or negative."
      }
    },
    {
      "id": "pmp-03",
      "domain": "Process",
      "title": "Earned Value Management",
      "definition": "An industry standard method that combines scope, schedule, and resource measurements to assess project performance and progress.",
      "characteristics": [
        "Compares Planned Value, Earned Value, and Actual Cost",
        "Calculates Schedule Variance and Cost Variance to measure deviations",
        "Computes SPI and CPI to forecast future project performance"
      ],
      "examTip": "Values greater than 1.0 for CPI and SPI are favorable; values less than 1.0 indicate poor performance.",
      "commonTrap": "Confusing Schedule Variance (EV - PV) with Cost Variance (EV - AC). Remember that variance is always Earned minus Actual/Planned.",
      "quickCheck": {
        "question": "If EV is 500 and AC is 600, what is the Cost Performance Index (CPI)?",
        "answer": "0.83"
      }
    },
    {
      "id": "pmp-04",
      "domain": "Process",
      "title": "Risk Response Strategies",
      "definition": "Actions taken by the project team to address individual and overall project risks by enhancing opportunities and reducing threats.",
      "characteristics": [
        "Threat strategies include: Escalate, Avoid, Transfer, Mitigate, and Accept",
        "Opportunity strategies include: Escalate, Exploit, Share, Enhance, and Accept",
        "Contingent response strategies are designed for specific trigger conditions"
      ],
      "examTip": "Transfer shifts the financial impact of a risk to a third party (like insurance or warranties), but does not eliminate the risk.",
      "commonTrap": "Confusing Mitigation (reducing probability or impact) with Avoidance (eliminating the threat entirely by changing the plan).",
      "quickCheck": {
        "question": "Which risk response strategy involves purchasing insurance?",
        "answer": "Transfer"
      }
    },
    {
      "id": "pmp-05",
      "domain": "Process",
      "title": "Agile Release Planning",
      "definition": "A high-level timeline for releasing software or deliverables, typically spanning three to six months, driven by product backlog prioritization.",
      "characteristics": [
        "Based on product roadmap and team velocity",
        "Defines feature sets for upcoming iterations or releases",
        "Adjusts scope and timeline iteratively based on feedback"
      ],
      "examTip": "In agile, when scope increases, the timeline or budget is generally fixed, so features must be re-prioritized in the backlog.",
      "commonTrap": "Treating agile release planning as an unchangeable baseline like a traditional predictive project management schedule.",
      "quickCheck": {
        "question": "What primary metric is used to forecast delivery capacity in agile release planning?",
        "answer": "Velocity"
      }
    },
    {
      "id": "pmp-06",
      "domain": "Process",
      "title": "Quality Management vs Control",
      "definition": "The distinction between processes that ensure quality standards are met throughout the project lifecycle and those that verify specific deliverables meet requirements.",
      "characteristics": [
        "Manage Quality (QA) focuses on process improvement and quality audits",
        "Control Quality (QC) inspects specific deliverables for defects before client acceptance",
        "Design for X and root cause analysis are common quality management tools"
      ],
      "examTip": "Quality assurance is process-oriented (prevent defects), while quality control is product-oriented (find defects).",
      "commonTrap": "Selecting a quality control inspection when the scenario asks how to improve overall organizational project processes.",
      "quickCheck": {
        "question": "Which process uses quality audits to ensure the team is following organizational guidelines?",
        "answer": "Manage Quality"
      }
    },
    {
      "id": "pmp-07",
      "domain": "Process",
      "title": "Procurement Contract Types",
      "definition": "Legal agreements defining the relationship between a buyer and seller, allocating financial risk and incentives.",
      "characteristics": [
        "Fixed-Price contracts place maximum financial risk on the seller",
        "Cost-Reimbursable contracts place maximum financial risk on the buyer",
        "Time and Materials contracts are a hybrid useful for indeterminate scope"
      ],
      "examTip": "Choose Fixed-Price when scope is well-defined; choose Cost-Reimbursable or Agile contracts when scope is highly uncertain.",
      "commonTrap": "Assuming the buyer has no responsibility to monitor costs under a Cost-Plus-Fixed-Fee contract.",
      "quickCheck": {
        "question": "Which contract type carries the highest financial risk for the seller?",
        "answer": "Fixed-Price"
      }
    },
    {
      "id": "pmp-08",
      "domain": "Business Environment",
      "title": "Benefits Realization Management",
      "definition": "A practice that ensures project outcomes and deliverables translate into tangible business value and strategic goals.",
      "characteristics": [
        "Outlines how and when project benefits will be delivered",
        "Maintained in a benefits management plan",
        "Evaluates long-term success well after project closure"
      ],
      "examTip": "Deliverables prove project completion, but benefits prove project value and business success.",
      "commonTrap": "Stopping project measurement immediately upon handing over the final deliverable without tracking operational value.",
      "quickCheck": {
        "question": "Who is primarily accountable for realizing the benefits outlined in the business case?",
        "answer": "The Project Sponsor"
      }
    },
    {
      "id": "pmp-09",
      "domain": "Business Environment",
      "title": "Organizational Governance",
      "definition": "The framework, functions, and processes that guide project management activities to align with organizational strategic objectives.",
      "characteristics": [
        "Sets decision-making hierarchies and escalation paths",
        "Ensures compliance with legal, ethical, and regulatory standards",
        "Provides alignment between portfolio management and business strategy"
      ],
      "examTip": "When faced with an ethical dilemma or organizational policy violation, always follow organizational governance and compliance frameworks.",
      "commonTrap": "Assuming the project manager has autonomous authority to bypass corporate governance for schedule speed.",
      "quickCheck": {
        "question": "What document defines the high-level alignment between the project and organizational strategy?",
        "answer": "The Business Case"
      }
    },
    {
      "id": "pmp-10",
      "domain": "Business Environment",
      "title": "Project Compliance",
      "definition": "Ensuring the project adheres to internal and external regulations, laws, standards, and environmental constraints.",
      "characteristics": [
        "Involves compliance categories like financial, safety, and environmental",
        "Requires proactive identification of regulatory changes",
        "Integrated into quality assurance and project governance"
      ],
      "examTip": "Compliance issues are non-negotiable; if a regulation changes, the project plan must adapt immediately to maintain compliance.",
      "commonTrap": "Treating regulatory compliance requirements as optional constraints that can be traded off for lower costs.",
      "quickCheck": {
        "question": "How should a project manager handle a newly introduced government regulation impacting the project?",
        "answer": "Assess the impact and update the project plan to ensure compliance."
      }
    }
  ]
};
export default guide;
