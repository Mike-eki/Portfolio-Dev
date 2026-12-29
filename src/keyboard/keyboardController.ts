import type { Lang } from '../i18n/i18n';
import { activeLang } from '../i18n/current';
import { scrollToSection, getScrollOffset, prefersReducedMotion } from '../utils/scroll';
import { isAnyOverlayOpen } from '../utils/overlay';

type SectionId = 'hero' | 'coder' | 'projects' | 'contact';

export interface KeyboardNavState {
  section: SectionId;
}

export interface KeyboardNavOptions {
  initialState: KeyboardNavState;
  onLangChange: (lang: Lang) => void;
}

export function initKeyboardNavigation({ initialState, onLangChange }: KeyboardNavOptions) {
  let state = { ...initialState };

  // Get all focusable elements dynamically
  function getFocusableElements(): HTMLElement[] {
    const selectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
      '[data-kb-stop]'
    ].join(',');
    
    return Array.from(document.querySelectorAll<HTMLElement>(selectors))
      .filter(el => {
        // Filter out hidden elements
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
  }

  // Get section elements
  function getSections(): HTMLElement[] {
    return Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
  }

  function focusElement(element: HTMLElement) {
    element.focus({ preventScroll: true });
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (element.hasAttribute('data-kb-stop')) {
      // Section headers own the block below them: pin its top under the nav so
      // the whole group stays on screen instead of a centered title with its
      // content spilling past the fold.
      element.style.scrollMarginTop = `${getScrollOffset()}px`;
      element.scrollIntoView({ behavior, block: 'start' });
      return;
    }
    element.scrollIntoView({ behavior, block: 'center' });
  }

  function navigateToSection(sectionIndex: number, focusLast = false) {
    const sections = getSections();
    if (sectionIndex >= 0 && sectionIndex < sections.length) {
      const section = sections[sectionIndex];
      state.section = section.id as SectionId;

      const focusables = getFocusableElements().filter(el => section.contains(el));
      if (focusLast && focusables.length > 0) {
        // Backward entry: land on the last stop so trailing content (e.g.
        // Part 01 inside the hero section) is scrolled into view.
        focusElement(focusables[focusables.length - 1]);
        return;
      }

      scrollToSection(section.id);

      // Focus the first interactive element in the new section
      if (focusables[0]) focusables[0].focus({ preventScroll: true });
    }
  }

  function getCurrentSectionIndex(): number {
    const sections = getSections();
    return sections.findIndex(s => s.id === state.section);
  }

  // Keep state.section in sync with the nav's IntersectionObserver
  function handleSectionChange(event: Event) {
    const sectionId = (event as CustomEvent<{ sectionId?: string }>).detail?.sectionId;
    if (sectionId) {
      state.section = sectionId as SectionId;
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Ignore all shortcuts while an overlay is open
    if (isAnyOverlayOpen()) {
      return;
    }
    
    // Ignore ALL shortcuts while typing in form fields or editable content
    const target = event.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable
    ) {
      return;
    }

    // Never steal the browser's own shortcuts — Ctrl/Cmd+L, Ctrl+1-9, etc.
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const focusableElements = getFocusableElements();
    const sections = getSections();

    // Language toggle: L or Shift+L
    if (event.key.toLowerCase() === 'l') {
      event.preventDefault();
      // Read the active language from the DOM (may have changed via the nav button)
      const nextLang = activeLang() === 'en' ? 'es' : 'en';
      onLangChange(nextLang);
      return;
    }

    // Numeric shortcuts (1-9) for direct section navigation
    if (event.key >= '1' && event.key <= '9') {
      event.preventDefault();
      const sectionIndex = parseInt(event.key) - 1;
      navigateToSection(sectionIndex);
      return;
    }

    // Element navigation with j/k — arrow keys keep their native scroll
    // behavior; scrolling is the primary reading act on a portfolio.
    const currentIndex = getCurrentSectionIndex();
    const currentSection = sections[currentIndex];

    switch (event.key) {
      case 'k': {
        event.preventDefault();
        if (!currentSection) break;
        const focusables = focusableElements.filter(el => currentSection.contains(el));
        const index = focusables.indexOf(document.activeElement as HTMLElement);

        if (index >= 0 && index < focusables.length - 1) {
          // Next focusable element within the section
          focusElement(focusables[index + 1]);
        } else if (index === focusables.length - 1 || focusables.length === 0) {
          // At the last element (or nothing to focus) → next section
          navigateToSection(currentIndex + 1);
        } else {
          // Nothing focused in the section → focus first element
          focusElement(focusables[0]);
        }
        break;
      }

      case 'j': {
        event.preventDefault();
        if (!currentSection) break;
        const focusables = focusableElements.filter(el => currentSection.contains(el));
        const index = focusables.indexOf(document.activeElement as HTMLElement);

        if (index > 0) {
          // Previous focusable element within the section
          focusElement(focusables[index - 1]);
        } else if (index === 0 || focusables.length === 0) {
          // At the first element (or nothing to focus) → previous section,
          // entering from its last element
          navigateToSection(currentIndex - 1, true);
        } else {
          // Nothing focused in the section → focus first element
          focusElement(focusables[0]);
        }
        break;
      }
    }
  }

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('portfolio:sectionchange', handleSectionChange);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('portfolio:sectionchange', handleSectionChange);
  };
}
