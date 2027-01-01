import { describe, expect, it } from 'vitest';
import { freshData, parseData } from '../src/data';
import { embedFor, webLink } from '../src/embed';
import { GUIDES } from '../src/guides';
import { LANGUAGE_IDS, resolveLanguage, TEXTS } from '../src/i18n';

describe('links', () => {
  it('accepts web links only', () => {
    expect(webLink(' instagram.com/a.b ')).toBe('https://instagram.com/a.b');
    for (const bad of ['', 'hello', 'two words.com', 'javascript:alert(1)', 'data:text/html,x', 'file:///c:/x', 'https://localhost'])
      expect(webLink(bad), bad).toBeNull();
  });
  it.each([
    ['https://www.instagram.com/hamadahideaki/?hl=en', 'https://www.instagram.com/hamadahideaki/embed/'],
    ['https://www.instagram.com/YamamotoMasao3009/', 'https://www.instagram.com/yamamotomasao3009/embed/'],
    ['https://instagram.com/p/AbC_-1/?img_index=2', 'https://www.instagram.com/p/AbC_-1/embed/'],
    ['https://www.instagram.com/someone/reel/AbC/', 'https://www.instagram.com/p/AbC/embed/'],
    ['https://www.flickr.com/photos/hamadahideaki/123/in/photostream/', 'https://www.flickr.com/photos/hamadahideaki/123/player/'],
    ['https://www.flickr.com/photos/30705201@N08/123', 'https://www.flickr.com/photos/30705201@N08/123/player/'],
  ])('shows %s in the app', (link, src) => expect(embedFor(link)?.src).toBe(src));
  it.each([
    'https://www.instagram.com/', 'https://www.instagram.com/explore/', 'https://www.instagram.com/p/',
    'https://www.flickr.com/photos/hamadahideaki/', 'https://notinstagram.com/someone', 'https://instagram.com.evil.test/someone',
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
  it('repairs faults and drops unsafe links', () => {
    const own = [{ id: 'moriyama', name: ' ', links: ['javascript:alert(1)', 'https://a.test/', 3] }, { id: 'own-1', name: 'A' }, { id: 'own-1', name: 'B' }];
    const d = parseData(JSON.stringify({ app: 'the-photograph-closely', version: 1, theme: 'pink', language: 'toString', own, notes: { a: 1, b: 'x' }, tried: [1, 'a', 'a'] }))!;
    expect([d.theme, d.language]).toEqual(['auto', 'auto']);
    expect(d.own[0]).toMatchObject({ name: '?', links: ['https://a.test/'] });
    expect(new Set(d.own.map((o) => o.id)).size).toBe(3);
    expect(d.own.every((o) => o.id.startsWith('own-'))).toBe(true);
    expect([d.notes, d.tried]).toEqual([{ b: 'x' }, ['a']]);
  });
});

it('guides have usable, different links', () => {
  for (const g of GUIDES) {
    expect(g.links.every((l) => webLink(l.url) === l.url), g.id).toBe(true);
    expect(new Set(g.links.map((l) => l.url)).size).toBe(g.links.length);
  }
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
    for (const g of GUIDES) expect(TEXTS[id].guides[g.id].works, g.id).toHaveLength(g.links.length);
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
