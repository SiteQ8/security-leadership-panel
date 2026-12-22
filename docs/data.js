// The figures on the panel. They are samples for a fictional company: replace them with your own and reload the page.
//   functions   now and target in percent, tier and goal from 1 (partial) to 4 (adaptive)
//   controls    the 18 CIS Controls, done in percent
//   metrics     group is Board or Operations, better says whether less or more is good
//   vendors     risk from 0 to 10, last review as year and month
window.PANEL = {
  "organization": "Example Holding",
  "period": "Q4 2026",
  "risk": 6.8,
  "functions": [
    { "id": "GV", "name": "Govern", "about": "Policy, roles, oversight and suppliers", "now": 84, "target": 90, "tier": 3, "goal": 4, "due": "Q2 2027" },
    { "id": "ID", "name": "Identify", "about": "Assets, risks and improvement", "now": 76, "target": 85, "tier": 3, "goal": 3, "due": "" },
    { "id": "PR", "name": "Protect", "about": "Identity, data, platforms and awareness", "now": 72, "target": 85, "tier": 2, "goal": 3, "due": "Q3 2027" },
    { "id": "DE", "name": "Detect", "about": "Monitoring and analysis", "now": 69, "target": 80, "tier": 2, "goal": 3, "due": "Q2 2027" },
    { "id": "RS", "name": "Respond", "about": "Managing and containing incidents", "now": 78, "target": 80, "tier": 3, "goal": 3, "due": "" },
    { "id": "RC", "name": "Recover", "about": "Restoring services and telling people", "now": 75, "target": 80, "tier": 2, "goal": 3, "due": "Q3 2027" }
  ],
  "controls": [
    { "id": 1, "name": "Inventory of devices", "function": "Identify", "done": 88 },
    { "id": 2, "name": "Inventory of software", "function": "Identify", "done": 74 },
    { "id": 3, "name": "Data protection", "function": "Protect", "done": 71 },
    { "id": 4, "name": "Secure configuration", "function": "Protect", "done": 82 },
    { "id": 5, "name": "Account management", "function": "Protect", "done": 79 },
    { "id": 6, "name": "Access control", "function": "Protect", "done": 74 },
    { "id": 7, "name": "Vulnerability management", "function": "Protect", "done": 68 },
    { "id": 8, "name": "Audit logs", "function": "Detect", "done": 72 },
    { "id": 9, "name": "Email and browser protection", "function": "Protect", "done": 81 },
    { "id": 10, "name": "Malware defenses", "function": "Protect", "done": 90 },
    { "id": 11, "name": "Data recovery", "function": "Recover", "done": 75 },
    { "id": 12, "name": "Network infrastructure", "function": "Protect", "done": 70 },
    { "id": 13, "name": "Network monitoring", "function": "Detect", "done": 66 },
    { "id": 14, "name": "Awareness and training", "function": "Protect", "done": 85 },
    { "id": 15, "name": "Service providers", "function": "Govern", "done": 58 },
    { "id": 16, "name": "Application security", "function": "Protect", "done": 61 },
    { "id": 17, "name": "Incident response", "function": "Respond", "done": 78 },
    { "id": 18, "name": "Penetration testing", "function": "Identify", "done": 64 }
  ],
  "metrics": [
    { "name": "Estimated exposure", "group": "Board", "now": 4.2, "target": 3.5, "unit": "million USD", "better": "less" },
    { "name": "Critical vulnerabilities open", "group": "Board", "now": 12, "target": 5, "unit": "", "better": "less" },
    { "name": "Critical fixes inside the deadline", "group": "Board", "now": 87, "target": 85, "unit": "%", "better": "more" },
    { "name": "Readiness for the regulator", "group": "Board", "now": 89, "target": 90, "unit": "%", "better": "more" },
    { "name": "Phishing clicks", "group": "Board", "now": 3.2, "target": 5, "unit": "%", "better": "less" },
    { "name": "Time to detect", "group": "Operations", "now": 2.4, "target": 4, "unit": "hours", "better": "less" },
    { "name": "Time to respond", "group": "Operations", "now": 1.8, "target": 3, "unit": "hours", "better": "less" },
    { "name": "Patched devices", "group": "Operations", "now": 78, "target": 95, "unit": "%", "better": "more" },
    { "name": "Alerts that were accurate", "group": "Operations", "now": 91, "target": 85, "unit": "%", "better": "more" },
    { "name": "False alerts", "group": "Operations", "now": 8.2, "target": 5, "unit": "%", "better": "less" }
  ],
  "decisions": [
    { "title": "Twelve critical vulnerabilities on systems the business depends on", "ask": "Approve downtime for patching in January" },
    { "title": "Two vendors with a risk score above 6.5", "ask": "Agree to pause new work with Software vendor B" },
    { "title": "Review of privileged access 30 days late", "ask": "Name an owner in each department" }
  ],
  "incidents": [
    { "id": "INC-2026-0042", "type": "Phishing", "severity": "Medium", "found": "2026-12-14", "state": "Under investigation", "owner": "SOC", "note": "" },
    { "id": "INC-2026-0041", "type": "Unauthorized access", "severity": "High", "found": "2026-12-10", "state": "Contained", "owner": "Response team", "note": "" },
    { "id": "INC-2026-0040", "type": "Data leak", "severity": "Critical", "found": "2026-12-03", "state": "Closed", "owner": "CISO", "note": "" }
  ],
  "vendors": [
    { "name": "Cloud provider A", "kind": "Cloud infrastructure", "risk": 7.2, "state": "Review due", "last": "2025-10", "note": "" },
    { "name": "Software vendor B", "kind": "Software", "risk": 6.9, "state": "Critical gap", "last": "2025-07", "note": "" },
    { "name": "Payroll processor", "kind": "Data processing", "risk": 5.1, "state": "Meets the terms", "last": "2026-10", "note": "" },
    { "name": "Managed SOC partner", "kind": "Managed services", "risk": 3.8, "state": "Meets the terms", "last": "2026-11", "note": "" }
  ],
  "initiatives": [
    { "name": "Zero trust, second phase", "maps": "Protect", "due": "Q1 2027", "done": 60, "note": "" },
    { "name": "Automated response in the SOC", "maps": "Detect, Respond", "due": "Q1 2027", "done": 25, "note": "Two weeks late, contract under negotiation" },
    { "name": "Identity platform renewal", "maps": "Protect", "due": "Q1 2027", "done": 40, "note": "" },
    { "name": "Independent CSF assessment", "maps": "Govern", "due": "Q2 2027", "done": 10, "note": "Choosing the assessor" },
    { "name": "Data classification and leak prevention", "maps": "Protect", "due": "Q2 2027", "done": 0, "note": "" },
    { "name": "Recovery exercises", "maps": "Recover", "due": "Q2 2027", "done": 0, "note": "One exercise each quarter" }
  ]
};
