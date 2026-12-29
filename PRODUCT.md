# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences with equal priority:

- **Recruiters and technical leads** evaluating Miqueas Moreno for full-time
  fullstack roles — they scan fast and want evidence of how he thinks and works.
- **Potential freelance clients** evaluating him for project work — they need
  trust, a low-friction contact path, and proof of delivery.

A secondary audience is the dev community (peers arriving via GitHub or shared
links). Both primary audiences are deciding whether he is worth a conversation.

## Product Purpose

Personal portfolio for Miqueas Moreno, Fullstack Developer. A single-page site
that presents identity, working principles, projects with case studies, and
contact paths — converting an evaluation into an interview, collaboration, or
client inquiry. Success means a qualified visitor reaches out (email copy,
LinkedIn, GitHub) or shares the site.

## Positioning

Combination proof: the site itself is a working artifact of its claims —
keyboard-first navigation, a command palette, instant bilingual switching, an
accessible modal, no tracking — plus real project case studies as the
substance. A neighboring portfolio can copy the claims but not the artifact.

## Operating Context

- Static site on GitHub Pages (`https://mike-eki.github.io/Portfolio-Dev/`), no backend —
  contact is mailto + copy-to-clipboard email + social links.
- Astro 5 + Tailwind 3 + TypeScript, pnpm; deployed via GitHub Actions with an
  `astro check` gate.
- Visitors arrive via recruiter links, the GitHub profile, or shared URLs.
  Bilingual entry: EN default, ES toggle + `L` shortcut, persisted in
  `localStorage`.
- Keyboard navigation is a core supported path (`j`/`k` element navigation,
  `1-9` section jumps, `Ctrl+K` command palette), not an add-on. Arrow keys
  keep native scroll — the site never hijacks reading.

## Capabilities and Constraints

- Static-only hosting: no server, no tracking, no analytics — by commitment.
- Bilingual parity is required: every user-facing string exists in EN and ES
  dictionaries with compile-time parity.
- Dark theme is the shipped identity.
- **Open decision — content:** all personal data and projects are placeholders
  (`testing@example.com`, "Project One/Two", generic social URLs). Real email,
  LinkedIn/GitHub URLs, project list, and case studies are pending from the
  user. Future work must not fabricate them.
- The design must remain coherent while placeholder-shaped content is in place.

## Brand Commitments

- Name: Miqueas Moreno; role: Fullstack Developer.
- Bilingual identity EN/ES — both first-class.
- "No tracking" is stated publicly in the footer colophon — it must stay true.
- Voice: direct, honest, engineering-minded; principles framed as "how I work".

## Evidence on Hand

- No external evidence yet: no real projects, metrics, testimonials, or press.
- The only real artifact is the site itself (repo:
  `github.com/mike-eki/Portfolio-Dev`) — its architecture, accessibility
  behavior, and interaction model are demonstrable evidence.
- Placeholder copy must never be presented as real results; mark gaps rather
  than invent numbers.

## Product Principles

- Evidence over adjectives — claims must be demonstrable in the artifact or in
  case studies.
- Keyboard and screen-reader parity with pointer use — accessibility is the
  differentiator, not compliance theater.
- Bilingual parity — EN/ES ship together; never one-language-only features.
- Static and honest — no backend, no tracking, no dark patterns.
- Content-shaped honesty — structure that works while content is pending, and
  never fabricate metrics.

## Accessibility & Inclusion

Keyboard-first navigation (`j`/`k`, section jumps, command palette), skip link,
focus trap in the project modal, `prefers-reduced-motion` respected, WCAG AA
contrast. Bilingual content serves ES-speaking recruiters and clients natively.
