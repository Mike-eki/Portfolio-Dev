# Keyboard Navigation Specification & Focus Map

## Purpose

This document defines how users can navigate the portfolio **using only the keyboard**, ensuring accessibility, usability, and a smooth user experience.

Keyboard navigation is an enhancement and does not replace standard browser behavior.

---

## Navigation Levels

Keyboard navigation is divided into **four levels**:
1. Global section navigation
2. In-section navigation
3. Action & selection
4. Global shortcuts

---

## 1. Global Section Navigation

### Keys
- `J` → Move to the previous focusable element; at a section's first element,
  carries focus into the previous section (landing on its last element)
- `K` → Move to the next focusable element; at a section's last element,
  carries focus into the next section
- `1...4` → Jump directly to a section based on visual order

Arrow keys are intentionally **not** hijacked — they keep their native scroll
behavior. Scrolling is the primary reading act, so element navigation uses
`j`/`k` — deliberately inverted from vim order: `J` moves back, `K` moves forward.

### Sections (visual order)
1. `hero` — intro + contact CTA + channel chips
2. `coder` — about the coder
3. `projects` — the productions
4. `contact` — channels

### Rules
- Sections are indexed starting at `1`
- Pressing a number navigates to the corresponding section
- If a section does not exist, no action is taken
- On section change:
  - Smooth scroll is triggered
  - Focus moves to the first interactive element in the section
  - Current language and state are preserved

---

## 2. In-Section Navigation

### Keys
- `J` / `K`  
  Move focus between focusable elements within the current section

### Rules
- Focus remains within the current section
- Focus never disappears
- If no element exists in the pressed direction, focus does not change

---

## 3. Action & Selection

### Key
- `Enter`

### Behavior
- Activates the currently focused element
- Opens links, project details, or triggers actions

---

## 4. Global Shortcuts

### Language Switching
- `L` or `Shift + L`
  - Toggles between available languages

### Command Palette
- `Ctrl+K` / `Cmd+K` toggles the palette; `/` opens it
  - Commands: section jumps, language toggle, copy/write email, external links, controls

### Controls Guide
- `H`
  - Toggles the controls window (the corner chip expands into the shortcut list)

### Closing Overlays
- `Esc`
  - Closes the topmost open layer: lightbox, project modal, command palette, or controls panel

### Modifier & Typing Guard
- Any shortcut combined with `Ctrl` / `Cmd` / `Alt` is left to the browser
  - `Ctrl+L`, `Ctrl+1-9`, etc. keep their native behavior
- Shortcuts never fire while typing in `input` / `textarea` / `select` / editable content
- While an overlay (palette, modal, lightbox) is open, global shortcuts bail and
  the overlay handles its own keys

### Rules
- Language change does not reset navigation
- Focus remains on the current element if available
- Visual feedback must confirm the language change

---

## Focus Map (Conceptual)

```text
GLOBAL
└── Section 1 (Hero)
    ├── Primary CTA (jump to Contact)
    └── Channel chips (LinkedIn, GitHub, email)
└── Section 2 (Coder)
    └── Section heading stop (data-kb-stop)
└── Section 3 (Projects)
    ├── Project Card 1
    │   ├── Thumbnail (image lightbox)
    │   ├── GitHub
    │   └── info (details modal)
    ├── Project Card 2
    └── ...
└── Section 4 (Contact)
    ├── Email actions (reveal / copy / write)
    └── Channel links (GitHub, LinkedIn)
```

### UX & Accessibility Notes

- Focus states must always be visible
- Keyboard shortcuts should not conflict with native browser shortcuts
- Optional hint or help section may explain available shortcuts
- System must degrade gracefully if JavaScript is disabled

### Final Notes

This keyboard navigation system is designed to:
- Improve accessibility
- Provide an efficient navigation alternative
- Demonstrate attention to detail and user-centered design

---

## Implementation Status

This spec is implemented in `src/keyboard/keyboardController.ts`. Notes on how the implementation maps to the spec:

- **`j`/`k` keys** navigate between focusable elements within a section (§2) and also transition across section boundaries — moving past the first/last element of a section carries focus into the adjacent section, consistent with the global navigation rules in §1. Arrow keys are deliberately left to the browser for native scrolling.
- **Digit keys (`1...4`)** jump directly to a section and move focus to its first interactive element, per §1.
- **`H` / `Esc` / palette keys** are handled by their owning components (`KeyboardGuide.astro`, `CommandPalette.astro`, `Projects.astro`), not the controller — each bails while another overlay is open.
- **Scroll sync**: `Navigation.astro` dispatches `portfolio:sectionchange` custom events (from its Intersection Observer), which the controller listens to — so keyboard state stays synced when the user scrolls with mouse/wheel instead of keys.
- `SectionId` and the section map are defined inline in the controller (the old `focusMap.ts` module was removed).