# Instructions for coding agents

Before editing this repository, read:
1. `README.md` for current architecture, programme boundaries and deployment.
2. `DESIGN.md` for the visual system and design quality rules.
3. The relevant files under `docs/` and `standards/` before changing the associated feature or policy.

## Project architecture

- The public information website is static HTML, CSS and vanilla JavaScript.
- Main files: `index.html`, `styles.css`, `app.js`; other routes may be self-contained folders/pages.
- Do not assume this repository uses React, Next.js, a package manager or a build pipeline.
- Do not add dependencies, remote widgets, analytics, backend services or build tooling unless they are necessary and compatible with the existing deployment.
- Preserve the existing JagX Connect identity integration and its documented security boundaries.

## Required design behaviour

- Follow `DESIGN.md`; reuse the established dark graphite, warm-white and restrained lime-accent system.
- Aim for polished, editorial, institution-grade design rather than generic AI-template styling.
- Make layouts responsive from small phone screens upward.
- Keep motion purposeful, lightweight and disabled/reduced when the user requests reduced motion.
- Preserve semantic HTML, keyboard navigation, visible focus, readable contrast and useful error states.

## Programme and factual safeguards

- The README is the first source of truth for current status. Read it before editing programme, application, account, certificate, verification or AI-agent pages.
- Do not claim that JRILICENSE currently issues certificates, operates an accredited laboratory network, has a production reviewer portal or has a public verification registry unless the authoritative documentation has been updated to confirm that capability.
- Preparation drafts are not formal submissions or completed assessments.
- Do not invent legal authority, accreditation, standards compliance, partner relationships, metrics or endorsements.
- Do not weaken security, privacy, governance, safeguarding or legal disclosures to improve conversion.

## Use of external design resources

- Refero, Scrolltide, Scroll Shaders, CTA.gallery and Footer.design are inspiration/source references, not dependencies automatically installed in this project.
- Do not scrape, redistribute or commit third-party templates, screenshots, fonts, shader source, video or proprietary assets without the required permission and licence.
- Scrolltide and Scroll Shaders offer paid content. Only use assets the owner has actually unlocked under a licence compatible with the intended project.
- Prefer original, lightweight HTML/CSS/JavaScript implementations that fit this repository.

## Change discipline

- Inspect existing code before editing; preserve working behaviour.
- Make the smallest complete change that solves the task.
- Never replace the whole site or remove existing features when a targeted change will do.
- Do not expose secrets, tokens, private user information or environment variables in source, logs or documentation.
- Update relevant documentation when architecture, route behaviour or feature status changes.
- Run available checks. For this static site, at minimum validate changed HTML/CSS/JS and check responsive layout and browser console where a preview is available.
- Report exactly what was changed and what was or was not tested; never claim a deployment or live verification without evidence.
