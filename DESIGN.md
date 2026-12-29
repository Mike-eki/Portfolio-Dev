---
name: Miqueas Moreno — Portfolio
description: A demoscene cracktro intro that happens to be a fullstack developer's portfolio.
colors:
  void: "#05060d"
  star: "#e8ecf4"
  metal: "#8f9bb3"
  cyan: "#7df0d4"
  gold: "#f5d76e"
typography:
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontWeight: 400
    letterSpacing: "normal"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.625
  label:
    fontFamily: "ui-monospace, monospace"
    fontSize: "11px"
    letterSpacing: "0.18em"
rounded:
  none: "0px"
components:
  button-primary:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.void}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.star}"
    textColor: "{colors.void}"
  keycap:
    backgroundColor: "{colors.void}"
    textColor: "{colors.star}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  keycap-live:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.void}"
---

# Design System: Miqueas Moreno — Portfolio

## Overview

**Creative North Star: "Scrolltext Intro"**

The portfolio presents itself as a demoscene cracktro production — the cultural artifact where 80s/90s crews proved their craft by making the machine perform. The page *is* the demo: a starfield runs behind everything, a sinusoidal scrolltext greets the audience, sections are numbered PART 01/02/03 like demo parts, and contact arrives as a credit roll ending in `FIN DE LA DEMO` / `END OF DEMO`.

The governing idea is that the interface is operated, not read. Pressing keys visibly lights the on-screen keycaps and accelerates the starfield — the site notices you. Density is deliberately low: the previous datasheet world was rejected as cold, rigid, and dense, so this system trades tables for air, and decoration is always reactive rather than ornamental.

**Key Characteristics:**
- Deep-space ground (`void` #05060d) with a live canvas starfield; nothing else floats over it.
- Two-accent discipline: phosphor `cyan` for interface/attention, `gold` for the scrolltext and FX numbering — the classic copper-bar pairing.
- Anton (self-hosted WOFF2) is the only display voice; everything else is body sans or mono labels.
- Sharp corners everywhere — no radius, no cards-as-boxes; separation comes from hairlines and space.
- Reactivity is the decoration: keypress → lit keycap + starfield boost; scroll → parallax; idle → calm.

## Colors

The palette is a night sky with two phosphor accents — five tokens total, no ramp.

### Primary
- **Phosphor Cyan** (#7df0d4): the interface accent — CTAs, active states, PART labels, links, focus rings, the title's CRT bloom. It means "this responds to you".

### Secondary
- **Copper Gold** (#f5d76e): reserved for the scrolltext glyphs, `fx.NN` principle markers, `SIN ESTRENAR`/`UNRELEASED` stamps, and the closing line. Gold is the demoscene's greeting-channel color; using it for general UI dilutes the reference.

### Neutral
- **Void** (#05060d): the page ground and the starfield's canvas. Also the ink on cyan elements.
- **Starlight** (#e8ecf4): primary text and headline ink.
- **Metal** (#8f9bb3): secondary text, hairline borders (at 20–40% alpha), keycap frames, inactive iconography.

### Named Rules
**The Two Voices Rule.** Cyan is the interface speaking; gold is the demo performing. Never use gold for links, focus, or interactive affordances — it belongs to the scrolltext, the FX list, and the finale. Never introduce a third accent.

**The Intentional Bloom Rule.** The only glow in the system is the cyan `text-shadow` on the intro title (`0 0 36px rgb(125 240 212 / 0.22)`) — literal CRT phosphor bloom, applied once per page. It is world material, not a shadow vocabulary; do not extend glows to other elements.

## Typography

**Display Font:** Anton (self-hosted `anton-latin-400.woff2`, `font-display: swap`), fallback Arial Narrow
**Body Font:** system-ui stack
**Label/Mono Font:** ui-monospace stack — used for all chrome, controls, and data

**Character:** Anton supplies the intro-slam voice — compressed, uppercase, unapologetic. Mono labels carry the machine register. Body text stays quiet and lowercase; the drama lives in the display face and the motion, not in styled prose.

### Hierarchy
- **Display** (Anton 400, `text-6xl → text-8xl`, uppercase, `leading-[0.95]`): the name slam — once per page.
- **Headline** (Anton, `text-3xl → text-4xl`, uppercase): part titles (`LAS PRODUCCIONES`, `CRÉDITOS &AMP; GREETINX`).
- **Part label** (mono, 11px, `tracking-[0.18em]`, uppercase, cyan): `PARTE 01 · EL CODER` section markers.
- **Body** (system-ui, `text-sm → base`, `leading-relaxed`, star on void): summaries, project descriptions. Max measure ~65ch (`max-w-xl/2xl`).
- **Label/micro** (mono, 11px, `tracking-[0.18em]`, uppercase, metal): table headers, figcaptions, status cells.

### Named Rules
**The Shout Once Rule.** Anton + uppercase is for titles and the 404 figure only. Body copy is never uppercase, never tracked-out — a previous draft failed detector review for exactly that.

## Layout

Single centered column (`max-w-6xl` shell, `px-6`), full-viewport intro slam, hairline-separated parts. The scroller breaks the grid deliberately — it renders edge-to-edge (`-mx-6`) because a scrolltext is a screen-width hardware effect, not a content element. Mobile keeps the same stack; the nav collapses to numbered parts (`01 02 03`). Section rhythm: `py-16`, generous `mt-` gaps — air is a feature, not missing density.

## Elevation & Depth

The system is flat. Depth comes from the starfield's parallax layers (canvas, three speeds) and the phosphor bloom on the title — not from box-shadows, which are banned. Cards do not exist; separation is hairline + space.

## Shapes

Sharp corners only (`rounded-none` across the board — buttons, keycaps, thumbnails, modal). The silhouette vocabulary is the rectangle: the kbd cap, the copper bar, the release block. No pills, no cards, no clipped polygons.

## Components

### Buttons
- **Shape:** sharp (0px radius)
- **Primary:** cyan bg, void ink, mono uppercase `tracking-[0.14em]`, `px-6 py-3`
- **Hover/Focus:** hover swaps to star bg; `focus-visible` gets the global cyan outline
- **Ghost/icon:** metal icon, `p-2`, hover → cyan (channel actions in the credit roll)

### Keycaps
- **Style:** `border-metal/50` frame, void bg at 80% over the starfield, mono 11px uppercase star text
- **Live state (`.key-live`):** cyan bg + void ink for ~300ms when its bound key is pressed — the signature reactive component

### Scroller (signature)
- Per-glyph sine-wave displacement, gold mono uppercase text traveling edge-to-edge with edge fade masking; rebuilt on language switch; stills to a flat line under `prefers-reduced-motion`. Two instances: the greeting in the first viewport, `greetinx` before the credit roll.

### Credit-roll rows
- `CANAL / HANDLE / ESTADO` header hairline; each channel a border-b row; status is `EN LÍNEA` (cyan) or `PRONTO` (metal) — placeholder channels render `—` with no actions and are never presented as live.

### Release blocks (projects)
- `PROD.NN` mono index + Anton name + role + description + tech chips (bordered metal labels); `SIN ESTRENAR` gold stamp when the project is a draft; `LEER LAS NOTAS` opens the info-screen modal. Blocks separate by hairlines, not boxes.

### Modal (info screen)
- Sharp-bordered void panel over dimmed void; Anton title + `SIN ESTRENAR` badge; case-study sections render `Pending —` italic placeholders; focus-trapped, Esc/backdrop close, focus returned to trigger.

### Navigation
- Fixed top bar: `MIQUEAS.INTRO` mark (cyan square + mono), numbered part links `01 INTRO / 02 PRODUCCIONES / 03 CRÉDITOS` (numbers-only on mobile), language toggle, `CTRL K` palette trigger, keyboard-guide toggle. Active part highlighted cyan.

## Do's and Don'ts

### Do:
- **Do** draw icons as geometric line work — `stroke="currentColor"`, `stroke-width: 1.5`, round caps/joins, `viewBox="0 0 24 24"`, sharp corners. No filled glyph blobs.
- **Do** keep the dark void ground fixed — theme is not switchable.
- **Do** express state as light (lit/unlit caps, cyan/metal status), never as decoration.
- **Do** mark pending work in demo vocabulary: `SIN ESTRENAR`, `PRONTO`, `—`. Placeholders must never look live.
- **Do** keep every interactive element reactive to the keyboard system (focus ring, keycap lighting, palette).
- **Do** add every new string to both `en.ts` and `es.ts` with `data-i18n` bindings — the scroller text included.

### Don't:
- **Don't** add box-shadows, rounded corners, gradients, glass, or cards — the world has none of them.
- **Don't** uppercase or wide-track body copy; caps belong to Anton display and mono labels only.
- **Don't** extend the cyan glow beyond the intro title (the Intentional Bloom Rule).
- **Don't** use gold for interactive affordances — it is the scrolltext's voice (the Two Voices Rule).
- **Don't** render placeholder contact info as actionable; pending channels get `—` + `PRONTO`, zero buttons.
- **Don't** hijack arrow keys; `j/k` navigate, arrows scroll natively, and all shortcuts bail on Ctrl/Cmd/Alt.
