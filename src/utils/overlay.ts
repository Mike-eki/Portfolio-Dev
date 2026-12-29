import { setBackgroundInert } from './inert';

/**
 * Shared overlay layer machinery — modal, command palette and lightbox all
 * coordinate through here: one open-check, one nesting-safe scroll lock,
 * one Tab trap, one backdrop-click close.
 */

/** Overlay layer ids, lowest to highest stacking order. */
export const OVERLAY_IDS = ['project-modal', 'command-palette', 'project-lightbox'] as const;

/** True when any overlay layer is visible; pass an id to exclude it (self-checks). */
export function isAnyOverlayOpen(except?: (typeof OVERLAY_IDS)[number]): boolean {
  return OVERLAY_IDS.some((id) => {
    if (id === except) return false;
    const el = document.getElementById(id);
    return !!el && !el.classList.contains('hidden');
  });
}

let lockCount = 0;
let savedOverflow = '';

/**
 * Lock the page behind an overlay: inert background + freeze body scroll.
 * Nesting-safe — a second overlay (lightbox over modal) only bumps the count.
 */
export function lockPage(): void {
  if (lockCount++ === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setBackgroundInert(true);
  }
}

/** Release the page lock — only the outermost overlay actually restores. */
export function unlockPage(): void {
  if (lockCount === 0) return;
  if (--lockCount === 0) {
    document.body.style.overflow = savedOverflow;
    setBackgroundInert(false);
  }
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Cycle Tab / Shift+Tab inside a container — the shared overlay focus trap. */
export function trapTabKey(event: KeyboardEvent, container: HTMLElement): void {
  if (event.key !== 'Tab') return;
  const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (items.length === 0) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement as HTMLElement | null;
  const inside = !!active && items.includes(active);
  if (event.shiftKey ? !inside || active === first : !inside || active === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

/** Invoke `close` when a click lands on the overlay backdrop itself. */
export function onBackdropClick(overlay: HTMLElement, close: () => void): void {
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
}
