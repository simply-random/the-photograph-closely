import { de } from './text/de';
import { en, type GuideText, type Messages } from './text/en';
import { es } from './text/es';
import { fr } from './text/fr';
import { it } from './text/it';
import { ja } from './text/ja';
import { ko } from './text/ko';
import { pt } from './text/pt';
import { zh } from './text/zh';
import type { GuideId } from './guides';

/** Each language in its own words. All are built in, so switching always works offline. */
export const LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  pt: 'Português',
  zh: '简体中文',
  ja: '日本語',
  ko: '한국어',
} as const;
export type Language = keyof typeof LANGUAGES;
/** What the reader picked; `auto` follows the device. */
export type LanguageSetting = Language | 'auto';
export const LANGUAGE_IDS = Object.keys(LANGUAGES) as Language[];

export const TEXTS: Record<Language, Messages> = { en, de, es, fr, it, pt, zh, ja, ko };

export function resolveLanguage(
  setting: LanguageSetting,
  device: readonly string[] = globalThis.navigator?.languages ?? [],
): Language {
  if (setting !== 'auto') return setting;
  for (const locale of device) {
    const id = locale.toLowerCase().split('-')[0];
    if (Object.hasOwn(LANGUAGES, id)) return id as Language;
  }
  return 'en';
}

let current: Language = 'en';
/** Called by App before it draws anything, so everything below it is in one language. */
export const setLanguage = (language: Language): void => void (current = language);
export const language = (): Language => current;

/** The app's text, with `{name}` placeholders filled in. */
export function t(key: keyof Messages['ui'], values?: Record<string, string>): string {
  const text = TEXTS[current].ui[key];
  return values ? text.replace(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole) : text;
}
export const questions = (): string[] => TEXTS[current].questions;
export const guideText = (id: GuideId): GuideText => TEXTS[current].guides[id];
