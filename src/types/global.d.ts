import type { Lang } from '../i18n/i18n';
import type { EnDict } from '../i18n/en';

declare global {
  interface Window {
    __TRANSLATIONS__: Record<Lang, EnDict>;
  }
}

export {};
