import { LANGUAGES, type LanguageSetting } from './i18n';

/** Sister apps share this storage area, so every key starts with the app's name. */
export const STORAGE_KEY = 'the-photograph-closely-data';
export const DAMAGED_KEY = 'the-photograph-closely-damaged';

export const THEMES = ['auto', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export interface Data {
  app: 'the-photograph-closely';
  version: 1;
  theme: Theme;
  language: LanguageSetting;
  /** Photographers added in the first version. No longer shown, but kept, so nothing anyone saved is lost. */
  own: unknown[];
  /** Notes by photographer, from when the app had them. No longer shown, but kept for the same reason. */
  notes: Record<string, string>;
  /** Exercises ticked off, from when the app had that. Kept too. */
  tried: string[];
}

export const freshData = (): Data => ({
  app: 'the-photograph-closely', version: 1, theme: 'auto', language: 'auto', own: [], notes: {}, tried: [],
});

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Reads saved data or a backup. Null when it isn't this app's data; small faults are repaired. */
export function parseData(json: string): Data | null {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return null;
  }
  if (!isObj(raw) || raw.app !== 'the-photograph-closely' || raw.version !== 1 || !Array.isArray(raw.own)) return null;
  return {
    ...freshData(),
    theme: THEMES.find((t) => t === (raw as { theme?: unknown }).theme) ?? 'auto',
    language: typeof raw.language === 'string' && Object.hasOwn(LANGUAGES, raw.language) ? (raw.language as LanguageSetting) : 'auto',
    own: raw.own,
    notes: Object.fromEntries(
      Object.entries(isObj(raw.notes) ? raw.notes : {}).filter((n): n is [string, string] => typeof n[1] === 'string' && n[1] !== ''),
    ),
    tried: [...new Set(list(raw.tried).filter((x): x is string => typeof x === 'string'))],
  };
}
