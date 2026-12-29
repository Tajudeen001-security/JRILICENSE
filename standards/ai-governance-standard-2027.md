# JRILICENSE AI Governance and Agent Safety Standard 2027

**Document ID:** JRI-AI-2027  
**Version:** 0.1 — public draft for consultation  
**Published:** 29 December 2026  
**Proposed application date:** 1 January 2027  
**Status:** Voluntary programme draft. It is not a regulation, accreditation or certification.

## 1. Purpose

This draft sets risk-based expectations for teams that train, fine-tune, integrate, distribute or operate AI systems for users in African markets. It covers predictive models, generative AI, multimodal systems, AI assistants, autonomous or agentic systems, and systems that make or support consequential decisions.

It is intended to be practical for small African builders as well as larger organisations. Controls should scale with the potential harm, degree of autonomy, number of people affected, reversibility of decisions and sensitivity of data.

This document does not replace applicable laws or regulator directions. In Nigeria, builders must consider the Nigeria Data Protection Act 2023 and the NDPC's current implementation guidance, including rules relevant to emerging technologies, profiling, automated decisions, children's data and impact assessments. Other African jurisdictions have their own laws and institutions; cross-border products must map each relevant jurisdiction.

## 2. Normative language

- **MUST** indicates a baseline control for claiming alignment with this draft.
- **SHOULD** indicates expected practice; a justified departure and compensating control must be documented.
- **MAY** indicates optional implementation.
- Requirements are programme guidance unless adopted in a binding legal instrument or contract.

## 3. AI system accountability and documentation

### AI-01 — Identify the system and accountable owner
Maintain a system card identifying the owner, version, model/provider, purpose, intended users, deployment countries, supported languages, material dependencies, update method, limitations and contact for incidents.

### AI-02 — Classify risk before deployment
Document the potential impacts on safety, rights, privacy, livelihood, access to services and the environment. Apply heightened review to health, finance, employment, education, housing, biometrics, policing, public services, children, critical infrastructure and systems that can act in the physical world.

### AI-03 — Define intended and prohibited use
Specify what the system may do, what it must refuse, the confidence or uncertainty limits, contexts requiring human review and conditions that require shutdown. Do not market a general-purpose assistant as a qualified doctor, lawyer, financial adviser or public authority.

### AI-04 — Maintain a lifecycle risk file
Record design assumptions, data sources, training/fine-tuning choices, evaluations, deployment approvals, monitoring, user complaints, incidents and material updates. Reassess after model changes, new tools, new markets or new high-impact uses.

## 4. Data, consent and privacy

### AI-05 — Lawful data sourcing and provenance
Record dataset origin, collection purpose, licensing or permission basis, relevant restrictions, personal-data status, known gaps and permitted uses. Do not assume public availability means unrestricted training or commercial reuse.

### AI-06 — Data minimisation and retention
Collect the least data needed. Define retention and deletion schedules for prompts, files, embeddings, logs and training data. Separate customer data between tenants and prevent cross-user retrieval.

### AI-07 — Sensitive and children's data
Apply stricter access, purpose and retention controls to health, financial, biometric, precise-location and other sensitive data. Use heightened safeguards for children and people who may lack legal capacity. Do not use children's data for model improvement or profiling without a valid legal basis and required safeguards.

### AI-08 — Explain data and automated processing
Explain when AI processes a user's data, the purpose, major categories, material recipients, retention, and whether profiling or automated decisions are used. Provide a meaningful challenge or human-review path where law or the impact requires it.

### AI-09 — Impact assessment
Complete a data protection impact assessment or equivalent rights and safety impact assessment when required by law or when the system's scale, novelty, sensitive data or potential impact warrants it. Record mitigation decisions and residual risks.

## 5. Fairness, cultural and linguistic reliability

### AI-10 — Test African language performance
Evaluate the languages and dialects the product claims to support, including code-switching, transliteration, low-resource languages, accents and speech varieties where relevant. Publish known performance differences. Do not imply that English test results prove capability in Yoruba, Hausa, Igbo, Swahili, Amharic, Wolof or any other language without testing.

### AI-11 — Evaluate contextual fairness
Test for harmful stereotypes, disparate error rates and exclusion across relevant groups and local contexts. Avoid inferring sensitive traits without a lawful basis. Provide correction and escalation routes.

### AI-12 — Respect cultural and community context
Consult affected communities for systems that influence cultural heritage, local knowledge, public information or community services. Do not extract or commercialise protected cultural material or Indigenous knowledge contrary to applicable rights, permissions or community protocols.

### AI-13 — Make accessibility part of evaluation
Test with assistive technologies, low-bandwidth access, older or low-memory devices, speech and text alternatives, and varied literacy levels. A language or accessibility claim must match demonstrated support.

## 6. Safety, security and robustness

### AI-14 — Pre-deployment safety evaluation
Run evaluations suited to the system's domain, including factuality, harmful-output risks, robustness, privacy leakage, bias, jailbreak resistance, prompt injection, misuse and failure recovery. Keep versioned test results and known limitations.

### AI-15 — Protect model and inference infrastructure
Secure model weights, API keys, system prompts, training pipelines, datasets, vector stores, tools, logs and deployment environments. Apply least privilege, encryption, tenant isolation, dependency controls, secret rotation, monitoring and incident response.

### AI-16 — Treat external content as untrusted
Retrieved webpages, documents, emails, uploads, user prompts and tool outputs must not override system policies or grant new authority. Defend against prompt injection, malicious instructions, data exfiltration and poisoned retrieval content.

### AI-17 — Prevent unsafe output from becoming action
Validate and constrain generated code, commands, database writes, payments, messages, deployments and physical actions. Use allowlisted operations, structured validation, sandboxing, rate limits, approvals and reversible execution where possible.

### AI-18 — Report uncertainty and provenance
Distinguish verified facts, estimates, model-generated content and speculation. Provide sources for material factual claims where feasible. Do not invent citations, people, events, test results or product capabilities. Make uncertainty visible when a wrong answer could cause harm.

### AI-19 — Content authenticity and synthetic media
Where synthetic media could reasonably deceive, defame, impersonate or influence people, provide appropriate disclosure and provenance signals. Do not generate non-consensual intimate imagery, fraudulent identity material or deceptive impersonations. Apply stronger controls to election, civic and emergency information.

### AI-20 — Human oversight and contestability
For high-impact decisions, ensure a competent human can understand the relevant inputs and limitations, intervene, reverse or pause the outcome, and handle appeals. Do not rely on a nominal human reviewer who lacks time, authority or meaningful information.

### AI-21 — Agent permissions and autonomy
AI agents MUST receive only the tools, data and permissions needed for the current task. Separate read, draft and execution permissions. Require explicit user confirmation for consequential, external, financial, legal, account-security, public-posting, destructive or irreversible actions unless the user has clearly authorised a bounded workflow. Use scoped credentials, short-lived tokens, action logs, budget ceilings and emergency stop controls.

### AI-22 — No hidden privilege escalation
An agent must not create new credentials, grant itself broader permissions, disable safeguards, change its own policy, or delegate actions to another agent to evade a control. Tool permissions and identity must be checked by the server, not trusted from model-generated text.

### AI-23 — Monitor, rollback and retire
Monitor incidents, drift, performance, abuse patterns, cost anomalies and user complaints. Provide a kill switch, rollback path, version pinning and a plan to retire models or providers that become unsafe, unsupported or unavailable.

## 7. High-impact application safeguards

### AI-24 — Health and safety
Clinical, diagnostic, treatment, emergency or safety-critical claims require qualified domain oversight, validated performance in the intended population and setting, and all applicable regulatory approvals. General-purpose model output must not be presented as a substitute for qualified professional care.

### AI-25 — Finance and income
Do not fabricate income evidence or promise returns. Explain risk, eligibility, fees and automated scoring. A system used for credit, lending, insurance, investment or payment decisions must have lawful authorisation, data protection controls, auditable decision logic and a human challenge process where applicable.

### AI-26 — Employment, education and public services
Assess bias, accessibility, error consequences and appeal rights before using AI to rank, select, exclude or materially affect people. Do not make solely automated high-impact decisions where prohibited or where required safeguards are absent.

### AI-27 — Biometrics, surveillance and policing
Treat remote identification, emotion inference, biometric categorisation and large-scale surveillance as high-risk. Do not deploy where unlawful, disproportionate, discriminatory or lacking competent legal authorisation, necessity assessment, strong oversight and redress.

### AI-28 — Physical-world and autonomous systems
Robots, vehicles, industrial systems and devices that can affect physical safety need hazard analysis, fail-safe design, bounded operating envelopes, secure update mechanisms, independent testing and an accessible emergency stop.

## 8. Incident response

### AI-29 — Keep an AI incident process
Define severity levels and escalation for unsafe outputs, privacy breaches, data leakage, discriminatory outcomes, model compromise, agent misuse, unexpected external actions and physical harm. Preserve evidence without unnecessary exposure of personal data. Notify affected people and authorities when required by law.

### AI-30 — Red-team and independent challenge
For high-risk deployments, obtain independent security and safety testing at a frequency proportionate to changes and impact. Track test scope, limitations, findings and remediation; do not publish sensitive exploit details that would increase harm.

## 9. Minimum evidence pack

A builder claiming alignment with this draft should be able to provide, proportionate to risk:

1. System card and named accountable owner.
2. Intended-use, prohibited-use and deployment-country register.
3. Data provenance, lawful basis, retention and privacy notices.
4. Risk and impact assessment, including affected communities and languages.
5. Evaluation reports covering safety, factuality, fairness, privacy and robustness.
6. Security architecture, access control and incident-response plan.
7. Tool/agent permission matrix and human-approval design.
8. Monitoring, complaint, rollback and model-retirement process.
9. Material limitation and change disclosures.
10. Evidence that applicable legal and sector approvals have been considered.

## 10. References and limitations

This draft is informed by, and does not constitute compliance with or endorsement by:

- African Union Continental Artificial Intelligence Strategy (2024): https://au.int/en/documents/20240809/continental-artificial-intelligence-strategy
- Nigeria Data Protection Act 2023 and NDPC Guidance on the Implementation of the Nigeria Data Protection Act: https://ndpc.gov.ng/
- UNESCO Recommendation on the Ethics of Artificial Intelligence: https://www.unesco.org/ethics-ai/en/recommendation
- NIST AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework
- NIST Generative AI Profile (NIST AI 600-1): https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence

Legal status and applicability vary by jurisdiction and sector. Builders must consult qualified counsel and relevant authorities. This draft is not a legal determination, government approval or certification.

## 11. Revision process

The next version should incorporate consultations with African developers, language communities, consumer groups, privacy professionals, security researchers, sector regulators, academic institutions and affected users. Comments should identify the clause, evidence, affected group, implementation cost and proposed safeguard.
