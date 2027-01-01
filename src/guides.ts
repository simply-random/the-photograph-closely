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
  /** The photographs of the quiet page, one each time the photographer comes round. They must be ones the app can show, and their words describe them, so change both together. `ratio` is height / width, needed on Instagram and Flickr. */
  quiet: readonly { url: string; ratio?: number }[];
  /** What to look at, in the same order as `works` in the text files. */
  links: Link[];
}

const instagram = (name: string): Link => ({ url: `https://www.instagram.com/${name}/` });
const flickr = (id: number): Link => ({ url: `https://www.flickr.com/photos/hamadahideaki/${id}/` });
/** One photograph in the collection of the Tokyo Photographic Art Museum. `#wrap` starts its page below the site's header. */
const tokyo = (id: number): Link => ({ url: `https://collection.topmuseum.jp/Publish/detailPage/${id}#wrap` });
const MIA = 'https://collections.artsmia.org/art/';
const HOPPEN = 'https://www.michaelhoppengallery.com/artists/';

/** The words for each guide are in `src/text/`. */
export const GUIDES = [
  {
    id: 'moriyama', group: 'street', name: 'Daido Moriyama',
    names: { ja: '森山大道', zh: '森山大道', ko: '모리야마 다이도' },
    quiet: [
      { url: `${MIA}125734/untitled-daido-moriyama` },
      tokyo(61496),
    ],
    links: [tokyo(61496), instagram('daidomoriyamaphotofoundation'), { url: 'https://www.moriyamadaido.com/en/photogallery/' }],
  },
  {
    id: 'araki', group: 'street', name: 'Nobuyoshi Araki',
    names: { ja: '荒木経惟', zh: '荒木经惟', ko: '아라키 노부요시' },
    quiet: [
      { url: 'https://www.clevelandart.org/art/2023.153' },
      tokyo(35835),
    ],
    links: [
      { url: `${HOPPEN}32-nobuyoshi-araki/works/33747-nobuyoshi-araki-flower-rondeau-1997-2020/` },
      { url: 'https://www.moma.org/collection/works/434409', nude: true },
      { url: 'https://www.takaishiigallery.com/en/archives/6063/', nude: true },
    ],
  },
  {
    id: 'hosoe', group: 'street', name: 'Eikoh Hosoe',
    names: { ja: '細江英公', zh: '细江英公', ko: '호소에 에이코' },
    quiet: [
      { url: 'https://collections.artsmia.org/art/126946/kamaitachi-31-hosoe-eikoh' },
      { url: `${MIA}126947/kamaitachi-32-hosoe-eikoh` },
    ],
    links: [
      { url: `${HOPPEN}89-eikoh-hosoe/works/31248-eikoh-hosoe-kamaitachi-39-1968/` },
      { url: `${HOPPEN}89-eikoh-hosoe/works/31224-eikoh-hosoe-ordeal-by-roses-32-1961/`, nude: true },
      { url: `${HOPPEN}89-eikoh-hosoe/`, nude: true },
    ],
  },
  {
    id: 'sugimoto', group: 'street', name: 'Hiroshi Sugimoto',
    names: { ja: '杉本博司', zh: '杉本博司', ko: '스기모토 히로시' },
    quiet: [
      { url: 'https://www.sugimotohiroshi.com/seascapes-1' },
      { url: `${MIA}145307/canton-palace-theater-sugimoto-hiroshi` },
    ],
    links: [
      { url: 'https://www.sugimotohiroshi.com/seascapes-1' },
      { url: 'https://www.sugimotohiroshi.com/new-page-7' },
      { url: 'https://www.sugimotohiroshi.com/new-page-54' },
    ],
  },
  {
    id: 'kawauchi', group: 'everyday', name: 'Rinko Kawauchi',
    names: { ja: '川内倫子', zh: '川内伦子', ko: '가와우치 린코' },
    quiet: [
      { url: 'https://www.instagram.com/p/DhQvpjLGtnH/', ratio: 500 / 375 },
      { url: 'https://www.instagram.com/p/DhQvg-PxeBU/', ratio: 414 / 620 },
    ],
    links: [
      { url: 'https://rinkokawauchi.com/en/works/284/' },
      { url: 'https://rinkokawauchi.com/en/works/194/' },
      instagram('rinkokawauchi'),
    ],
  },
  {
    id: 'hamada', group: 'everyday', name: 'Hideaki Hamada',
    names: { ja: '濱田英明', zh: '滨田英明', ko: '하마다 히데아키' },
    quiet: [
      { url: flickr(12217867746).url, ratio: 835 / 1024 },
      { url: flickr(12199965654).url, ratio: 835 / 1024 },
    ],
    links: [
      flickr(12217867746), flickr(12217268895), flickr(12199965654), flickr(12199963444),
      instagram('hamadahideaki'), { url: 'https://hideakihamada.com/works/' },
    ],
  },
  {
    id: 'kawashima', group: 'everyday', name: 'Kotori Kawashima',
    names: { ja: '川島小鳥', zh: '川岛小鸟', ko: '가와시마 고토리' },
    quiet: [
      { url: 'https://www.instagram.com/p/De0dQM6E1DR/', ratio: 469 / 375 },
      { url: 'https://www.instagram.com/p/De0c8YRzdqp/', ratio: 775 / 620 },
    ],
    links: [{ url: 'https://kawashimakotori.com/works/' }, instagram('kotori_kawashima')],
  },
  {
    id: 'okuyama', group: 'everyday', name: 'Yoshiyuki Okuyama',
    names: { ja: '奥山由之', zh: '奥山由之', ko: '오쿠야마 요시유키' },
    quiet: [
      { url: 'https://y-okuyama.com/photographs/' },
      { url: 'https://y-okuyama.com/photographs/page/2/' },
    ],
    links: [{ url: 'https://y-okuyama.com/photographs/' }, instagram('yoshiyukiokuyama')],
  },
  {
    id: 'ninagawa', group: 'color', name: 'Mika Ninagawa',
    names: { ja: '蜷川実花', zh: '蜷川实花', ko: '니나가와 미카' },
    quiet: [
      { url: 'https://www.tomiokoyamagallery.com/en/exhibitions/ninagawa-jins-ginza-2026/#content' },
      { url: 'https://www.instagram.com/p/DhHVV9rz9ri/', ratio: 822 / 620 },
    ],
    links: [{ url: 'https://mikaninagawa.com/photography/' }, instagram('mikaninagawa.official')],
  },
  {
    id: 'yamamoto', group: 'color', name: 'Masao Yamamoto',
    names: { ja: '山本昌男', zh: '山本昌男', ko: '야마모토 마사오' },
    quiet: [
      { url: 'https://www.instagram.com/p/DdleMiwEkgS/', ratio: 250 / 375 },
      { url: 'https://www.instagram.com/p/DdbHlB3kvvd/', ratio: 413 / 620 },
    ],
    links: [{ url: 'https://www.yanceyrichardson.com/artists/yamamoto-masao' }, instagram('yamamotomasao3009')],
  },
  {
    id: 'ueda', group: 'street', name: 'Shoji Ueda',
    names: { ja: '植田正治', zh: '植田正治', ko: '우에다 쇼지' },
    quiet: [
      { url: tokyo(35930).url },
      tokyo(23082),
    ],
    links: [tokyo(35930), tokyo(48714), tokyo(35920)],
  },
  {
    id: 'tomatsu', group: 'street', name: 'Shomei Tomatsu',
    names: { ja: '東松照明', zh: '东松照明', ko: '도마쓰 쇼메이' },
    quiet: [
      { url: `${MIA}116116/atomic-bomb-damage-shomei-tomatsu` },
      { url: `${MIA}125737/protest-1-shomei-tomatsu` },
    ],
    links: [{ url: `${MIA}125737/protest-1-shomei-tomatsu` }, { url: `${MIA}116117/protest-2-shomei-tomatsu` }],
  },
  {
    id: 'fukase', group: 'street', name: 'Masahisa Fukase',
    names: { ja: '深瀬昌久', zh: '深濑昌久', ko: '후카세 마사히사' },
    quiet: [
      { url: 'https://www.instagram.com/p/DaC4yAynJ5o/', ratio: 411 / 620 },
      tokyo(15050),
    ],
    links: [tokyo(15050), { url: 'https://masahisafukase.com/ravens-5-1979/' }, tokyo(40636)],
  },
  {
    id: 'domon', group: 'everyday', name: 'Ken Domon',
    names: { ja: '土門拳', zh: '土门拳', ko: '도몬 겐' },
    quiet: [
      { url: tokyo(27970).url },
      tokyo(2253),
    ],
    links: [tokyo(40642), tokyo(15058)],
  },
  {
    id: 'ishiuchi', group: 'everyday', name: 'Miyako Ishiuchi',
    names: { ja: '石内都', zh: '石内都', ko: '이시우치 미야코' },
    quiet: [
      { url: tokyo(70297).url },
      tokyo(70300),
    ],
    links: [tokyo(45512), tokyo(50262)],
  },
  {
    id: 'hatakeyama', group: 'color', name: 'Naoya Hatakeyama',
    names: { ja: '畠山直哉', zh: '畠山直哉', ko: '하타케야마 나오야' },
    quiet: [
      { url: `${MIA}126741/2011-5-1-yonesaki-cho-naoya-hatakeyama` },
      { url: `${MIA}126743/2012-2-25-takata-matsubara-naoya-hatakeyama` },
    ],
    links: [
      { url: `${MIA}126747/2012-8-5-kensen-cho-naoya-hatakeyama` },
      { url: 'https://www.takaishiigallery.com/en/archives/5925/' },
    ],
  },
  {
    id: 'shiga', group: 'color', name: 'Lieko Shiga',
    names: { ja: '志賀理江子', zh: '志贺理江子', ko: '시가 리에코' },
    quiet: [
      { url: 'https://www.instagram.com/p/DhponWLk1r5/', ratio: 1 },
      tokyo(8690),
    ],
    links: [tokyo(8690), tokyo(34284), { url: 'https://www.liekoshiga.com/works', nude: true }, instagram('liekoshiga_studio')],
  },
] as const satisfies readonly Guide[];

export type GuideId = (typeof GUIDES)[number]['id'];
export const GROUPS: readonly GroupId[] = ['street', 'everyday', 'color'];

/** One photographer a day, in turn. Neighbors come from different groups, so two days running never feel alike. */
export const DAYS: readonly GuideId[] = [
  'moriyama', 'kawauchi', 'ninagawa', 'ueda', 'hamada', 'fukase', 'ishiuchi', 'yamamoto', 'araki',
  'domon', 'sugimoto', 'kawashima', 'shiga', 'tomatsu', 'okuyama', 'hosoe', 'hatakeyama',
];
const dayOf = (date: Date): number => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
/** Whose day it is. The day changes at midnight where the reader is, and is the same for everyone on that date. */
export const guideFor = (date: Date): (typeof GUIDES)[number] => GUIDES.find((g) => g.id === DAYS[dayOf(date) % DAYS.length])!;
/** Which of a guide's quiet photographs to show. It changes once everyone has had a day, so a photographer comes back with a new one. */
export const turnFor = (guide: Guide, date: Date): number => Math.floor(dayOf(date) / DAYS.length) % guide.quiet.length;

/** The name to show large, and the other way of writing it to show beside it. */
export const namesIn = (guide: Guide, language: Language): [string, string] =>
  language === 'ja' || language === 'zh' || language === 'ko'
    ? [guide.names[language], guide.name]
    : [guide.name, guide.names.ja];
