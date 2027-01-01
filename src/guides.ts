import type { Language } from './i18n';

/** A photo, a feed or a page to look at. Shown in the app when its site allows that, otherwise opened there. */
export interface Link {
  url: string;
  /** The page includes nude pictures, so say so before opening it. */
  nude?: boolean;
}
export type GroupId = 'street' | 'everyday' | 'color';
export interface Guide {
  id: string;
  group: GroupId;
  name: string;
  /** How the name is written where these languages are read. Everyone else also sees the Japanese one, which finds more in a search. */
  names: { ja: string; zh: string; ko: string };
  /** The one photograph on the quiet page. It must be one the app can show, and its words describe it, so change both together. `ratio` is height / width, needed on Instagram and Flickr. */
  quiet: { url: string; ratio?: number };
  /** What to look at, in the same order as `works` in the text files. */
  links: Link[];
}

const instagram = (name: string): Link => ({ url: `https://www.instagram.com/${name}/` });
const flickr = (id: number): Link => ({ url: `https://www.flickr.com/photos/hamadahideaki/${id}/` });
const HOPPEN = 'https://www.michaelhoppengallery.com/artists/';

/** The words for each guide are in `src/text/`. */
export const GUIDES = [
  {
    id: 'moriyama', group: 'street', name: 'Daido Moriyama',
    names: { ja: '森山大道', zh: '森山大道', ko: '모리야마 다이도' },
    quiet: { url: 'https://collection.topmuseum.jp/Publish/detailPage/61496' },
    links: [instagram('daidomoriyamaphotofoundation'), { url: 'https://www.moriyamadaido.com/en/photogallery/' }],
  },
  {
    id: 'araki', group: 'street', name: 'Nobuyoshi Araki',
    names: { ja: '荒木経惟', zh: '荒木经惟', ko: '아라키 노부요시' },
    quiet: { url: 'https://www.sfmoma.org/artwork/2016.489/' },
    links: [
      { url: `${HOPPEN}32-nobuyoshi-araki/works/33747-nobuyoshi-araki-flower-rondeau-1997-2020/` },
      { url: 'https://www.moma.org/collection/works/434409', nude: true },
      { url: 'https://www.takaishiigallery.com/en/archives/6063/', nude: true },
    ],
  },
  {
    id: 'hosoe', group: 'street', name: 'Eikoh Hosoe',
    names: { ja: '細江英公', zh: '细江英公', ko: '호소에 에이코' },
    quiet: { url: 'https://collections.artsmia.org/art/126946/kamaitachi-31-hosoe-eikoh' },
    links: [
      { url: `${HOPPEN}89-eikoh-hosoe/works/31248-eikoh-hosoe-kamaitachi-39-1968/` },
      { url: `${HOPPEN}89-eikoh-hosoe/works/31224-eikoh-hosoe-ordeal-by-roses-32-1961/`, nude: true },
      { url: `${HOPPEN}89-eikoh-hosoe/`, nude: true },
    ],
  },
  {
    id: 'sugimoto', group: 'street', name: 'Hiroshi Sugimoto',
    names: { ja: '杉本博司', zh: '杉本博司', ko: '스기모토 히로시' },
    quiet: { url: 'https://www.sugimotohiroshi.com/seascapes-1' },
    links: [
      { url: 'https://www.sugimotohiroshi.com/seascapes-1' },
      { url: 'https://www.sugimotohiroshi.com/new-page-7' },
      { url: 'https://www.sugimotohiroshi.com/new-page-54' },
    ],
  },
  {
    id: 'kawauchi', group: 'everyday', name: 'Rinko Kawauchi',
    names: { ja: '川内倫子', zh: '川内伦子', ko: '가와우치 린코' },
    quiet: { url: 'https://www.instagram.com/p/DhQvpjLGtnH/', ratio: 500 / 375 },
    links: [
      { url: 'https://rinkokawauchi.com/en/works/284/' },
      { url: 'https://rinkokawauchi.com/en/works/194/' },
      instagram('rinkokawauchi'),
    ],
  },
  {
    id: 'hamada', group: 'everyday', name: 'Hideaki Hamada',
    names: { ja: '濱田英明', zh: '滨田英明', ko: '하마다 히데아키' },
    quiet: { url: flickr(12217867746).url, ratio: 835 / 1024 },
    links: [
      flickr(12217867746), flickr(12217268895), flickr(12199965654), flickr(12199963444),
      instagram('hamadahideaki'), { url: 'https://hideakihamada.com/works/' },
    ],
  },
  {
    id: 'kawashima', group: 'everyday', name: 'Kotori Kawashima',
    names: { ja: '川島小鳥', zh: '川岛小鸟', ko: '가와시마 고토리' },
    quiet: { url: 'https://www.instagram.com/p/De0dQM6E1DR/', ratio: 469 / 375 },
    links: [{ url: 'https://kawashimakotori.com/works/' }, instagram('kotori_kawashima')],
  },
  {
    id: 'okuyama', group: 'everyday', name: 'Yoshiyuki Okuyama',
    names: { ja: '奥山由之', zh: '奥山由之', ko: '오쿠야마 요시유키' },
    quiet: { url: 'https://y-okuyama.com/photographs/' },
    links: [{ url: 'https://y-okuyama.com/photographs/' }, instagram('yoshiyukiokuyama')],
  },
  {
    id: 'ninagawa', group: 'color', name: 'Mika Ninagawa',
    names: { ja: '蜷川実花', zh: '蜷川实花', ko: '니나가와 미카' },
    quiet: { url: 'https://mikaninagawa.com/photodetail/#9' },
    links: [{ url: 'https://mikaninagawa.com/photography/' }, instagram('mikaninagawa.official')],
  },
  {
    id: 'yamamoto', group: 'color', name: 'Masao Yamamoto',
    names: { ja: '山本昌男', zh: '山本昌男', ko: '야마모토 마사오' },
    quiet: { url: 'https://www.instagram.com/p/DdleMiwEkgS/', ratio: 250 / 375 },
    links: [{ url: 'https://www.yanceyrichardson.com/artists/yamamoto-masao' }, instagram('yamamotomasao3009')],
  },
] as const satisfies readonly Guide[];

export type GuideId = (typeof GUIDES)[number]['id'];
export const GROUPS: readonly GroupId[] = ['street', 'everyday', 'color'];

/** One photographer a day, in turn. Neighbors come from different groups, so two days running never feel alike. */
export const DAYS: readonly GuideId[] = [
  'moriyama', 'kawauchi', 'ninagawa', 'sugimoto', 'hamada', 'araki', 'kawashima', 'yamamoto', 'hosoe', 'okuyama',
];
/** Whose day it is. The day changes at midnight where the reader is, and is the same for everyone on that date. */
export function guideFor(date: Date): (typeof GUIDES)[number] {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
  return GUIDES.find((g) => g.id === DAYS[day % DAYS.length])!;
}

/** The name to show large, and the other way of writing it to show beside it. */
export const namesIn = (guide: Guide, language: Language): [string, string] =>
  language === 'ja' || language === 'zh' || language === 'ko'
    ? [guide.names[language], guide.name]
    : [guide.name, guide.names.ja];
