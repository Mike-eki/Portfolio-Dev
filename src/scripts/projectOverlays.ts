import { withViewTransition } from '../utils/viewTransition';
import { prefersReducedMotion } from '../utils/scroll';
import { activeDict } from '../i18n/current';
import { lockPage, onBackdropClick, trapTabKey, unlockPage } from '../utils/overlay';

/**
 * Project section overlays: the case-study modal and the image lightbox.
 * They interlock — the lightbox can open over the modal, and the shared
 * page lock (background inert + scroll freeze) is nesting-safe, so stacked
 * layers release the page only once the last one closes.
 */
export function initProjectOverlays(): void {
  // Move the modal to <body> so `inert` on #main-content does not inert the
  // dialog itself (the modal markup lives inside <main id="main-content">).
  const modal = document.getElementById('project-modal');
  if (modal && modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
  const lightbox = document.getElementById('project-lightbox');
  if (lightbox && lightbox.parentElement !== document.body) {
    document.body.appendChild(lightbox);
  }
  const lightboxImg = document.getElementById('project-lightbox-image') as HTMLImageElement | null;
  const lightboxCloseBtn = document.getElementById('project-lightbox-close');
  const panel = document.getElementById('project-modal-panel');
  const titleEl = document.getElementById('project-modal-title');
  const badgeEl = document.getElementById('project-modal-badge');
  const noteEl = document.getElementById('project-modal-note');
  const imageEl = document.getElementById('project-modal-image') as HTMLImageElement | null;
  const imageWrapper = document.getElementById('project-modal-image-wrapper');
  const schemaEl = document.getElementById('project-modal-schema');

  const caseStudyKeys = ['problem', 'decisions', 'results'] as const;
  type CaseStudyKey = (typeof caseStudyKeys)[number];

  const fields: Record<CaseStudyKey, HTMLElement | null> = {
    problem: document.getElementById('project-modal-problem'),
    decisions: document.getElementById('project-modal-decisions'),
    results: document.getElementById('project-modal-results'),
  };

  let lastTrigger: HTMLElement | null = null;

  function openModal(button: HTMLElement): void {
    if (!modal || !titleEl) return;
    lastTrigger = button;

    const index = Number(button.dataset.projectIndex);
    const dict = activeDict();
    const card = dict?.projects?.cards?.[index];

    titleEl.textContent = card?.name ?? '';

    if (imageEl && imageWrapper) {
      const src = button.dataset.projectImageSrc ?? '';
      if (src) {
        imageEl.src = src;
        document.getElementById('project-modal-image-zoom')?.setAttribute('data-project-image-src', src);
        imageEl.alt = card?.image?.alt ?? '';
        imageWrapper.classList.remove('hidden');
      } else {
        imageEl.removeAttribute('src');
        imageEl.alt = '';
        imageWrapper.classList.add('hidden');
      }
    }

    // Draft cards keep the skeleton headings as evidence of method and mark
    // every section pending instead of showing placeholder paragraphs as content.
    const isDraft = !!card?.draft;
    badgeEl?.classList.toggle('hidden', !isDraft);
    noteEl?.classList.toggle('hidden', !isDraft);
    const pendingText = dict?.projects?.modal?.pendingSection ?? '';
    const caseStudy: Partial<Record<CaseStudyKey, string>> = card?.caseStudy ?? {};
    caseStudyKeys.forEach((key) => {
      const el = fields[key];
      if (!el) return;
      el.textContent = isDraft ? pendingText : (caseStudy[key] ?? '');
      el.classList.toggle('italic', isDraft);
      el.classList.toggle('text-metal', isDraft);
      el.classList.toggle('text-star', !isDraft);
    });

    // The diagram is language-neutral (technical labels only), so it comes
    // from the card rather than the section copy. Drafts keep the same
    // pending treatment as the text sections.
    if (schemaEl) {
      schemaEl.innerHTML = '';
      const chains = isDraft ? [] : (card?.caseStudy?.schema ?? []);
      if (chains.length === 0) {
        schemaEl.textContent = pendingText;
        schemaEl.className = 'mt-2 italic text-metal';
      } else {
        schemaEl.className = 'mt-2 space-y-2';
        chains.forEach((chain) => {
          const row = document.createElement('div');
          row.className = 'flex flex-wrap items-center gap-2 border border-metal/25 bg-metal/10 px-3 py-2';
          chain.forEach((node, nodeIndex) => {
            if (nodeIndex > 0) {
              const arrow = document.createElement('span');
              arrow.textContent = '→';
              arrow.className = 'text-cyan';
              arrow.setAttribute('aria-hidden', 'true');
              row.appendChild(arrow);
            }
            const box = document.createElement('span');
            box.textContent = node;
            box.className =
              'border border-metal/40 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-star';
            row.appendChild(box);
          });
          schemaEl.appendChild(row);
        });
      }
    }

    // The update callback may run a frame later (old-state capture first),
    // so anything the callback needs is captured in locals beforehand.
    withViewTransition(() => {
      lockPage();
      modal.classList.remove('hidden');
      (panel ?? (modal as HTMLElement)).focus();
    });
  }

  function closeModal(): void {
    if (!modal || modal.classList.contains('hidden')) return;
    const trigger = lastTrigger;
    lastTrigger = null;
    withViewTransition(() => {
      modal.classList.add('hidden');
      unlockPage();
      trigger?.focus();
    });
  }

  // --- Image lightbox (shared-element morph via View Transitions) ---
  const isLightboxOpen = (): boolean =>
    !!lightbox && !lightbox.classList.contains('hidden');

  let zoomSourceImg: HTMLImageElement | null = null;
  let zoomSourceTrigger: HTMLElement | null = null;

  function openZoom(trigger: HTMLElement): void {
    if (!lightbox || !lightboxImg) return;
    const img = trigger.querySelector('img');
    const src = trigger.dataset.projectImageSrc ?? img?.src ?? '';
    if (!src) return;
    zoomSourceImg = img;
    zoomSourceTrigger = trigger;

    const reveal = () => {
      lightboxImg.src = src;
      lightboxImg.alt = img?.alt ?? '';
      lightbox.classList.remove('hidden');
      // Nesting-safe: over an open modal this just bumps the lock count.
      lockPage();
      lightboxCloseBtn?.focus();
    };

    // Morph: the thumbnail carries the transition name into the lightbox
    // image; the browser animates old rect → new rect with a crossfade.
    const doc = document as Document & { startViewTransition?: (u: () => void) => { finished: Promise<void> } };
    if (doc.startViewTransition && !prefersReducedMotion() && img) {
      img.style.setProperty('view-transition-name', 'project-zoom');
      const transition = doc.startViewTransition(() => {
        img.style.removeProperty('view-transition-name');
        lightboxImg.style.setProperty('view-transition-name', 'project-zoom');
        reveal();
      });
      void transition.finished.finally(() => {
        lightboxImg.style.removeProperty('view-transition-name');
      });
    } else {
      reveal();
    }
  }

  function closeZoom(): void {
    if (!isLightboxOpen() || !lightbox || !lightboxImg) return;
    const img = zoomSourceImg;
    const trigger = zoomSourceTrigger;
    zoomSourceImg = null;
    zoomSourceTrigger = null;

    const conceal = () => {
      lightbox.classList.add('hidden');
      unlockPage();
      trigger?.focus();
    };

    const doc = document as Document & { startViewTransition?: (u: () => void) => { finished: Promise<void> } };
    if (doc.startViewTransition && !prefersReducedMotion() && img) {
      lightboxImg.style.setProperty('view-transition-name', 'project-zoom');
      const transition = doc.startViewTransition(() => {
        lightboxImg.style.removeProperty('view-transition-name');
        img.style.setProperty('view-transition-name', 'project-zoom');
        conceal();
      });
      void transition.finished.finally(() => {
        img.style.removeProperty('view-transition-name');
      });
    } else {
      conceal();
    }
  }

  document.querySelectorAll<HTMLElement>('[data-project-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => openZoom(btn));
  });

  lightboxCloseBtn?.addEventListener('click', closeZoom);

  if (lightbox) {
    // Backdrop click closes (same pattern as the modal)
    onBackdropClick(lightbox, closeZoom);

    // Only the close button is focusable inside — keep Tab parked there.
    lightbox.addEventListener('keydown', (event) => trapTabKey(event, lightbox));
  }

  if (modal) {
    // Backdrop click closes
    onBackdropClick(modal, closeModal);

    // Focus trap: keep Tab / Shift+Tab cycling inside the open modal
    modal.addEventListener('keydown', (event) => trapTabKey(event, modal));
  }

  // Escape closes (global listener so it works regardless of focus position)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      if (isLightboxOpen()) return;
      closeModal();
    }
  });

  // Registered after the modal's Escape listener on purpose: the modal's
  // guard runs first while the lightbox is still open and bails, then this
  // one closes only the lightbox — one Escape never drops both layers.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isLightboxOpen()) {
      closeZoom();
    }
  });

  document.querySelectorAll<HTMLElement>('[data-project-modal-open]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  document.querySelectorAll<HTMLElement>('[data-project-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal());
  });

  // Enter on a focused card moves focus to its first action (no auto-activation)
  document.querySelectorAll<HTMLElement>('[data-project-card]').forEach((card) => {
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && event.target === card) {
        event.preventDefault();
        const firstButton = card.querySelector<HTMLElement>('button, a');
        firstButton?.focus();
      }
    });
  });
}
