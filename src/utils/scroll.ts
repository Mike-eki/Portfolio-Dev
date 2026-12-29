/**
 * Shared scroll utilities.
 * Single source of truth for the fixed chrome offset (nav)
 * and for honoring prefers-reduced-motion.
 */

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getScrollOffset(): number {
  const navHeight = document.getElementById('main-nav')?.offsetHeight ?? 0;
  return navHeight + 20;
}

export function scrollToElement(el: HTMLElement): void {
  window.scrollTo({
    top: el.offsetTop - getScrollOffset(),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) scrollToElement(el);
}
