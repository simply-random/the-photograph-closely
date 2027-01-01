import { webLink } from './embed';
import { LANGUAGES, type LanguageSetting } from './i18n';

/** Sister apps share this storage area, so every key starts with the app's name. */
export const STORAGE_KEY = 'the-photograph-closely-data';
export const DAMAGED_KEY = 'the-photograph-closely-damaged';

export const THEMES = ['auto', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

/** A photographer the reader added. */
export interface Own {
  id: string;
  name: string;
  links: string[];
}
export interface Data {
  app: 'the-photograph-closely';
  version: 1;
  theme: Theme;
  language: LanguageSetting;
  own: Own[];
  /** Notes by photographer. */
  notes: Record<string, string>;
  /** Exercises done, by photographer. */
  tried: string[];
}

export const freshData = (): Data => ({
  app: 'the-photograph-closely', version: 1, theme: 'auto', language: 'auto', own: [], notes: {}, tried: [],
});

/** The prefix keeps these apart from the built-in guides. */
export const newId = (): string => `own-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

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
  const seen = new Set<string>();
  const own = raw.own.filter(isObj).map((o): Own => {
    const id = typeof o.id === 'string' && /^own-\w+$/.test(o.id) && !seen.has(o.id) ? o.id : newId();
    seen.add(id);
    return {
      id,
      name: (typeof o.name === 'string' && o.name.trim()) || '?',
      links: list(o.links).flatMap((l) => (typeof l === 'string' && webLink(l)) || []),
    };
  });
  return {
    ...freshData(),
    theme: THEMES.find((t) => t === (raw as { theme?: unknown }).theme) ?? 'auto',
    language: typeof raw.language === 'string' && Object.hasOwn(LANGUAGES, raw.language) ? (raw.language as LanguageSetting) : 'auto',
    own,
    notes: Object.fromEntries(
      Object.entries(isObj(raw.notes) ? raw.notes : {}).filter((n): n is [string, string] => typeof n[1] === 'string' && n[1] !== ''),
    ),
    tried: [...new Set(list(raw.tried).filter((x): x is string => typeof x === 'string'))],
  };
}
