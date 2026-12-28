# JRILICENSE Sector Assessment Matrix

**Document:** JRI-MTX-001  
**Version:** 1.0 draft  
**Status:** Proposed guidance — sector rules require expert and jurisdictional review.

All tracks inherit the ten mandatory gates in [the Common Assurance Standard](assurance-standard.md). The following matrix adds sector-specific evidence. It is not a substitute for detailed sector regulations, laboratory methods or the manufacturer's legal duties.

## 1. Cloud and hosting providers

Assess:
- customer/tenant isolation and administrative access;
- identity management, MFA and privileged-account review;
- encryption, key control, backup and restoration;
- network architecture, vulnerability response and penetration testing;
- DDoS mitigation, abuse handling and service continuity;
- data location, transfer, deletion, subprocessors and lawful requests;
- customer terms, acceptable-use policy, support, exit and data export;
- provider dependency, incident notification and resilience.

**Minimum evidence:** architecture and data-flow diagrams, independent security testing, access review, recovery exercise, privacy notice, subprocessor list, incident plan and terms of service.

## 2. Software, apps and digital platforms

Assess:
- secure development and release practices;
- identity, authorization, sessions, APIs and user-generated content;
- common software vulnerabilities and dependency risk;
- data minimization, consent, retention and user rights;
- content safety, abuse reporting, account recovery and appeals;
- transparent pricing, cancellation, moderation and service terms;
- accessibility and performance under realistic connectivity constraints;
- update support, vulnerability disclosure and incident management.

**Minimum evidence:** threat model, code/security review, penetration-test report, software bill of materials where applicable, data-flow map, privacy impact assessment, accessibility test and user policy set.

## 3. Mobile phones, IoT and consumer electronics

Assess:
- national telecom/radio type approval and spectrum obligations;
- electrical, thermal, battery, charging and mechanical safety;
- secure boot, firmware signing, update support and end-of-life notices;
- account, pairing and wireless security;
- privacy of cameras, microphones, location and biometric sensors;
- safe instructions, warnings, repair, warranty and product recalls;
- accessible controls, local-language instructions and child-safe defaults;
- repairability, battery recovery and e-waste handling.

**Minimum evidence:** required type approvals, competent laboratory results, battery/electrical safety assessment, firmware/security policy, privacy assessment, repair/warranty policy and recall procedure.

## 4. Artificial intelligence and automated decision systems

Assess:
- intended purpose, accountable owner, system boundary and limitations;
- data provenance, lawful use, licensing, quality and representativeness;
- performance and error distribution across relevant languages and user groups;
- bias and discrimination risk, including high-impact decisions;
- robustness, misuse and adversarial evaluation appropriate to system risk;
- prompt injection, tool access, data leakage and model supply-chain risks;
- user disclosure, human oversight, contestability and appeal;
- continuous monitoring, rollback and incident escalation.

**Minimum evidence:** system/model documentation, dataset inventory, AI impact assessment, evaluation results, misuse/red-team report, human-oversight procedure and monitoring plan.

## 5. Robotics and industrial automation

Assess:
- hazard identification across installation, operation and maintenance;
- independent machinery and functional-safety review by competent specialists;
- guarding, access control, emergency response and safe operating procedures;
- system validation across mechanical, electronic, software and network interfaces;
- cybersecurity of control, maintenance and update paths;
- human-machine interaction, operator training and competency;
- camera/sensor privacy and workplace impacts;
- maintenance, traceability, change control and recall.

**Minimum evidence:** hazard log, formal risk assessment, independent safety validation, cybersecurity report, operator documentation and maintenance/incident records.

This matrix deliberately does not publish build instructions, movement-control recipes or other operational details for dangerous machinery.

## 6. Weapons and dual-use products — restricted governance review

This track is only for legal, human-rights, end-use and safety governance. It does not provide instructions for weapon construction, modification, targeting, performance enhancement or operational use.

Eligibility must be established before assessment:
- identify product classification and every proposed activity and jurisdiction;
- verify manufacturer, dealer, possession, transfer, import and export approvals with competent authorities;
- check sanctions, export-control and trade restrictions;
- perform end-user, end-use and diversion due diligence;
- assess human-rights, humanitarian and civilian-protection risks;
- demonstrate accountable ownership, custody, traceability, storage and incident governance;
- use qualified independent specialists to review applicable safety obligations;
- prevent misleading claims that the JRILICENSE mark is a government weapons permit or approval.

Unlawful or prohibited products and uses are ineligible. Unacceptable human-rights or humanitarian risk is a refusal ground. No JRILICENSE code can authorize manufacture, possession, sale, import, export, transfer or use.

**Minimum evidence:** verified government authorizations, independent legal review for relevant markets, end-user/end-use due diligence, human-rights and humanitarian-risk assessment, traceability/custody governance and specialist safety reports.

## 7. Transport, drones and autonomous mobility

Assess:
- applicable transport, aviation, road, radio and operating approvals;
- risks to passengers, pedestrians, workers, property and emergency response;
- competent independent safety case and operating-envelope validation;
- remote supervision, communications failure and incident response;
- cybersecurity of vehicle, fleet, control, telemetry and update systems;
- privacy and retention of location or sensor data;
- accessibility, insurance, liability and public-space impacts;
- maintenance, event records, recall and service withdrawal.

**Minimum evidence:** verified operating approvals, independent safety assessment, cybersecurity report, insurance evidence, maintenance plan, operator procedures and incident/recall plan.

## 8. Health and medical technology

Assess:
- classification and required medical-device or health-service approval;
- clinical evidence, intended-use claims and usability;
- patient safety, professional oversight and human escalation;
- protection of health information and secure access;
- software, device and connected-service cybersecurity;
- accessibility, language, bias and deployment-context validation;
- adverse event, complaint, recall and post-market monitoring.

**Minimum evidence:** applicable regulator registration, clinical/usability evidence, quality-system records, privacy/security assessments, instructions and post-market surveillance plan.

## 9. Energy and critical infrastructure

Assess:
- legal sector approvals and critical-asset identification;
- safety and environmental impact;
- cyber/physical security, supplier access and remote maintenance governance;
- service continuity, restoration and incident coordination;
- dependency mapping, change control and end-of-life support;
- workforce safety, emergency response and community impacts;
- regulator reporting and customer communication obligations.

**Minimum evidence:** operating approvals, safety case, resilience exercise, independent cybersecurity assessment, asset/supplier inventory, emergency plan and operator competency records.

## 10. Cross-track rule

A product can belong to multiple tracks. Examples include:
- an AI-enabled phone: mobile device + AI + software;
- a hosted health platform: hosting + software + health + privacy;
- a connected industrial robot: robotics + software + hosting/IoT + critical infrastructure where applicable;
- an autonomous drone: transport + robotics + AI + radio/telecom.

The assessor must record every applicable track, apply the strictest risk tier, and require all relevant mandatory evidence. A product must not choose a lower-risk category to avoid a requirement.

## 11. Testing quality and independence

Testing should be performed by qualified people using methods appropriate to the product and jurisdiction. For high-risk systems, testing should use independent laboratories or specialists with demonstrable competence and impartiality. Reports should identify:
- the product and exact version tested;
- the test scope, method, tools and environmental assumptions;
- sample selection and limitations;
- results, failures, severity and reproducibility;
- remediation and retest outcomes;
- reviewer name, competence and independence declaration.

No self-assessment checkbox, marketing statement or unsigned screenshot is a substitute for an appropriate test report.
