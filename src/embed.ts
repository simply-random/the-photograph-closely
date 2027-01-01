/** Instagram, Flickr or the address of another site. */
export type Site = string;
export interface Embed {
  site: Site;
  src: string;
  /** A page is the site's whole page, scrolled inside the app. */
  kind: 'feed' | 'post' | 'photo' | 'page';
}

/** Museums, galleries and photographers whose pages can be shown in a frame. Many sites forbid it, so try a page before adding its site. */
const PAGES = new Set([
  'clevelandart.org', 'collection.topmuseum.jp', 'collections.artsmia.org', 'hideakihamada.com', 'kawashimakotori.com', 'liekoshiga.com',
  'masahisafukase.com', 'michaelhoppengallery.com', 'mikaninagawa.com', 'moriyamadaido.com', 'rinkokawauchi.com', 'sugimotohiroshi.com', 'takaishiigallery.com',
  'tomiokoyamagallery.com', 'y-okuyama.com',
]);

const host = (url: URL): string => url.hostname.replace(/^(www|m)\./, '');

/** Short name of the site a link goes to. */
export const siteOf = (link: string): string => host(new URL(link));

const NOT_PEOPLE = new Set(['explore', 'accounts', 'stories', 'direct', 'about', 'legal', 'developer', 'reels', 'web', 'share']);

/** The site's own frame for a link, or null when it can only be opened there. */
export function embedFor(link: string): Embed | null {
  const url = new URL(link);
  const parts = url.pathname.split('/').filter(Boolean);
  if (host(url) === 'instagram.com') {
    // Posts can also be written as /name/p/code.
    const at = parts.findIndex((p) => p === 'p' || p === 'reel' || p === 'tv');
    const code = parts[at + 1];
    if (at >= 0) {
      return at <= 1 && /^[\w-]+$/.test(code ?? '')
        ? { site: 'Instagram', kind: 'post', src: `https://www.instagram.com/p/${code}/embed/` }
        : null;
    }
    // The frame stays empty unless the name is in lower case.
    const name = parts[0]?.toLowerCase();
    if (parts.length === 1 && /^[\w.]{1,30}$/.test(name) && !NOT_PEOPLE.has(name))
      return { site: 'Instagram', kind: 'feed', src: `https://www.instagram.com/${name}/embed/` };
  }
  if (host(url) === 'flickr.com' && parts[0] === 'photos' && /^[\w@-]+$/.test(parts[1] ?? '') && /^\d+$/.test(parts[2] ?? ''))
    return { site: 'Flickr', kind: 'photo', src: `https://www.flickr.com/photos/${parts[1]}/${parts[2]}/player/` };
  if (url.protocol === 'https:' && PAGES.has(host(url))) return { site: host(url), kind: 'page', src: link };
  return null;
}
