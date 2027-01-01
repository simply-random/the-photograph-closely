import { describe, expect, it } from 'vitest';
import { freshData, parseData } from '../src/data';
import { embedFor } from '../src/embed';
import { DAYS, GUIDES, guideFor, turnFor } from '../src/guides';
import { photosIn } from '../src/photo';
import { LANGUAGE_IDS, resolveLanguage, TEXTS } from '../src/i18n';

describe('links', () => {
  it.each([
    ['https://www.instagram.com/hamadahideaki/?hl=en', 'https://www.instagram.com/hamadahideaki/embed/'],
    ['https://www.instagram.com/YamamotoMasao3009/', 'https://www.instagram.com/yamamotomasao3009/embed/'],
    ['https://instagram.com/p/AbC_-1/?img_index=2', 'https://www.instagram.com/p/AbC_-1/embed/'],
    ['https://www.instagram.com/someone/reel/AbC/', 'https://www.instagram.com/p/AbC/embed/'],
    ['https://www.flickr.com/photos/hamadahideaki/123/in/photostream/', 'https://www.flickr.com/photos/hamadahideaki/123/player/'],
    ['https://www.flickr.com/photos/30705201@N08/123', 'https://www.flickr.com/photos/30705201@N08/123/player/'],
    ['https://www.sugimotohiroshi.com/seascapes-1', 'https://www.sugimotohiroshi.com/seascapes-1'],
  ])('shows %s in the app', (link, src) => expect(embedFor(link)?.src).toBe(src));
  it.each([
    'https://www.instagram.com/', 'https://www.instagram.com/explore/', 'https://www.instagram.com/p/',
    'https://www.flickr.com/photos/hamadahideaki/', 'https://notinstagram.com/someone', 'https://instagram.com.evil.test/someone',
    'http://www.clevelandart.org/art/2023.153', 'https://clevelandart.org.evil.test/', 'https://www.moma.org/collection/works/434409',
  ])('only links to %s', (link) => expect(embedFor(link)).toBeNull());
});

describe('saved data', () => {
  it('survives a round trip', () => {
    const data = { ...freshData(), theme: 'dark' as const, language: 'ja' as const, notes: { hamada: 'Step back' }, tried: ['hamada'],
      own: [{ id: 'own-1', name: 'Me', links: ['https://example.com/'] }] };
    expect(parseData(JSON.stringify(data))).toEqual(data);
  });
  it('refuses other files', () => {
    for (const x of ['', 'null', '[]', '{"app":"the-shot-exactly","version":1,"own":[]}']) expect(parseData(x)).toBeNull();
  });
  it('repairs faults, and keeps photographers, notes and ticks from earlier versions', () => {
    const own = [{ id: 'own-1', name: 'Me', links: ['https://example.com/'] }];
    const d = parseData(JSON.stringify({ app: 'the-photograph-closely', version: 1, theme: 'pink', language: 'toString', own, notes: { a: 1, b: 'x' }, tried: [1, 'a', 'a'] }))!;
    expect([d.theme, d.language]).toEqual(['auto', 'auto']);
    expect(d.own).toEqual(own);
    expect([d.notes, d.tried]).toEqual([{ b: 'x' }, ['a']]);
  });
});

it('takes only photos from a backup', () => {
  const good = 'data:image/jpeg;base64,/9j/4A==';
  expect(photosIn(JSON.stringify({ photos: { hamada: good, araki: 'https://a.test/x.jpg', hosoe: 'data:text/html;base64,AAAA', okuyama: 3 } }))).toEqual({ hamada: good });
  expect(photosIn('{}')).toBeNull();
});

it('guides have usable, different links', () => {
  for (const g of GUIDES) {
    expect(g.links.every((l) => /^https:/.test(l.url) && new URL(l.url).href === l.url), g.id).toBe(true);
    expect(new Set(g.links.map((l) => l.url)).size).toBe(g.links.length);
    // Looking never means leaving the app. A photo on its own needs its shape, so the page doesn't jump.
    const openings: readonly { url: string; ratio?: number }[] = g.quiet;
    expect(new Set(openings.map((q) => q.url)).size, g.id).toBe(2);
    for (const quiet of openings) {
      expect(new URL(quiet.url).href, g.id).toBe(quiet.url);
      const kind = embedFor(quiet.url)?.kind;
      expect(kind, g.id).toBeDefined();
      expect(Boolean(quiet.ratio), g.id).toBe(kind !== 'page');
    }
  }
});

describe('photographer for today', () => {
  const on = (day: number, hour = 12) => guideFor(new Date(2026, 11, day, hour)).id;
  it('gives everyone a day before anyone comes back, across the new year', () => {
    expect([...DAYS].sort()).toEqual(GUIDES.map((g) => g.id).sort());
    const days = GUIDES.map((_, i) => on(27 + i));
    expect(new Set(days).size).toBe(GUIDES.length);
    expect(on(27 + GUIDES.length)).toBe(days[0]);
  });
  it('changes at midnight and not before', () => {
    expect(on(5, 0)).toBe(on(5, 23));
    expect(on(6, 0)).not.toBe(on(5, 23));
  });
  it('brings everyone back with their other photograph, and then the first again', () => {
    for (let day = 1; day <= GUIDES.length; day++) {
      const [now, next, later] = [0, 1, 2].map((round) => {
        const date = new Date(2027, 0, day + round * GUIDES.length, 12);
        return `${guideFor(date).id} ${turnFor(guideFor(date), date)}`;
      });
      expect(next).not.toBe(now);
      expect(next.split(' ')[0]).toBe(now.split(' ')[0]);
      expect(later).toBe(now);
    }
  });
  it('never stays in one group two days running', () => {
    const groups = DAYS.map((id) => GUIDES.find((g) => g.id === id)!.group);
    groups.forEach((g, i) => expect(g).not.toBe(groups[(i + 1) % groups.length]));
  });
});

/** The layout of a text: its keys, list lengths and placeholders, without the words. */
const shape = (x: unknown): unknown =>
  typeof x === 'string'
    ? (x.match(/\{\w+\}/g) ?? []).sort()
    : Array.isArray(x) ? x.map(shape) : Object.fromEntries(Object.entries(x as object).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, shape(v)]));
const words = (x: unknown): string[] => (typeof x === 'string' ? [x] : Object.values(x as object).flatMap(words));

describe('languages', () => {
  it.each(LANGUAGE_IDS)('%s has every text', (id) => {
    expect(shape(TEXTS[id])).toEqual(shape(TEXTS.en));
    expect(words(TEXTS[id]).filter((w) => !w.trim())).toEqual([]);
    for (const g of GUIDES) {
      expect(TEXTS[id].guides[g.id].works, g.id).toHaveLength(g.links.length);
      expect(TEXTS[id].guides[g.id].quiet, g.id).toHaveLength(g.quiet.length);
    }
  });
  it.each(LANGUAGE_IDS.filter((x) => x !== 'en'))('%s is translated throughout', (id) => {
    const theirs = words(TEXTS[id]);
    expect(words(TEXTS.en).filter((w, i) => w.length > 30 && theirs[i] === w)).toEqual([]);
  });
  it('follows the device, and falls back to English', () => {
    expect(resolveLanguage('auto', ['sv-SE', 'zh-TW', 'de'])).toBe('zh');
    expect(resolveLanguage('auto', ['sv'])).toBe('en');
    expect(resolveLanguage('ko', ['de'])).toBe('ko');
  });
});
