import { DEFAULT_LANG, SUPPORTED_LANGS, type Lang, type Dict } from '../i18n/i18n';
import { resolvePath } from '../i18n/current';
import { withViewTransition } from './viewTransition';

export type Translations = Record<Lang, Dict>;

const I18N_ATTRS = ['aria-label', 'title', 'alt', 'placeholder'] as const;

/**
 * Language Switcher Utility
 * Handles client-side language switching without page reload
 */
export class LanguageSwitcher {
  private currentLang: Lang;
  private translations: Translations;
  private onChangeCallbacks: ((lang: Lang) => void)[] = [];
  private missingPaths = new Set<string>();

  constructor(initialLang: Lang, translations: Translations) {
    this.currentLang = initialLang;
    this.translations = translations;
  }

  /**
   * Get current language
   */
  getLang(): Lang {
    return this.currentLang;
  }

  /**
   * Register a callback for language changes
   */
  onChange(callback: (lang: Lang) => void): void {
    this.onChangeCallbacks.push(callback);
  }

  /**
   * Switch to a new language.
   * Crossfades old → new via the View Transitions API when available;
   * falls back to an instant swap under reduced-motion or older browsers.
   */
  switchTo(newLang: Lang): void {
    if (this.currentLang === newLang) return;

    this.currentLang = newLang;
    const t = this.translations[newLang];

    const apply = () => {
      document.documentElement.lang = newLang;
      document.title = t.common.siteTitle;
      this.applyTranslations(t);
      this.updateLangButton();
    };

    withViewTransition(apply);

    localStorage.setItem('preferredLang', newLang);
    this.onChangeCallbacks.forEach(cb => cb(newLang));
  }

  /**
   * Toggle between available languages
   */
  toggle(): void {
    this.switchTo(this.currentLang === 'en' ? 'es' : 'en');
  }

  /**
   * Initialize from saved preference or the browser's language preference list
   */
  initFromPreference(): void {
    const savedLang = localStorage.getItem('preferredLang') as Lang;
    const initialLang = savedLang || this.detectBrowserLang();

    if (initialLang !== this.currentLang) {
      this.switchTo(initialLang);
    }
  }

  /**
   * First supported base subtag in navigator.languages, else DEFAULT_LANG
   */
  private detectBrowserLang(): Lang {
    const candidates =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];

    for (const tag of candidates) {
      if (!tag) continue;
      const base = tag.toLowerCase().split('-')[0];
      const match = SUPPORTED_LANGS.find(lang => lang === base);
      if (match) return match;
    }

    return DEFAULT_LANG;
  }

  /**
   * Resolve a dotted path in the active dict; warn once on missing/non-string
   */
  private resolve(t: Dict, path: string): string | undefined {
    const value = resolvePath(t, path);
    if (typeof value === 'string') return value;
    if (!this.missingPaths.has(path)) {
      this.missingPaths.add(path);
      console.warn(`[i18n] Missing translation path: ${path}`);
    }
    return undefined;
  }

  /**
   * Apply the active dict to all data-i18n / data-i18n-attr-* bindings
   */
  private applyTranslations(t: Dict): void {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const path = el.getAttribute('data-i18n');
      if (!path) return;
      const value = this.resolve(t, path);
      if (value !== undefined) el.textContent = value;
    });

    for (const attr of I18N_ATTRS) {
      document.querySelectorAll(`[data-i18n-attr-${attr}]`).forEach(el => {
        const path = el.getAttribute(`data-i18n-attr-${attr}`);
        if (!path) return;
        const value = this.resolve(t, path);
        if (value !== undefined) el.setAttribute(attr, value);
      });
    }
  }

  private updateLangButton(): void {
    const langButton = document.getElementById('lang-switcher');
    if (!langButton) return;

    const srOnly = langButton.querySelector('.sr-only');
    langButton.textContent = this.currentLang === 'en' ? 'ES' : 'EN';
    if (srOnly) langButton.appendChild(srOnly);
  }
}
