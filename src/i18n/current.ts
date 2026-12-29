import { DEFAULT_LANG, type Dict, type Lang } from './i18n';

/**
 * Client-side readers for the active language. `document.documentElement.lang`
 * is the source of truth after a switch — every interactive component reads
 * through here instead of re-deriving the language from the DOM.
 */

/** Resolve a dotted dict path; numeric segments index into arrays. */
export function resolvePath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, segment) => {
    if (acc == null) return undefined;
    if (Array.isArray(acc)) {
      const index = Number(segment);
      return Number.isInteger(index) ? acc[index] : undefined;
    }
    return (acc as Record<string, unknown>)[segment];
  }, obj);
}

/** Language currently rendered. */
export function activeLang(): Lang {
  return document.documentElement.lang === 'es' ? 'es' : 'en';
}

/** Dict for the active language; falls back to default until data is embedded. */
export function activeDict(): Dict | undefined {
  return window.__TRANSLATIONS__?.[activeLang()] ?? window.__TRANSLATIONS__?.[DEFAULT_LANG];
}

/** contactInfo strings in the active language (empty object until data loads). */
export function contactStrings(): Partial<Dict['contactInfo']> {
  return activeDict()?.contactInfo ?? {};
}
