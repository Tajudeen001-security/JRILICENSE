# JRILICENSE Design System

This document is the visual and interaction source of truth for the public JRILICENSE website. Read it before designing or changing a page, component, campaign page or visual asset.

## 1. Brand direction

JRILICENSE should feel like a serious, independent technology-assurance institution: precise, calm, evidence-led, modern and globally credible, with a strong African context. It must not look like a generic AI landing-page template, a crypto promotion, a government portal or a consumer social app.

The current website's visual language is the baseline. Evolve it deliberately; do not replace it with an unrelated aesthetic.

**Core qualities:** institutional clarity, restrained confidence, editorial typography, technical precision, generous spacing, purposeful motion, transparent information hierarchy.

## 2. Existing visual tokens

Keep these current site tokens as the default unless a documented redesign explicitly changes them:

| Token | Value | Usage |
|---|---|---|
| Background | `#0b1015` | Main canvas |
| Background raised | `#10171e` | Alternate sections |
| Panel | `#141d25` | Cards and surfaces |
| Panel raised | `#18232c` | Nested surfaces |
| Border | `#293640` | Dividers and outlines |
| Main text | `#f1f3ef` | Headlines and body |
| Muted text | `#a2adb2` | Supporting copy |
| Dim text | `#75838b` | Metadata only |
| Accent | `#d7ef70` | Primary action, active state, restrained highlights |
| Accent dark | `#a8c94b` | Hover/secondary accent |
| Warm signal | `#f4a36f` | Advisory or secondary emphasis |
| Danger | `#f18c82` | Errors and destructive states |

Existing CSS custom properties live in `styles.css`. Reuse them; do not introduce competing palettes or hard-code a new colour system in individual sections.

## 3. Typography

- Primary typeface: Manrope, with a system sans-serif fallback.
- Technical labels and metadata: DM Mono, with a monospace fallback.
- Editorial emphasis: Georgia italic, used sparingly as already established.
- Headings should have compact line-height and deliberate negative tracking, without sacrificing readability.
- Body copy should be calm, direct and readable. Avoid long uppercase paragraphs.
- Do not add another font family unless it solves a clear information-design problem.

## 4. Layout and composition

- Respect the existing centred content width (`--max: 1200px`) and the established horizontal page gutters.
- Use a clear grid, strong alignment and consistent spacing rhythm.
- Give important information breathing room. Prefer fewer, stronger sections over dense card grids.
- Use borders, rules and tonal surfaces to structure content; avoid excessive floating glass cards, glow effects, gradients and rounded containers.
- Design mobile layouts intentionally, not as a compressed desktop page.
- Keep navigation predictable and preserve visible focus states and skip navigation.

## 5. Components and interaction

Use consistent, reusable patterns for:
- Primary and quiet buttons.
- Eyebrows, section headings and explanatory ledes.
- Evidence/requirement lists and assessment-track cards.
- Status labels, callouts, tables and disclosure panels.
- Navigation, footer groups and forms.

Interactive controls must have real behaviour, clear labels, useful feedback and keyboard access. Never make a visual element appear interactive when it has no action. Keep user-facing programme status explicit and unambiguous.

## 6. Motion and visual effects

Motion should communicate structure or state, not decorate empty space.

- Prefer CSS transitions and the existing lightweight JavaScript approach.
- Use short, purposeful entrance, hover and disclosure transitions.
- Respect `prefers-reduced-motion: reduce`; provide a useful static state.
- Avoid continuous animation that competes with reading, flashing, parallax that causes discomfort, and effects that block interaction.
- Keep hero effects subtle and ensure content remains readable without them.
- Do not add a heavy animation, 3D or WebGL dependency to this static site without a measurable reason.

## 7. Performance and technical constraints

This repository's public website is a static HTML/CSS/JavaScript project. Its README is authoritative for current capabilities and deployment.

- Keep the site framework-free unless the project owner explicitly approves a migration.
- Do not add React, Next.js, Tailwind, Framer Motion, Three.js or other packages just to reproduce an inspiration example.
- Avoid adding third-party scripts, trackers, remote widgets or build steps without a clear need.
- Prefer semantic HTML, native browser capabilities, CSS and small vanilla JavaScript modules.
- Keep images optimised, specify dimensions/aspect ratios, lazy-load below-the-fold media and avoid layout shifts.
- Use local assets for important brand elements where possible. Keep a resilient system-font fallback if remote fonts are unavailable.

## 8. Accessibility and trust

- Meet WCAG AA colour contrast for text and essential controls.
- Use semantic landmarks, heading order, descriptive link text, form labels and meaningful alt text.
- Make every interaction operable by keyboard, with visible focus.
- Do not rely on colour, animation or hover alone to convey meaning.
- Maintain usable touch targets and readable text on small screens.
- Preserve the site's accessibility affordances, including skip navigation and mobile navigation state.

## 9. Inspiration workflow

Use the saved references as research tools, not as permission to copy:

1. **Refero Styles** — study real product design systems and their `DESIGN.md` structure. Extract principles, tokens and component behaviour, then adapt them to JRILICENSE.
2. **Scrolltide** — inspect layout and interaction patterns for sections, UI and responsive composition. Use only source code the account is authorised to access and use.
3. **Scroll Shaders** — study motion and shader performance patterns. Do not use paid library code, images or video unless the required licence is active. For this vanilla site, prefer CSS or original WebGL2/Canvas code only when necessary.
4. **CTA.gallery** — study CTA hierarchy, copy placement and interaction patterns. Rebuild original components; do not reuse screenshots or brand assets.
5. **Footer.design** — study information architecture, column groupings and responsive footer patterns. Rebuild an original footer using JRILICENSE's real links and content.

Reference URLs and access/licensing notes are maintained in `docs/design-resources.md`.

## 10. JRILICENSE content integrity

Visual improvements must never overstate the programme's real-world status.

- Keep draft, proposed, preparation-only and operational capabilities clearly distinguished.
- Never imply that a product is certified, that an assessment has been completed, or that a certificate can be verified unless the repository's authoritative programme documentation confirms it.
- Do not change legal, safety, standards, governance or certification language merely to make a page sound more persuasive.
- Do not fabricate accreditation, partners, regulators, laboratories, statistics, testimonials or endorsements.
- Follow the current README and the relevant standards documents when presenting programme facts.

## 11. Definition of done

A design change is complete only when:
- It fits the existing brand and improves a real user task.
- It works at narrow phone, tablet and desktop widths.
- It has accessible semantics, focus and reduced-motion behaviour.
- It adds no unnecessary dependency or paid/unlicensed asset.
- Existing links, navigation and site functions still work.
- Programme status and factual claims remain accurate.
- The result is checked in a real browser or equivalent preview before being described as verified.
