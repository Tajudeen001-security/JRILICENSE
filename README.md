# JRILICENSE — Technology Assurance for Africa

JRILICENSE is being developed as an independent, evidence-led technology assurance framework. Its purpose is to encourage safer, more secure, rights-respecting and accountable technology products and services in African markets and beyond.

## Current project status

**Public framework: Version 1.0 draft. Draft workspace backend: deployed inside JagX Connect.**

The public JRILICENSE website remains a static information website with browser-only preparation tools. A separate, private backend foundation now exists in the JagX Connect Supabase project. Signed-in JagX Connect users can create private applicant workspaces, product drafts and assessment drafts using their existing account.

These are preparation records only. They are not formal application submissions and do not start a certification assessment. The platform does not yet accept evidence files or issue JRILICENSE certificates.

There is no operational certification body, accredited laboratory network, production reviewer portal, authorised certificate issuer or public certificate verification registry. The certificate-issuance database control is deliberately locked to **disabled**.

Do not describe any product as JRILICENSE-certified until the programme has been lawfully established, competent independent assessment has been completed, the decision rules and governance are approved, and an authorised decision-maker has issued a verifiable signed record.

## What the public website contains

- Public principles for human rights, privacy, safety, cybersecurity and accountability.
- Nine technology tracks: cloud and hosting; software and platforms; mobile and connected devices; AI; robotics and industrial systems; weapons and dual-use; transport and autonomous systems; health technology; energy and critical infrastructure.
- Ten common assessment gates for every product.
- Sector-specific evidence expectations.
- A preparation checklist stored locally in the visitor's browser.
- An application brief downloaded locally as a text file. The brief is not submitted to JRILICENSE.
- A clear explanation of the proposed assurance lifecycle and verification safeguards.
- A public AI-agent discovery page at `/agents/`, structured status data at `/agents.json`, an `llms.txt` summary and crawler permissions in `/robots.txt`.
- A `/auth/` sign-in page and `/auth/callback/` PKCE callback that use a single-use JagX Connect identity handoff; all sign-up and credential authentication remain on JagX Connect.
- A documented, JWT-protected API at `docs/api-integration.md`; the Edge Function is hosted in the existing JagX Connect Supabase project, not a second JRILICENSE backend.
- The 2027 African Technology Builders Code (JRI-ABC-2027) and AI Governance and Agent Safety Standard (JRI-AI-2027), both version 0.1 consultation drafts.
- Links to African Union, Nigerian and international legal/standards references.

## Search and AI-agent discovery

The website provides public, crawlable information at `/agents/`, structured facts at `/agents.json`, a concise `llms.txt` summary and a root `robots.txt` policy. These resources explain the programme's draft status, the current JagX Connect preparation-workspace integration and the features that are not yet operational. They are intended to improve factual discovery; they do not guarantee indexing or endorsement. See [agent discovery and crawler boundaries](docs/agent-discovery.md).

## JagX Connect integration

JRILICENSE is available from the Discover area in the JagX Connect web and native apps. It uses the existing JagX Connect sign-in; it does not create a separate password system.

The private JRILICENSE data foundation and API are deployed inside the existing JagX Connect Supabase project. The API supports:
- loading the signed-in applicant workspace;
- creating an individual or company applicant workspace;
- creating private product drafts;
- creating private assessment drafts;
- creating and exchanging 60-second, one-use PKCE sign-in handoffs into 15-minute, JRILICENSE-only portal sessions; and
- revoking portal sessions and rate-limiting exchange attempts. The deployed `jrilicense-api` is version 8; exchange attempts are limited using a server-keyed HMAC-SHA-256 network fingerprint without storing raw IP addresses.

See the [JagX Connect integration architecture](docs/jagx-connect-integration.md) and the [backend status guide](https://github.com/Tajudeen001-security/jagx-connect-mobile/blob/main/supabase/JRILICENSE_BACKEND.md) for exact implementation boundaries.

The separate-origin PKCE SSO handoff API, database session exchange and static sign-in/callback UI are now deployed to the existing production website. On 30 December 2026, both auth routes and both JavaScript assets returned HTTP 200, and the auth routes passed cache-control, referrer-policy, noindex and CSP header checks. Interactive email/password, Google, registration, phone-completion and logout flows still require a real browser end-to-end test. Portal sessions are short-lived, JRILICENSE-scoped and revocable; no JagX access or refresh token is placed in a URL. The React Native app's own session is isolated from system-browser storage, so opening the web portal from the native app may require the user to authenticate in that browser.

## Repository structure

```text
/
├── index.html
├── styles.css
├── app.js
├── README.md
├── DESIGN.md
├── AGENTS.md
├── .cursor/rules/jrilicense-design.mdc
├── .github/copilot-instructions.md
├── docs/
│   ├── design-resources.md
│   └── jagx-connect-integration.md
└── standards/
    ├── assurance-standard.md
    └── sector-assessment-matrix.md
```

## Design system and AI coding tools

The visual system, typography, colour tokens, layout rules, interaction standards, accessibility requirements and motion guidance are documented in [DESIGN.md](DESIGN.md). Read [AGENTS.md](AGENTS.md) before coding. Cursor and GitHub Copilot also receive repository-specific instructions automatically.

The approved research sources and their access/licensing boundaries are listed in [docs/design-resources.md](docs/design-resources.md). The source sites are not bundled as runtime dependencies; the public website remains static HTML, CSS and vanilla JavaScript.

## Run locally

No package manager, build step or external JavaScript framework is required for the public information website.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. For local development, an ordinary static file server may be used.

The site loads Google Fonts when internet access is available and falls back to system fonts.

## Static deployment

The public information site is compatible with GitHub Pages, Cloudflare Pages, Vercel static hosting and ordinary HTTPS web hosting.

For GitHub Pages, configure the repository's Pages setting to deploy from the `main` branch and the repository root. A custom domain should only be connected after the domain owner has configured DNS and HTTPS.

## Important legal and programme boundary

JRILICENSE is not a government ministry, statutory regulator, court, notified body, standards-development organization or accredited conformity-assessment body. It cannot grant a statutory permit or replace legal obligations. The framework is a programme proposal and educational reference until a lawful, competent and independent operating structure is established.

The framework is not legal advice. Requirements differ by country, product class and intended use. Each applicant must identify and comply with all applicable requirements in every jurisdiction where the product is manufactured, hosted, sold, imported, exported, operated or used.

### Weapons and dual-use technology

The weapons and dual-use track is limited to legal eligibility, end-use due diligence, human-rights and humanitarian-risk governance, traceability, custody, safe handling governance and independent review. It deliberately does not publish instructions for weapon construction, targeting, modification, lethality or operational use. JRILICENSE cannot authorize the manufacture, possession, transfer, import, export or use of a weapon.

## Before a formal certification programme can open

The following work remains required:

1. Establish the legal entity and obtain legal advice on the programme's name, liability, consumer-facing claims, privacy obligations and operating jurisdictions.
2. Publish and approve a controlled scheme manual with assessment scope, criteria, sampling rules, decision rules, appeals, complaints, suspension and withdrawal procedures.
3. Establish an independent governance board, impartial decision panel, assessor competence requirements and conflict-of-interest controls.
4. Select competent, appropriately accredited or legally recognized laboratories and specialist reviewers for each applicable field.
5. Complete secure evidence intake, malware scanning, private storage, retention, privacy, access control and incident processes.
6. Complete the reviewer and decision-authority portal, independent test-report verification and cryptographic certificate-signing service.
7. Operate a public verification registry with suspension, expiry, revocation, complaints and appeals.
8. Complete pilot assessments, publish a transparency report and obtain independent oversight before making broad certification claims.

Certificate issuance remains disabled until all formal programme-readiness gates are independently verified and explicitly enabled.

## Reference instruments

The website links to authoritative sources including the African Charter on Human and Peoples' Rights, the African Charter on the Rights and Welfare of the Child, the AU Data Policy Framework, the AU Convention on Cyber Security and Personal Data Protection, the Nigeria Data Protection Commission, the Federal Competition and Consumer Protection Commission, ISO/IEC 27001, ISO/IEC 42001, OWASP ASVS and WCAG 2.2.

These instruments have different legal status and scope. The inclusion of a reference does not imply that JRILICENSE is accredited to it or that an applicant has achieved conformity with it.

## Contribution

Contributions should improve clarity, accessibility, security, legal accuracy and protection of people. Any change to assessment requirements should include a rationale, the affected technology track, evidence expectations and a version-history entry. Do not add claims of accreditation, statutory authority or live licence issuance unless they have been verified and formally approved.

## Licence

Repository source-code licensing and programme-mark licensing are separate matters. No right to use a JRILICENSE certification mark is granted by viewing, copying or deploying this website. A repository source licence should be selected and added separately by the project owner after legal review.


## 2027 African builder and AI standards

The repository publishes two voluntary consultation drafts proposed for application from 1 January 2027:

- [African Technology Builders Code 2027](standards/african-builders-code-2027.md) — baseline expectations for lawful, secure, accessible, transparent and accountable product development.
- [AI Governance and Agent Safety Standard 2027](standards/ai-governance-standard-2027.md) — risk assessment, dataset provenance, African-language evaluation, human oversight, tool permission boundaries, prompt-injection resistance, incident response and high-impact deployment safeguards.

Both documents are version 0.1 drafts published on 29 December 2026. They are voluntary programme guidance, not legislation, statutory rules, accreditation or certification. Applicability of laws and regulations must be assessed separately in each country and sector.

## Community reports and earnings claims

The project owner has reported receiving approximately 560 positive community statements that JagX Connect has helped people with income-generating or value-earning activity, including activity associated with live streams. This is an owner-reported, unverified figure; the repository does not currently contain an independently audited count, a consented testimonial register or substantiated payout records for all such statements. It must not be described as 560 verified earners, guaranteed daily income or proof that every user can earn. Any public earnings claim must be supported by consented, representative evidence and a clear explanation of eligibility, reward and payout terms.

Some online comments may describe JagX Connect as a scam. Those comments are allegations, not established facts by themselves. Equally, this repository does not claim Google or any other third party has endorsed or condemned JagX Connect. Review specific allegations against source evidence and respond with verifiable product, security and payment information.
