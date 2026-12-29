import { prefersReducedMotion } from './scroll';

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => void;
};

/**
 * Run a DOM state change inside a same-document View Transition when the
 * browser supports it — falls back to an instant swap under reduced-motion
 * or on older engines. Elements with a `view-transition-name` animate as
 * their own groups (fade in/out); everything else rides the root crossfade.
 */
export function withViewTransition(update: () => void): void {
  const doc = document as ViewTransitionDocument;
  if (doc.startViewTransition && !prefersReducedMotion()) {
    doc.startViewTransition(update);
  } else {
    update();
  }
}
