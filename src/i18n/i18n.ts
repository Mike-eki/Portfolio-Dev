import { en, type EnDict } from './en';
import { es } from './es';

export type Lang = 'en' | 'es';

export type Dict = EnDict;

const dictionaries: Record<Lang, EnDict> = { en, es };

export const DEFAULT_LANG: Lang = 'en';
export const SUPPORTED_LANGS: Lang[] = ['en', 'es'];

export function getDict(lang: Lang): Dict {
  return dictionaries[lang] ?? dictionaries[DEFAULT_LANG];
}
