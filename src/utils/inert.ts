/**
 * Toggle `inert` on the page background (main content + nav) so an overlay
 * layer owns all interaction. Shared by the project modal, command palette,
 * and image lightbox.
 */
export function setBackgroundInert(inert: boolean): void {
  const mainContent = document.getElementById('main-content');
  const mainNav = document.getElementById('main-nav');
  if (inert) {
    mainContent?.setAttribute('inert', '');
    mainNav?.setAttribute('inert', '');
  } else {
    mainContent?.removeAttribute('inert');
    mainNav?.removeAttribute('inert');
  }
}
