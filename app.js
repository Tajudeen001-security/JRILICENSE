const sectorData = [
  {
    id: "hosting", code: "01", name: "Cloud & hosting", risk: "HIGH DEPENDING ON DATA",
    intro: "Hosting providers are responsible for protecting customer workloads, tenant boundaries, stored information and the availability of essential services. Review covers the provider and the hosted service where the applicant controls both.",
    requirements: [
      "Prove tenant isolation and enforce least-privilege access across accounts, networks, storage and administrative tools.",
      "Require strong administrator authentication, MFA, secure key management and auditable privileged-access workflows.",
      "Encrypt sensitive information in transit and at rest; document key ownership, rotation, recovery and access.",
      "Demonstrate backup integrity, tested restoration, disaster recovery and published service continuity commitments.",
      "Provide vulnerability management, independent penetration testing, secure configuration and patching timelines.",
      "Operate abuse reporting, DDoS resilience, malware response, incident notification and customer support procedures.",
      "Disclose data locations, subprocessors, cross-border transfers, retention, deletion and lawful access procedures.",
      "Publish clear service limits, availability history, pricing, suspension rules and a workable customer exit/export process."
    ],
    evidence: "Architecture and data-flow diagrams, independent security reports, incident plan, recovery test results, subprocessor list, privacy notice and service terms."
  },
  {
    id: "software", code: "02", name: "Software & platforms", risk: "RISK-BASED",
    intro: "Apps, websites, operating systems, APIs and digital platforms must be secure, usable, transparent and accountable to the people who depend on them.",
    requirements: [
      "Use a secure software development lifecycle with peer review, dependency inventory, signed releases and change control.",
      "Test authentication, authorization, session handling, input validation, API access and protection against common attack classes.",
      "Complete independent security testing appropriate to the product risk; close critical and high-severity issues before release.",
      "Publish accurate privacy notices, terms, moderation rules, fees, subscription cancellation and complaint processes.",
      "Collect only necessary data and provide appropriate access, correction, deletion, portability and consent controls.",
      "Provide accessible user journeys, readable error messages, keyboard support and assistive-technology compatibility.",
      "Protect accounts from takeover, impersonation, fraud, spam, harassment and malicious content distribution.",
      "Maintain update support, vulnerability disclosure, incident response, logs and rollback procedures."
    ],
    evidence: "Threat model, software bill of materials, test report, release records, accessibility review, privacy impact assessment and user-facing policies."
  },
  {
    id: "devices", code: "03", name: "Mobile & connected devices", risk: "HIGH / TYPE APPROVAL",
    intro: "Phones, tablets, wearables, routers and connected consumer electronics must be safe to use, secure throughout support life and honest about their capabilities.",
    requirements: [
      "Obtain all applicable national radio, telecom, electrical and product type approvals before market placement.",
      "Use competent laboratories to assess electrical, thermal, battery, charging, radio and mechanical safety against applicable standards.",
      "Demonstrate privacy-respecting defaults, clear permission prompts and controls over microphones, cameras, location and sensors.",
      "Provide secure boot and update processes, supported security-patch periods and a clear end-of-support policy.",
      "Test pairing, wireless interfaces, account recovery, firmware integrity and protection against unauthorized access.",
      "Publish clear repair, warranty, battery handling, safe charging, recall and end-of-life instructions.",
      "Assess accessibility, language support, affordability impacts and child-appropriate defaults where relevant.",
      "Provide responsible take-back, repair and e-waste arrangements consistent with local environmental rules."
    ],
    evidence: "Type-approval records, accredited laboratory reports, battery and electrical safety documents, update policy, privacy assessment and warranty/recall process."
  },
  {
    id: "ai", code: "04", name: "AI & automated systems", risk: "HIGH / IMPACT-BASED",
    intro: "AI systems must have accountable owners, documented limits, suitable data governance and controls proportionate to the impact of their decisions.",
    requirements: [
      "Document intended purpose, prohibited uses, affected people, known limitations and a named accountable operator.",
      "Record dataset provenance, permissions, quality, representativeness, retention and controls for sensitive or personal data.",
      "Evaluate accuracy, robustness, bias, accessibility and performance across relevant African languages and deployment contexts.",
      "Test misuse, prompt injection, data leakage, insecure tool access and harmful outputs within an approved safety evaluation plan.",
      "Provide meaningful user disclosure when people interact with AI or rely on AI-generated content or decisions.",
      "Keep human oversight and an effective appeal route for consequential decisions affecting rights, safety or access to essential services.",
      "Monitor model drift, emerging harms, incidents, third-party dependencies and post-release performance.",
      "Use access controls, audit logs, model/version records and a documented process to stop, roll back or restrict unsafe systems."
    ],
    evidence: "AI impact assessment, model card, data inventory, evaluation results, red-team report, human-oversight plan and monitoring/incident logs."
  },
  {
    id: "robotics", code: "05", name: "Robotics & industrial systems", risk: "VERY HIGH / PHYSICAL RISK",
    intro: "Robots and automated machinery can affect people physically. Assessment must be based on a documented hazard analysis and specialist engineering review for the actual operating environment.",
    requirements: [
      "Identify people exposed during installation, operation, cleaning, maintenance, foreseeable misuse and emergency response.",
      "Use a documented risk assessment and independent review by competent machinery and functional-safety professionals.",
      "Demonstrate appropriate guarding, access control, emergency stopping, safe states and protection against unexpected movement.",
      "Validate the whole system, including sensors, software, actuators, remote control, networks and human-machine interfaces.",
      "Define operating limits, safe work procedures, supervision, training, inspection and maintenance responsibilities.",
      "Protect networked control systems from unauthorized commands, insecure updates and compromise of safety-related functions.",
      "Assess privacy and surveillance impacts where cameras, microphones, biometrics or tracking are used.",
      "Maintain traceability, incident reporting, change management, recall capability and clear operator documentation."
    ],
    evidence: "Hazard log, machinery risk assessment, independent safety-validation report, cybersecurity assessment, operator training and maintenance documents."
  },
  {
    id: "weapons", code: "06", name: "Weapons & dual-use", risk: "RESTRICTED / SPECIALIST REVIEW",
    intro: "This is a restricted governance track, not a technical design or performance guide. A JRILICENSE assessment cannot authorize manufacture, possession, sale, transfer, import, export or use of any weapon.",
    requirements: [
      "Establish that the product and every proposed activity are lawful in each relevant jurisdiction; verify permits and licensing directly with competent authorities.",
      "Complete sanctions, export-control, import-control, end-user and end-use due diligence before any assessment can proceed.",
      "Conduct an independent human-rights and humanitarian-risk assessment, including diversion, civilian harm and risks of abuse.",
      "Demonstrate accountable ownership, secure custody, inventory controls, traceability, incident escalation and recall or recovery governance.",
      "Require specialist independent review of safe handling, storage, transport, maintenance governance and applicable statutory safety obligations.",
      "Reject unlawful, prohibited, indiscriminate, abusive or otherwise unacceptable uses; assess whether meaningful human control is retained where relevant.",
      "Prohibit certification claims that could imply government authorization, military approval or permission to bypass national law.",
      "Maintain continuous oversight and a clear suspension pathway when permits lapse, end users change, diversion is suspected or adverse impacts arise."
    ],
    evidence: "Verified government authorizations, legal opinions for each market, end-user due diligence, human-rights risk assessment and independent specialist reports. No operational weapon-design instructions are part of this standard."
  },
  {
    id: "transport", code: "07", name: "Transport & autonomous systems", risk: "VERY HIGH / PUBLIC SAFETY",
    intro: "Connected vehicles, drones, fleet platforms and autonomous mobility systems require evidence that people, property and public spaces are protected throughout the operating lifecycle.",
    requirements: [
      "Identify the applicable transport, aviation, road, spectrum and local operating permissions before deployment.",
      "Assess foreseeable hazards for passengers, operators, pedestrians, other road users and emergency responders.",
      "Validate fail-safe behaviour, remote supervision, communications loss handling and incident response through competent independent review.",
      "Secure telemetry, location data, control channels, software updates and fleet-management accounts.",
      "Explain operating limits, handover responsibilities, geofencing or operating restrictions where legally required, and user duties.",
      "Assess accessibility, public-space impacts, data protection, insurance and liability arrangements.",
      "Maintain event records, maintenance schedules, recall capability and a tested process for removing unsafe systems from service."
    ],
    evidence: "Type/operating approvals, independent safety case, cybersecurity report, insurance evidence, maintenance plan and operational safety procedures."
  },
  {
    id: "health", code: "08", name: "Health & medical technology", risk: "VERY HIGH / PATIENT SAFETY",
    intro: "Medical devices, digital health services and clinical AI must protect patients and health workers, and must not make unsupported clinical claims.",
    requirements: [
      "Determine medical-device classification and obtain all applicable national registrations, approvals and professional oversight.",
      "Demonstrate clinical safety, intended-use validation, usability and evidence supporting product claims.",
      "Protect health information with strict access controls, privacy safeguards, retention limits and secure data exchange.",
      "Assess software and connected-device cybersecurity, update support, vulnerabilities and incident handling.",
      "Provide clear contraindications, warnings, instructions, limitations and escalation to qualified health professionals.",
      "Evaluate bias, language access, accessibility and performance in the settings and populations where the product will be used.",
      "Maintain traceability, adverse-event reporting, post-market monitoring, recall and corrective-action procedures."
    ],
    evidence: "Regulatory registration, clinical and usability evidence, quality-system records, privacy/security assessments and post-market surveillance plan."
  },
  {
    id: "energy", code: "09", name: "Energy & critical infrastructure", risk: "VERY HIGH / SYSTEMIC",
    intro: "Energy, water, communications and other essential infrastructure must be resilient, secure and governed with special care for public safety and continuity.",
    requirements: [
      "Map critical assets, dependencies, safety functions, third-party access and consequences of service disruption.",
      "Use independent security assessment, access control, network segmentation and secure remote maintenance governance.",
      "Test continuity, backup, restoration, incident coordination and communications with relevant authorities.",
      "Assess physical safety, environmental impacts, emergency procedures and worker training.",
      "Control software and hardware supply-chain risks, update integrity, vulnerability disclosure and end-of-life support.",
      "Document service dependencies, recovery priorities, operator accountability and customer/community impact.",
      "Meet all sector regulator approvals and reporting obligations in the deployment jurisdiction."
    ],
    evidence: "Regulatory permissions, safety case, resilience exercise, cybersecurity assessment, asset inventory, emergency plan and supplier assurance."
  }
];

const commonTests = [
  {id:"legal",title:"1. Legal identity, market access & permits",desc:"Identify the accountable legal entity, intended markets, product classification, applicable laws, licences, registrations and regulator approvals.",evidence:"Corporate records, market-by-market legal register, verified permits and product classification."},
  {id:"safety",title:"2. Product safety & hazard assessment",desc:"Document foreseeable hazards, severity, likelihood, exposed groups, controls, safe failure, warnings and residual risk.",evidence:"Signed risk assessment, hazard log, competent test reports and corrective-action evidence."},
  {id:"security",title:"3. Cybersecurity & abuse resistance",desc:"Threat-model the system and test access control, authentication, encryption, secure updates, dependencies and likely misuse.",evidence:"Threat model, vulnerability scan, independent penetration test, software bill of materials and remediation record."},
  {id:"privacy",title:"4. Privacy & data governance",desc:"Map personal and sensitive data, lawful basis, purpose, minimisation, retention, access, sharing, transfers and user rights.",evidence:"Data map, privacy impact assessment, notices, processor contracts and deletion/rights workflow."},
  {id:"rights",title:"5. Human-rights & social impact",desc:"Assess effects on dignity, equality, expression, labour, communities, vulnerable people and risks of surveillance or abuse.",evidence:"Human-rights impact assessment, stakeholder consultation, mitigation and grievance plan."},
  {id:"children",title:"6. Children & vulnerable-user safeguards",desc:"Determine whether children or vulnerable people may use, be affected by or be exposed to the product; apply proportionate protections.",evidence:"Age and risk assessment, child-safety controls, accessible reporting and escalation process."},
  {id:"accessibility",title:"7. Accessibility, usability & truthful claims",desc:"Test usability and accessibility in relevant contexts. Verify product claims, limitations, instructions, warnings, pricing and complaint routes.",evidence:"Accessibility/usability report, user documentation, marketing-claim substantiation and support process."},
  {id:"supply",title:"8. Supply chain, environment & lifecycle",desc:"Review suppliers, components, provenance, labour/environment risks, repairability, e-waste, support period and end-of-life handling.",evidence:"Supplier register, due diligence, lifecycle assessment, repair/recall and disposal plans."},
  {id:"resilience",title:"9. Reliability, continuity & incident response",desc:"Test expected operation, failure modes, recovery, backup, incident notification, safety escalation and rollback/recall arrangements.",evidence:"Test results, recovery exercise, incident playbook, business continuity and recall plan."},
  {id:"claims",title:"10. Independent review & post-market monitoring",desc:"Ensure evidence is independently checked, critical issues are closed and ongoing monitoring, audit, change control and renewal are funded.",evidence:"Independent assessor report, findings closure, accountable owners, monitoring metrics and renewal calendar."}
];

const tabs = document.getElementById("sector-tabs");
const detail = document.getElementById("sector-detail");
const checklist = document.getElementById("common-checklist");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

function renderSector(sectorId) {
  const sector = sectorData.find(item => item.id === sectorId) || sectorData[0];
  tabs.innerHTML = sectorData.map(item => `
    <button class="sector-tab" type="button" role="tab" id="tab-${item.id}" aria-controls="sector-detail" aria-selected="${item.id === sector.id}" tabindex="${item.id === sector.id ? "0" : "-1"}" data-sector="${item.id}">
      <span>${item.code} /</span> ${item.name} <span>↗</span>
    </button>`).join("");
  detail.innerHTML = `
    <div class="sector-detail-top"><span class="eyebrow">TRACK ${sector.code} / SECTOR REQUIREMENTS</span><span class="risk-level">${sector.risk}</span></div>
    <h3>${sector.name}</h3><p>${sector.intro}</p>
    <div class="sector-requirements">${sector.requirements.map(item => `<div class="sector-requirement">${item}</div>`).join("")}</div>
    <div class="sector-docs"><strong>CORE EVIDENCE:</strong> ${sector.evidence}</div>
  `;
}

function readChecked() {
  try { return JSON.parse(localStorage.getItem("jri-checklist-v1") || "[]"); }
  catch { return []; }
}

let checkedItems = readChecked();

function updateProgress() {
  const count = checkedItems.length;
  const countEl = document.getElementById("progress-count");
  const bar = document.getElementById("progress-bar");
  const caption = document.getElementById("progress-caption");
  countEl.textContent = `${count} / ${commonTests.length}`;
  bar.style.width = `${count / commonTests.length * 100}%`;
  caption.textContent = count === commonTests.length
    ? "Preparation checklist complete — independent assessment is still required."
    : count === 0 ? "Start with the first evidence area." : `${commonTests.length - count} evidence areas remaining. Keep supporting documents ready.`;
}

function renderChecklist() {
  checklist.innerHTML = commonTests.map(test => `
    <label class="check-item ${checkedItems.includes(test.id) ? "is-checked" : ""}">
      <input type="checkbox" value="${test.id}" ${checkedItems.includes(test.id) ? "checked" : ""}>
      <span><strong>${test.title}</strong><small>${test.desc}</small><small class="test-evidence">Evidence: ${test.evidence}</small></span>
    </label>
  `).join("");
  updateProgress();
}

tabs.addEventListener("click", event => {
  const button = event.target.closest("[data-sector]");
  if (button) renderSector(button.dataset.sector);
});
tabs.addEventListener("keydown", event => {
  const current = event.target.closest("[data-sector]");
  if (!current || !["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(event.key)) return;
  event.preventDefault();
  const index = sectorData.findIndex(item => item.id === current.dataset.sector);
  const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
  const next = sectorData[(index + (forward ? 1 : -1) + sectorData.length) % sectorData.length];
  renderSector(next.id);
  document.getElementById(`tab-${next.id}`)?.focus();
});
checklist.addEventListener("change", event => {
  const input = event.target;
  if (!input.matches('input[type="checkbox"]')) return;
  if (input.checked && !checkedItems.includes(input.value)) checkedItems.push(input.value);
  if (!input.checked) checkedItems = checkedItems.filter(id => id !== input.value);
  try { localStorage.setItem("jri-checklist-v1", JSON.stringify(checkedItems)); } catch {}
  input.closest(".check-item")?.classList.toggle("is-checked", input.checked);
  updateProgress();
});

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  }
});

function sanitizeFilename(text) {
  return String(text || "application").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "application";
}

document.getElementById("application-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const entity = String(data.get("entity")).trim();
  const country = String(data.get("country")).trim();
  const product = String(data.get("product")).trim();
  const category = String(data.get("category")).trim();
  const markets = String(data.get("markets") || "").trim();
  const description = String(data.get("description") || "").trim();
  const completed = commonTests.filter(item => checkedItems.includes(item.id));
  const notPrepared = commonTests.filter(item => !checkedItems.includes(item.id));
  const brief = [
    "JRILICENSE — APPLICATION PREPARATION BRIEF",
    "STATUS: DRAFT ONLY — NOT SUBMITTED — NOT A LICENCE",
    "Generated locally by the applicant. This document has not been reviewed or approved by JRILICENSE.",
    "",
    "APPLICANT",
    `Legal entity: ${entity}`,
    `Country of registration: ${country}`,
    `Product / service: ${product}`,
    `Technology category: ${category}`,
    `Intended markets: ${markets || "Not supplied"}`,
    "",
    "PRODUCT DESCRIPTION",
    description || "Not supplied",
    "",
    "COMMON-GATE PREPARATION",
    `Marked as prepared: ${completed.length} of ${commonTests.length}`,
    ...completed.map(item => `[PREPARED BY APPLICANT] ${item.title}`),
    ...notPrepared.map(item => `[NOT YET MARKED] ${item.title}`),
    "",
    "IMPORTANT",
    "This preparation brief does not create an application, assessment case, licence or verification record.",
    "Do not represent the product as JRILICENSE-certified. A valid code can only be issued through a formally established and authorized review process after legal checks, evidence assessment and any required independent testing.",
    "Applicants must obtain all legally required approvals from the competent authorities in every relevant jurisdiction."
  ].join("\n");
  const blob = new Blob([brief], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `jrilicense-preparation-${sanitizeFilename(product)}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  document.getElementById("form-message").textContent = "Preparation brief downloaded. It has not been sent to JRILICENSE.";
});

document.getElementById("year").textContent = String(new Date().getFullYear());
renderSector("hosting");
renderChecklist();
