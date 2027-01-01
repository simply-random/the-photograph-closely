export type Site = 'Instagram' | 'Flickr';
export interface Embed {
  site: Site;
  src: string;
  kind: 'feed' | 'post' | 'photo';
}

/** A web address, or null. Only ordinary web links are allowed, never scripts or files. */
export function webLink(text: string): string | null {
  const s = text.trim();
  if (!s || /\s/.test(s)) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) ? s : `https://${s}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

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
  return null;
}
