# JRILICENSE — Technology Assurance for Africa

JRILICENSE is being developed as an independent, evidence-led technology assurance framework. Its purpose is to encourage safer, more secure, rights-respecting and accountable technology products and services in African markets and beyond.

## Current project status

**Website release: public framework draft (Version 1.0).**

This repository currently contains a static information website and browser-only preparation tools. It does **not** contain an operational certification body, an application backend, an accredited laboratory network, a reviewer portal, a signed licence issuer or a public verification registry. The site does not issue licences.

Do not describe any product as JRILICENSE-certified until the programme has been formally established, its governance and assessment procedures are approved, all applicable tests have been completed, and an authorized decision-maker has issued a verifiable record.

## What the website contains

- Public principles for human rights, privacy, safety, cybersecurity and accountability.
- Nine technology tracks: cloud and hosting; software and platforms; mobile and connected devices; AI; robotics and industrial systems; weapons and dual-use; transport and autonomous systems; health technology; energy and critical infrastructure.
- Ten common assessment gates for every product.
- Sector-specific evidence expectations.
- A preparation checklist stored locally in the visitor's browser.
- An application brief downloaded locally as a text file. The brief is not submitted to JRILICENSE.
- A clear explanation of the proposed licence lifecycle and verification safeguards.
- Links to African Union, Nigerian and international legal/standards references.

## Repository structure

```text
/
├── index.html
├── styles.css
├── app.js
├── README.md
└── standards/
    ├── assurance-standard.md
    └── sector-assessment-matrix.md
```

## Run locally

No package manager, build step or external JavaScript framework is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. For local development, an ordinary static file server may be used.

The site loads Google Fonts when internet access is available and falls back to system fonts.

## Static deployment

The site is compatible with GitHub Pages, Cloudflare Pages, Vercel static hosting and ordinary HTTPS web hosting.

For GitHub Pages, configure the repository's Pages setting to deploy from the `main` branch and the repository root. A custom domain should only be connected after the domain owner has configured DNS and HTTPS.

## Important legal and programme boundary

JRILICENSE is not a government ministry, statutory regulator, court, notified body, standards-development organization or accredited conformity-assessment body. It cannot grant a statutory permit or replace legal obligations. The framework is a programme proposal and educational reference until a lawful, competent and independent operating structure is established.

The framework is not legal advice. Requirements differ by country, product class and intended use. Each applicant must identify and comply with all applicable requirements in every jurisdiction where the product is manufactured, hosted, sold, imported, exported, operated or used.

### Weapons and dual-use technology

The weapons and dual-use track is limited to legal eligibility, end-use due diligence, human-rights and humanitarian-risk governance, traceability, custody, safe handling governance and independent review. It deliberately does not publish instructions for weapon construction, targeting, modification, lethality or operational use. JRILICENSE cannot authorize the manufacture, possession, transfer, import, export or use of a weapon.

## Before a real licensing programme can open

The following work is required:

1. Establish the legal entity and obtain legal advice on the programme's name, liability, consumer-facing claims, privacy obligations and operating jurisdictions.
2. Publish a controlled scheme manual with assessment scope, criteria, sampling rules, decision rules, appeals, complaints, suspension and withdrawal procedures.
3. Establish an independent governance board, impartial decision panel, assessor competence requirements and conflict-of-interest controls.
4. Select competent, appropriately accredited or legally recognized laboratories and specialist reviewers for each applicable field.
5. Establish secure application handling, evidence retention, privacy, access control, audit trails and incident processes.
6. Build a backend application portal, assessor workflow, signed licence issuer and public verification registry. Licence codes must never be generated or validated solely in client-side JavaScript.
7. Complete pilot assessments, publish an annual transparency report and conduct independent oversight before making broad certification claims.

## Reference instruments

The website links to authoritative sources including the African Charter on Human and Peoples' Rights, the African Charter on the Rights and Welfare of the Child, the AU Data Policy Framework, the AU Convention on Cyber Security and Personal Data Protection, the Nigeria Data Protection Commission, the Federal Competition and Consumer Protection Commission, ISO/IEC 27001, ISO/IEC 42001, OWASP ASVS and WCAG 2.2.

These instruments have different legal status and scope. The inclusion of a reference does not imply that JRILICENSE is accredited to it or that an applicant has achieved conformity with it.

## JagX Connect integration\n\nThe integration architecture, single-use sign-in handoff, data ownership, role boundaries and certificate safeguards are documented in [docs/jagx-connect-integration.md](docs/jagx-connect-integration.md). The in-app JRILICENSE information centre is read-only at this stage; it does not accept applications or issue certificates.\n\n## Contribution

Contributions should improve clarity, accessibility, security, legal accuracy and protection of people. Any change to assessment requirements should include a rationale, the affected technology track, evidence expectations and a version-history entry. Do not add claims of accreditation, statutory authority or live licence issuance unless they have been verified and formally approved.

## Licence

Repository source-code licensing and programme-mark licensing are separate matters. No right to use a JRILICENSE certification mark is granted by viewing, copying or deploying this website. A repository source licence should be selected and added separately by the project owner after legal review.
