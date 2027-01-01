/**
 * Our own pictures of how each photographer sees, standing in for photos that are not ours to use.
 * They borrow light, grain and distance, never the composition of a real photograph.
 */
export function Drawing({ id }: { id: string }) {
  return (
    <svg className="drawing" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {SKETCHES[id]}
    </svg>
  );
}

type Point = [x: number, y: number];
type Joint = [x: number, y: number, radius: number];

/** The same "random" numbers every time, so a drawing never changes. */
function dice(seed: number) {
  return (from = 0, to = 1) => {
    seed = (seed * 16807) % 2147483647;
    return from + ((seed - 1) / 2147483646) * (to - from);
  };
}
const times = <T,>(n: number, make: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(i));
const n1 = (n: number) => Math.round(n * 10) / 10;

/** An arm, a leg or a body: thick and thin along the joints. */
const limb = (...joints: Joint[]) =>
  joints
    .slice(1)
    .map(([x2, y2, r2], i) => {
      const [x1, y1, r1] = joints[i];
      const d = Math.hypot(x2 - x1, y2 - y1);
      const nx = (y1 - y2) / d;
      const ny = (x2 - x1) / d;
      const at = (x: number, y: number, r: number) => `${n1(x + nx * r)} ${n1(y + ny * r)}`;
      return `M${at(x1, y1, r1)}L${at(x2, y2, r2)}A${r2} ${r2} 0 0 0 ${at(x2, y2, -r2)}L${at(x1, y1, -r1)}A${r1} ${r1} 0 0 0 ${at(x1, y1, r1)}z`;
    })
    .join('');

const ball = (x: number, y: number, r: number) => `M${n1(x - r)} ${n1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** Many fine lines between two curves, like cloth or hair. */
const strands = (n: number, a: Point[], b: Point[]) =>
  times(n, (i) => {
    const p = a.map(([x, y], k) => `${n1(x + ((b[k][0] - x) * i) / (n - 1))} ${n1(y + ((b[k][1] - y) * i) / (n - 1))}`);
    return `M${p[0]}C${p.slice(1).join(' ')}`;
  }).join('');

const all = 'M-20-20h340v240H-20z';

/** Film grain or paper, over the whole picture. */
const grain = (id: string, size: number, strength: number, opacity: number) => (
  <>
    <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={size} numOctaves="2" seed="4" />
      <feColorMatrix values={`${strength} 0 0 0 ${0.5 - strength / 2}  ${strength} 0 0 0 ${0.5 - strength / 2}  ${strength} 0 0 0 ${0.5 - strength / 2}  0 0 0 0 1`} />
    </filter>
    <path d={all} filter={`url(#${id}-grain)`} opacity={opacity} style={{ mixBlendMode: 'overlay' }} />
  </>
);
const blur = (id: string, x: number, y = x) => (
  <filter id={id} x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation={`${x} ${y}`} />
  </filter>
);
const fade = (id: string, ...stops: [at: number, color: string, opacity?: number][]) => (
  <linearGradient id={id} x2="0" y2="1">
    {stops.map(([at, color, opacity]) => (
      <stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />
    ))}
  </linearGradient>
);
const glow = (id: string, ...stops: [at: number, color: string, opacity?: number][]) => (
  <radialGradient id={id}>
    {stops.map(([at, color, opacity]) => (
      <stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />
    ))}
  </radialGradient>
);

/* Moriyama: an alley that runs to one blown-out light. */
const END: Point = [192, 84];
/** A flat shape on a wall, drawn toward the end of the alley. */
const onWall = (x1: number, x2: number, top: number, bottom: number) => {
  const y = (x: number, slope: number) => n1(END[1] + slope * Math.abs(x - END[0]));
  return `M${x1} ${y(x1, top)}L${x2} ${y(x2, top)}V${y(x2, bottom)}L${x1} ${y(x1, bottom)}z`;
};

/* Araki: petals with veins, each lit from the heart of the flower. */
const PETAL = 'M0 0C-34-22-50-66-30-104C-18-122-6-116 2-126C12-114 26-118 36-98C50-62 32-20 0 0z';
const VEINS = strands(9, [[0, -4], [-30, -34], [-40, -70], [-25, -102]], [[0, -4], [30, -34], [42, -66], [30, -98]]);
const petal = (angle: number, scale: number, fill: string) => (
  <g key={angle} transform={`translate(150 104) rotate(${angle}) scale(${scale})`}>
    <path d={PETAL} fill="#1c0210" opacity=".45" transform="translate(5 5)" />
    <path d={PETAL} fill={`url(#${fill})`} />
    <path d={VEINS} fill="none" stroke="#7d0a35" strokeWidth=".7" opacity=".5" />
  </g>
);

/* Hosoe: a leap across a paper moon. */
const LEAP =
  limb([146, 64, 7.5], [147, 74, 8], [151, 86, 6], [158, 100, 8.2]) +
  limb([141, 62, 4.4], [129, 61, 4], [118, 55, 3.3], [107, 42, 2.8], [100, 31, 1.9], [97, 23, 1.3]) +
  limb([150, 62, 4.4], [163, 65, 4], [176, 64, 3.3], [190, 56, 2.8], [202, 47, 1.9], [211, 42, 1.3]) +
  limb([155, 101, 8.2], [140, 106, 7.6], [126, 114, 5.2], [119, 128, 5], [108, 145, 2.8], [98, 158, 1.3]) +
  limb([160, 100, 8.2], [177, 101, 7.6], [194, 106, 5.2], [208, 111, 4.6], [222, 118, 2.6], [233, 119, 1.2]) +
  limb([145, 61, 3.4], [140, 52, 3]) +
  ball(136.5, 45, 7.6) +
  ball(143.5, 37.5, 3.8);
const CLOTH = strands(30, [[210, 42], [262, 0], [250, 96], [330, 70]], [[210, 42], [214, 116], [262, 150], [322, 212]]);
const CLOTH2 = strands(20, [[97, 24], [52, 4], [58, 74], [-20, 30]], [[97, 24], [88, 92], [36, 88], [-20, 134]]);

/* Kawauchi: dew along one blade of grass. */
const drop = (x: number, y: number, r: number) => (
  <g key={x} transform={`translate(${x} ${y}) scale(${r / 20})`}>
    <ellipse cy="21" rx="15" ry="5" fill="#fff" opacity=".5" filter="url(#kw-soft)" />
    <circle r="20" fill="url(#kw-drop)" />
    <path d="M-17 5C-8-3 7-4 17 4C15 14 8 19 0 19S-15 14-17 5z" fill="#fff" opacity=".6" filter="url(#kw-soft)" />
    <circle r="19.4" fill="none" stroke="#4e8f86" strokeWidth=".8" opacity=".5" />
    <ellipse cx="-7" cy="-10" rx="5" ry="3.2" transform="rotate(-35 -7 -10)" fill="#fff" />
    <circle cx="8" cy="11" r="1.6" fill="#fff" />
  </g>
);

/* Hamada: two children far away, in a lot of air. */
const TALL =
  limb([0, -22, 2.6], [0.5, -13, 2.5]) +
  limb([0, -12, 2], [4, -7, 1.5], [3, 0, 1]) +
  limb([0, -12, 2], [-4, -6, 1.5], [-9, -4, 1]) +
  limb([1, -22, 1.2], [6, -18, 1], [10, -19, 0.8]) +
  limb([-1, -22, 1.2], [-6, -18, 1], [-9, -15, 0.8]);
const SMALL =
  limb([0, -16, 2], [-1, -12, 3], [-1, -8, 4]) +
  limb([0, -8, 1.3], [3, -4, 1.1], [2, 0, 0.8]) +
  limb([-2, -8, 1.3], [-4, -4, 1.1], [-8, -3, 0.8]) +
  limb([1, -16, 1], [5, -20, 0.8], [7, -24, 0.7]) +
  limb([-1, -16, 1], [-5, -16, 0.8], [-9, -18, 0.7]);
const meadow = (() => {
  const r = dice(11);
  return times(210, () => {
    const y = r(0, 1) ** 1.5 * 62 + 142;
    const h = (y - 132) * 0.16;
    return `M${n1(r(-5, 305))} ${n1(y)}q${n1(r(-1, 2))} ${n1(-h / 2)} ${n1(r(0, 4))} ${n1(-h)}`;
  }).join('');
})();

/* Okuyama: long hair lifted by the wind. */
const LOCKS =
  'M124 61C106 50 84 56 68 70C54 82 40 80 24 70C32 88 48 96 62 92C50 102 34 102 16 96C30 114 52 116 68 108C60 120 48 124 34 124C54 136 78 132 92 120L104 128z' +
  'M92 62C74 58 62 64 48 60C60 70 76 70 90 66zM84 118C74 132 62 138 50 140C68 144 84 136 94 122z';

/* Ninagawa: flowers at three distances, and fish with veils for tails. */
const flower = (x: number, y: number, size: number, turn: number, color: string) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    {times(8, (i) => (
      <path key={i} d="M0 0C-13-9-14-27-4-34Q0-30 4-34C14-27 13-9 0 0z" transform={`rotate(${i * 45})`} fill={`url(#ni-${color})`} stroke="#000" strokeOpacity=".18" strokeWidth=".6" />
    ))}
    {times(8, (i) => (
      <path key={i} d="M0 0C-8-5-8-16 0-21C8-16 8-5 0 0z" transform={`rotate(${i * 45 + 22})`} fill={`url(#ni-${color})`} />
    ))}
    <circle r="5" fill="#ffe34d" />
    <circle r="2.4" fill="#ff7a00" />
  </g>
);
const fish = (x: number, y: number, size: number, turn: number, flip = 1) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size * flip} ${size})`}>
    <g fill="url(#ni-veil)">
      <path d="M24-2C48-36 84-44 104-28C88-22 92-8 78-6C96 2 98 22 84 40C72 22 48 24 24 4z" />
      <path d="M24 0C50-18 76-20 94-8C74-4 74 10 60 12C66 22 60 34 50 40C46 22 34 14 24 4z" />
      <path d="M-12-15C-8-36 14-42 30-34C20-28 22-18 16-10z" />
      <path d="M-10 14C-8 30 4 38 14 36C10 28 12 20 8 12z" />
    </g>
    <path d={strands(12, [[26, -1], [50, -26], [76, -36], [100, -28]], [[26, 3], [46, 18], [66, 18], [83, 36]])} fill="none" stroke="#fff" strokeWidth=".6" opacity=".55" />
    <path d="M-40 1C-34-15-14-22 6-17C20-13 28-5 32 1C26 9 14 17-2 18C-20 19-36 13-40 1z" fill="url(#ni-fish)" />
    <path d={times(4, (i) => times(5 - (i % 2), (k) => `M${-14 + k * 8 + (i % 2) * 4} ${-9 + i * 6}q5 3 0 6`).join('')).join('')} fill="none" stroke="#ffd9a0" strokeWidth=".9" opacity=".7" />
    <path d="M-21-13q7 13 0 27" fill="none" stroke="#9c0d00" strokeWidth="1" opacity=".6" />
    <circle cx="-29" cy="-3" r="4" fill="#fff" />
    <circle cx="-29.6" cy="-3" r="2.3" fill="#111" />
  </g>
);

/* Yamamoto: each small print holds a picture of its own, drawn in a 40 by 30 space. */
const PRINTS: [x: number, y: number, size: number, turn: number, tone: string, picture: React.ReactNode][] = [
  // A mountain.
  [34, 40, 1.25, -4, '#d3c09b', <path d="M0 24L12 13l4 3 7-10 6 8 3-2 8 10v8H0z" fill="#5d4d38" />],
  // The moon over water.
  [112, 26, 0.85, 3, '#54462f', <><circle cx="25" cy="10" r="4.5" fill="#efe3c6" /><path d="M0 20h40M19 23h13M21 26h8" stroke="#cdb98f" strokeWidth=".9" /></>],
  // A bird.
  [176, 44, 1.5, -2, '#dccdae', <path d="M8 9Q15 7 19 14Q25 5 35 6Q27 10 23 17Q20 21 15 19Q17 16 15 14Q12 10 8 9z" fill="#3a2f22" />],
  // A bare tree.
  [66, 112, 1.1, 5, '#cbb68d', <><path d="M0 25q20-3 40 0v5H0z" fill="#7a6748" /><path d="M20 26V13M20 18l-7-8M20 15l6-9M15 12l-6 0M24 9l6-2M20 13l-2-8M13 10V5" fill="none" stroke="#3a2f22" strokeWidth="1.1" strokeLinecap="round" /></>],
  // Two stones.
  [138, 124, 0.95, -6, '#e2d5b8', <><ellipse cx="20" cy="22" rx="10" ry="4.5" fill="#4b3e2c" /><ellipse cx="21" cy="14.5" rx="5.5" ry="3.4" fill="#7c6a4c" /></>],
  // A wave.
  [206, 116, 1.15, 4, '#8b7652', <path d="M0 20Q9 5 21 8Q28 11 23 16Q20 12 16 16Q14 22 40 21v9H0z" fill="#ece0c4" />],
];

/* Ueda: a few people on bare sand, each with a shadow and a job. Drawn standing at 0, 0. */
const GENT =
  limb([0, -46, 5], [0, -34, 5.5], [0, -22, 5]) + limb([-2, -24, 3], [-3, -12, 2.5], [-4, 0, 2]) + limb([2, -24, 3], [4, -12, 2.5], [5, 0, 2]) +
  limb([4, -45, 2.2], [10, -36, 2], [15, -28, 1.5]) + limb([-4, -45, 2.2], [-9, -36, 2], [-8, -27, 1.5]) + ball(0, -56, 4.6) + 'M-9-58v1.6H9V-58zM-5-58h10v-6q-5-3-10 0z';
const JUMPER =
  limb([0, -40, 3.6], [0, -31, 4], [0, -24, 3.6]) + limb([-1, -24, 2.4], [-9, -20, 2], [-14, -27, 1.4]) + limb([1, -24, 2.4], [10, -21, 2], [17, -15, 1.4]) +
  limb([3, -39, 1.7], [10, -46, 1.5], [15, -54, 1.1]) + limb([-3, -39, 1.7], [-10, -45, 1.5], [-16, -51, 1.1]) + ball(0, -48.5, 4.2);
const LADY =
  limb([0, -45, 4], [0, -36, 3.6]) + 'M-3.6-37L-11-10h22L3.6-37z' + limb([-3, -12, 1.8], [-3, 0, 1.4]) + limb([3, -12, 1.8], [3, 0, 1.4]) +
  limb([3, -44, 1.9], [10, -42, 1.7], [12, -52, 1.3]) + limb([-3, -44, 1.9], [-7, -34, 1.7], [-5, -25, 1.3]) + ball(0, -54, 4.3) +
  'M11.5-86h1.2v36h-1.2zM-12-72Q12-102 36-72Q32-76 28-72Q24-76 20-72Q16-76 12-72Q8-76 4-72Q0-76-4-72Q-8-76-12-72z';
const CHAIR = 'M-9-34h2.4V0h-2.4zM6-17h2.4V0H6zM-9-19H8.4v3H-9zM-9-34h3v3h-3z';
const onSand = (x: number, y: number, shape: string, lift = 0) => (
  <g key={x} transform={`translate(${x} ${y})`}>
    <path d={shape} transform={`translate(${lift * 1.4} ${lift * 0.3}) skewX(-64) scale(1 -.36)`} fill="#3c3a36" opacity=".38" filter="url(#ue-soft)" />
    <path d={shape} transform={`translate(0 ${-lift})`} fill="#171614" />
  </g>
);

/* Domon: a spinning top on ground that children have drawn on. */
const CHALK =
  'M30 196L74 96h58l8 100M66 114h67M57 134h78M48 158h89M97 114l-1 20M93 158l-3 38' +
  'M196 66a17 17 0 1 0 .1 0M190 78v3M202 78v3M188 88q8 8 17 0M196 60V48M214 70l9-7M178 70l-9-7M217 86l11 2M175 86l-11 2' +
  'M20 40q14-14 28 0t28 0t28 0';

/* Tomatsu: an aircraft over the roofs, and somebody's washing. */
const JET =
  'M150-4C158-4 163 8 164 24L166 42L292 92V104L168 84L164 112L190 130V137L150 128L110 137V130L136 112L132 84L8 104V92L134 42L136 24C137 8 142-4 150-4z' +
  'M68 62h13v24H68zM96 51h13v24H96zM191 51h13v24h-13zM219 62h13v24h-13z';
const WASHING =
  'M30 158l22 2-1 25-20-1zM60 160l9 1 3 6 5-5 9 1 6 9-6 4-2-3-1 17-18-1-1-17-3 3-5-5zM104 163l17 1 2 24-7 0-2-16-4 16-7 0zM140 165l26 0-1 20-25 0zM182 164l19-1 1 27-19 0zM216 162l8-1 5 5 4-6 9-1 5 9-6 4-2-3 1 16-18 1-1-16-3 3-5-5z';

/* Fukase: ravens in a winter tree. */
const PERCHED = 'M-10 7C-12-1-7-8 0-9C1-14 7-16 11-13L18-10L11-9C10-3 7 4 1 7L-3 9L-17 17L-13 9z';
const FLYING = 'M-2 2C-8-7-18-11-30-9C-22-6-20-3-17-1L-12 1L-9 4L-4 5L-9 13L0 8L8 6L13 4L8 1C14-6 22-9 33-5C25-14 12-14 4-3z';
const branches = (() => {
  const r = dice(23);
  const out: string[] = [];
  const grow = (x: number, y: number, angle: number, length: number, width: number) => {
    const [x2, y2] = [x + Math.cos(angle) * length, y + Math.sin(angle) * length];
    out.push(limb([x, y, width], [x2, y2, width * 0.66]));
    if (length < 9) return;
    for (const side of [-1, 1]) grow(x2, y2, angle + side * r(0.2, 0.62), length * r(0.66, 0.84), width * 0.62);
  };
  grow(226, 214, -1.75, 52, 6);
  return out.join('');
})();

/* Ishiuchi: an old glove, with light coming through it. */
const GLOVE =
  'M118 206C121 180 121 164 114 146C106 130 92 116 84 104C78 95 88 87 96 94C106 103 114 112 122 117C121 96 114 66 112 44C111 33 123 31 126 42C130 62 134 84 138 98C138 76 137 48 139 27C140 16 152 16 153 27C154 50 154 76 155 98C159 80 163 56 168 38C171 28 182 31 180 42C177 64 173 86 171 106C176 94 183 80 190 70C196 62 205 68 201 77C193 96 186 118 182 138C177 162 178 184 182 206z';

/* Hatakeyama: a blast in a quarry. */
const BLAST: Point = [172, 120];
const rubble = (() => {
  const r = dice(31);
  return times(170, () => {
    const angle = -Math.PI / 2 + r(-1.25, 1.25);
    const far = r(0, 1) ** 1.3;
    const reach = 18 + far * 135;
    const size = r(0.8, 5.4) * (1.1 - far * 0.55);
    const [x, y] = [BLAST[0] + Math.cos(angle) * reach, BLAST[1] + 12 + Math.sin(angle) * reach * 0.86];
    const corners = times(5, (k) => {
      const a = k * 1.257 + r(-0.35, 0.35);
      return `${n1(x + Math.cos(a) * size * r(0.7, 1.2))} ${n1(y + Math.sin(a) * size * r(0.6, 1.1))}`;
    });
    return { d: `M${corners.join('L')}z`, tone: ['#f4ead9', '#c9b699', '#8d7860', '#5b4a3b'][Math.floor(r(0, 4))] };
  });
})();

/* Shiga: a spiral of lit stones on a beach at night. */
const spiral = (() => {
  const r = dice(5);
  return times(46, (i) => {
    const angle = i * 0.36 + 0.6;
    const reach = 10 + i * 2.75;
    const y = 128 + Math.sin(angle) * reach * 0.4;
    return { x: n1(150 + Math.cos(angle) * reach), y: n1(y), size: n1((1.6 + (y - 70) * 0.042) * r(0.8, 1.25)), turn: Math.round(r(-25, 25)) };
  }).sort((a, b) => a.y - b.y);
})();

const SKETCHES: Record<string, React.ReactNode> = {
  moriyama: (
    <>
      {blur('mo-light', 9)}
      {blur('mo-move', 1.3, 0.3)}
      {blur('mo-wet', 2, 7)}
      {fade('mo-road', [0, '#fff'], [0.3, '#777'], [1, '#0a0a0a'])}
      <path fill="#050505" d={all} />
      <g transform="rotate(-9 150 100)">
        <path fill="url(#mo-road)" d="M186 92h12L350 270H-30z" />
        <path fill="#fff" d="M160 34h56v76h-56z" filter="url(#mo-light)" />
        <path fill="#0b0b0b" d="M-60-90L172 46v52L-60 262zM360-90L212 52v48l148 126z" />
        <g fill="#f4f4f4">
          <path d={onWall(40, 88, -0.62, -0.2)} />
          <path d={onWall(112, 130, -0.7, 0.02)} />
          <path d={onWall(262, 312, -0.5, -0.12)} />
        </g>
        <g fill="#6d6d6d">
          <path d={onWall(-30, 30, -0.44, 0.3)} />
          <path d={onWall(96, 108, -0.3, 0.3)} />
          <path d={onWall(138, 150, -0.5, 0.25)} />
          <path d={onWall(232, 250, -0.6, 0.35)} />
          <path d={onWall(276, 330, 0, 0.42)} />
        </g>
        <path d={`${onWall(46, 82, -0.5, -0.46)}${onWall(46, 72, -0.4, -0.36)}${onWall(46, 80, -0.3, -0.27)}${onWall(268, 304, -0.38, -0.33)}${onWall(268, 292, -0.26, -0.21)}`} />
        <path d="M-20-6Q120 50 330-30M-20-20Q130 34 330-14" fill="none" stroke="#000" strokeWidth="1.6" />
        <g fill="#fff" filter="url(#mo-wet)" opacity=".8">
          <path d="M180 104h22l12 90h-44zM92 150h16l-6 50H78zM254 150h14l22 50h-22z" />
        </g>
        <path d="M172 146h20l-6 70h-62z" opacity=".92" />
        <g filter="url(#mo-move)">
          <path d={`${ball(189, 68, 6)}${limb([189, 79, 7], [188, 92, 7.5], [186, 116, 11])}${limb([183, 116, 4], [179, 132, 3.4], [172, 147, 2.8])}${limb([190, 116, 4], [193, 132, 3.4], [191, 148, 2.8])}${limb([182, 80, 3.6], [175, 94, 3.2], [177, 106, 2.5])}${limb([196, 80, 3.6], [202, 94, 3.2], [199, 105, 2.5])}`} />
        </g>
      </g>
      {grain('mo', 0.85, 3.4, 0.75)}
    </>
  ),
  araki: (
    <>
      {glow('ar-back', [0, '#5b0a2c'], [1, '#0b0207'])}
      <linearGradient id="ar-out" x1="0" x2="0" y1="1" y2="0">
        <stop stopColor="#4d0222" />
        <stop offset=".45" stopColor="#c3114f" />
        <stop offset="1" stopColor="#f58aa6" />
      </linearGradient>
      <linearGradient id="ar-in" x1="0" x2="0" y1="1" y2="0">
        <stop stopColor="#6d0329" />
        <stop offset=".5" stopColor="#e2305f" />
        <stop offset="1" stopColor="#ffd0d3" />
      </linearGradient>
      {blur('ar-dark', 7)}
      <path fill="url(#ar-back)" d={all} />
      {[18, 84, 139, 205, 262, 322].map((a) => petal(a, 1.5, 'ar-out'))}
      {[-8, 50, 112, 170, 232, 292].map((a) => petal(a, 0.92, 'ar-in'))}
      <circle cx="150" cy="104" r="22" fill="#2a0011" opacity=".75" filter="url(#ar-dark)" />
      {times(17, (i) => {
        const a = i * 2.4;
        const r = 15 + ((i * 7) % 19);
        const [x, y] = [150 + Math.cos(a) * r, 100 + Math.sin(a) * r * 0.9];
        return (
          <g key={i}>
            <path d={`M150 106Q${n1(150 + Math.cos(a) * r * 0.4)} ${n1(y - 6)} ${n1(x)} ${n1(y)}`} fill="none" stroke="#ffc2b8" strokeWidth="1.3" />
            <ellipse cx={n1(x)} cy={n1(y)} rx="3.5" ry="2" transform={`rotate(${Math.round(a * 57)} ${n1(x)} ${n1(y)})`} fill="#f7c531" stroke="#8a4200" strokeWidth=".6" />
          </g>
        );
      })}
      {grain('ar', 0.8, 1.6, 0.35)}
    </>
  ),
  hosoe: (
    <>
      <path fill="#090909" d={all} />
      <filter id="ho-cut">
        <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="4" />
      </filter>
      <circle cx="152" cy="96" r="88" fill="#f1efe9" filter="url(#ho-cut)" />
      {/* Whatever crosses the edge of the moon turns from black to white. */}
      <g style={{ mixBlendMode: 'difference' }}>
        <path d={CLOTH} fill="none" stroke="#ece9e2" strokeWidth="1.1" />
        <path d={CLOTH2} fill="none" stroke="#ece9e2" strokeWidth="1.1" />
      </g>
      <path d={LEAP} fill="#090909" />
      {grain('ho', 0.75, 3, 0.45)}
    </>
  ),
  sugimoto: (
    <>
      {fade('su-air', [0, '#8f8f8f'], [0.7, '#cfcfcf'], [1, '#e9e9e9'])}
      {fade('su-sea', [0, '#b5b5b5'], [0.12, '#7c7c7c'], [1, '#161616'])}
      {fade('su-depth', [0, '#fff', 0], [0.25, '#fff', 0.35], [1, '#fff', 1])}
      <filter id="su-far" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".035 .5" numOctaves="3" seed="2" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.6" />
      </filter>
      <filter id="su-near" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".02 .17" numOctaves="4" seed="9" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -1.9" />
      </filter>
      <mask id="su-mask">
        <path fill="url(#su-depth)" d="M0 100h300v100H0z" />
      </mask>
      <path fill="url(#su-air)" d="M0 0h300v100H0z" />
      <path fill="url(#su-sea)" d="M0 100h300v100H0z" />
      <path d="M0 100h300v100H0z" filter="url(#su-far)" opacity=".28" />
      <g mask="url(#su-mask)">
        <path d="M0 100h300v100H0z" filter="url(#su-near)" opacity=".55" />
      </g>
      {grain('su', 0.9, 1.2, 0.25)}
    </>
  ),
  kawauchi: (
    <>
      <linearGradient id="kw-back" x1="1" y1="0" x2="0" y2="1">
        <stop stopColor="#fffdf2" />
        <stop offset=".45" stopColor="#cfe8ea" />
        <stop offset="1" stopColor="#8fc3b4" />
      </linearGradient>
      {glow('kw-sun', [0, '#fff'], [0.35, '#fff', 0.75], [1, '#fff', 0])}
      <radialGradient id="kw-drop" cx=".5" cy=".75" r=".8">
        <stop stopColor="#fff" />
        <stop offset=".5" stopColor="#c6e7e2" />
        <stop offset="1" stopColor="#5fa398" />
      </radialGradient>
      {blur('kw-soft', 2)}
      {blur('kw-far', 7)}
      <path fill="url(#kw-back)" d={all} />
      <g filter="url(#kw-far)" fill="none" strokeLinecap="round">
        <path d="M-10 150Q120 190 190 60M60 220Q150 150 310 170M20 220Q60 120 30 10" stroke="#77b39c" strokeWidth="12" opacity=".7" />
      </g>
      {([[40, 44, 17], [84, 92, 11], [118, 30, 23], [180, 84, 14], [272, 128, 22], [226, 176, 15], [24, 118, 9], [150, 168, 20]] as const).map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff" opacity=".28" stroke="#fff" strokeWidth="1" />
      ))}
      <circle cx="232" cy="34" r="100" fill="url(#kw-sun)" />
      <path d="M-10 176C70 112 180 92 312 112C190 102 90 126-10 196z" fill="#5f9f7e" />
      <path d="M-10 185C80 120 180 98 300 110" fill="none" stroke="#d8f0d8" strokeWidth="1.2" opacity=".9" />
      {drop(60, 131, 10)}
      {drop(94, 120, 6)}
      {drop(142, 89, 24)}
      {drop(190, 100, 8)}
      {drop(226, 95, 13)}
      {drop(262, 103.5, 5)}
      <circle cx="146" cy="78" r="34" fill="url(#kw-sun)" opacity=".55" />
      {grain('kw', 0.9, 1, 0.18)}
    </>
  ),
  hamada: (
    <>
      {fade('ha-sky', [0, '#cfe3e8'], [0.6, '#eef3ef'], [1, '#faf5ea'])}
      {fade('ha-field', [0, '#dfe5c6'], [1, '#a9bd8c'])}
      {blur('ha-near', 6)}
      {blur('ha-far', 2.2)}
      <path fill="url(#ha-sky)" d={all} />
      <path d="M-10 136C14 116 30 126 48 120S84 110 104 122S150 128 176 124S232 106 256 114S296 112 312 122V150H-10z" fill="#b7cbb9" opacity=".75" filter="url(#ha-far)" />
      <path d="M-10 137C80 130 210 132 310 138v72H-10z" fill="url(#ha-field)" />
      <path d={meadow} fill="none" stroke="#7f9a66" strokeWidth=".8" opacity=".5" strokeLinecap="round" />
      <path d="M166 153l34-2 20 3-30 2z" fill="#6f8a63" opacity=".4" filter="url(#ha-far)" />
      <g transform="translate(206 153) scale(1.05)">
        <path d={TALL} fill="#47687a" />
        <circle cx="1" cy="-28.5" r="3.4" fill="#3d332e" />
      </g>
      <g transform="translate(184 153) scale(1.05)">
        <path d={SMALL} fill="#c65f4c" />
        <circle cx=".5" cy="-21.5" r="3.3" fill="#3d332e" />
      </g>
      <g filter="url(#ha-near)">
        <path d="M-10 64Q50 50 120-10" fill="none" stroke="#9a8378" strokeWidth="4" opacity=".7" />
        <g fill="#fbe6e6">
          <circle cx="12" cy="26" r="27" />
          <circle cx="58" cy="14" r="25" />
          <circle cx="104" cy="2" r="19" />
          <circle cx="8" cy="76" r="17" />
        </g>
        <g fill="#f3c6ca">
          <circle cx="30" cy="44" r="11" />
          <circle cx="76" cy="26" r="9" />
          <circle cx="6" cy="10" r="10" />
        </g>
      </g>
      <g fill="#f2c9cc">
        {([[92, 62, 20], [120, 88, 70], [64, 98, -30], [150, 52, 10], [138, 120, 50], [248, 74, -20]] as const).map(([x, y, a]) => (
          <ellipse key={x} cx={x} cy={y} rx="2.8" ry="1.6" transform={`rotate(${a} ${x} ${y})`} />
        ))}
      </g>
      {grain('ha', 0.9, 1, 0.2)}
    </>
  ),
  kawashima: (
    <>
      <linearGradient id="ks-wall" x2="1" y2=".6">
        <stop stopColor="#fbe7b2" />
        <stop offset="1" stopColor="#d9ab68" />
      </linearGradient>
      <linearGradient id="ks-skin" x2="1" y2=".4">
        <stop stopColor="#ffe3cb" />
        <stop offset=".6" stopColor="#f6c3a0" />
        <stop offset="1" stopColor="#d98f6e" />
      </linearGradient>
      {blur('ks-blush', 5)}
      {blur('ks-shade', 3)}
      <clipPath id="ks-face">
        <path d="M106 70h92c4 26 2 50-8 66-9 15-22 24-38 24s-29-9-38-24c-10-16-12-40-8-66z" />
      </clipPath>
      <path fill="url(#ks-wall)" d={all} />
      <path d="M-10 20L70-10v130L-10 158z" fill="#fff6d8" opacity=".7" filter="url(#ks-shade)" />
      <g transform="rotate(-4 150 120)">
        <path d="M84 150C66 84 88 18 152 16s88 62 68 134c-4 12-18 14-28 10h-80c-10 4-24 2-28-10z" fill="#201512" />
        <path d="M134 146h36v36h-36z" fill="#d58f6c" />
        <path d="M50 226c2-38 30-54 82-58q20 14 40 0c52 4 80 20 82 58z" fill="#b92720" />
        <path d="M128 164q24 18 48 0l4 8q-28 20-56 0z" fill="#d8443a" />
        <path d={strands(15, [[126, 178], [110, 186], [96, 200], [90, 226]], [[178, 178], [194, 186], [208, 200], [214, 226]])} fill="none" stroke="#7f130f" strokeWidth="1.2" opacity=".5" />
        <g clipPath="url(#ks-face)">
          <path fill="url(#ks-skin)" d={all} />
          <g filter="url(#ks-blush)">
            <ellipse cx="118" cy="132" rx="13" ry="9" fill="#f0705c" opacity=".75" />
            <ellipse cx="186" cy="132" rx="13" ry="9" fill="#e65f4d" opacity=".75" />
            <path d="M100 60h104v30q-52 12-104 0z" fill="#8f4a33" opacity=".6" />
          </g>
        </g>
        {/* Eyes, straight into the lens. */}
        {[127, 177].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="115" rx="8.6" ry="8" fill="#fffaf2" />
            <circle cx={x} cy="115" r="6.8" fill="#1b100d" />
            <path d={`M${x - 4.5} 118.5a5 5 0 0 0 9 0z`} fill="#7a4a34" />
            <circle cx={x - 2.4} cy="112.2" r="2.1" fill="#fff" />
            <path d={`M${x - 9.5} 114Q${x} 102 ${x + 9.5} 114`} fill="none" stroke="#201512" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        <path d="M148 130q4 3 8 0" fill="none" stroke="#b9654b" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M146 143q6 3.5 12-.5" fill="none" stroke="#a84e3c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M98 104C92 56 116 34 152 34s62 22 56 70c-4-8-6-12-7-17q-49 8-97 0c-1 5-3 9-6 17z" fill="#201512" />
        <path d={strands(20, [[150, 18], [116, 24], [102, 50], [104, 88]], [[156, 18], [190, 24], [202, 50], [200, 88]])} fill="none" stroke="#8a5a44" strokeWidth=".8" opacity=".6" />
        <path d={strands(7, [[86, 76], [82, 104], [84, 126], [92, 152]], [[98, 72], [95, 100], [97, 126], [104, 152]])} fill="none" stroke="#8a5a44" strokeWidth=".8" opacity=".5" />
      </g>
      {grain('ks', 0.7, 1.6, 0.3)}
    </>
  ),
  okuyama: (
    <>
      {fade('ok-air', [0, '#47808a'], [0.5, '#e7b98e'], [0.62, '#f6d9a8'], [0.63, '#3f6f78'], [1, '#183a44'])}
      {glow('ok-sun', [0, '#fffdf0'], [0.25, '#ffeebb', 0.95], [0.6, '#ff9d4d', 0.45], [1, '#ff5a2a', 0])}
      <linearGradient id="ok-leak">
        <stop stopColor="#ff3d1f" stopOpacity="0" />
        <stop offset=".6" stopColor="#ff4a2a" stopOpacity=".75" />
        <stop offset="1" stopColor="#ffd34d" />
      </linearGradient>
      {blur('ok-soft', 1.5)}
      {blur('ok-wide', 12)}
      <path fill="url(#ok-air)" d={all} transform="rotate(-3 150 100)" />
      <path d="M100 138h90M84 148h120M108 160h70M70 174h140" stroke="#ffe3ad" strokeWidth="3" filter="url(#ok-soft)" opacity=".8" />
      {[0, 1].map((ghost) => (
        <g key={ghost} transform={ghost ? 'translate(34 -10) scale(1.06)' : undefined} opacity={ghost ? 0.28 : 0.95} filter="url(#ok-soft)">
          <path d="M60 220C62 170 74 152 98 146C104 140 102 132 100 126C84 116 80 92 90 76C100 58 128 56 138 72C142 80 141 88 143 96L149 106L143 109L143 118C142 126 134 128 126 127C124 136 128 144 136 148C160 154 170 176 172 220z" fill={ghost ? '#c8452f' : '#12282f'} />
          <path d={LOCKS} fill={ghost ? '#c8452f' : '#12282f'} />
        </g>
      ))}
      <g style={{ mixBlendMode: 'screen' }}>
        <circle cx="168" cy="84" r="104" fill="url(#ok-sun)" />
        <path d="M216-20h104v240h-76C262 150 210 90 216-20z" fill="url(#ok-leak)" filter="url(#ok-wide)" />
        <path d="M-20 168h150l-40 50H-20z" fill="#c02c6a" opacity=".55" filter="url(#ok-wide)" />
        <circle cx="96" cy="142" r="12" fill="#ffb35c" opacity=".3" />
        <circle cx="72" cy="160" r="6" fill="#7fe0d0" opacity=".4" />
      </g>
      {grain('ok', 0.85, 2, 0.35)}
    </>
  ),
  ninagawa: (
    <>
      {glow('ni-back', [0, '#1f58ff'], [1, '#0a0b6b'])}
      {glow('ni-pink', [0, '#8a004c'], [0.5, '#ff1f86'], [1, '#ffb0dc'])}
      {glow('ni-gold', [0, '#e23a00'], [0.5, '#ffb300'], [1, '#fff28a'])}
      {glow('ni-plum', [0, '#35007d'], [0.5, '#a51bea'], [1, '#eeaaff'])}
      {glow('ni-red', [0, '#7a0010'], [0.5, '#ff2a1f'], [1, '#ffb08a'])}
      <linearGradient id="ni-fish" x2="0" y2="1">
        <stop stopColor="#ff2a00" />
        <stop offset=".55" stopColor="#ff6a1a" />
        <stop offset="1" stopColor="#ffe2b0" />
      </linearGradient>
      <linearGradient id="ni-veil">
        <stop stopColor="#ff4310" />
        <stop offset="1" stopColor="#ffc9a8" stopOpacity=".35" />
      </linearGradient>
      {blur('ni-far', 3)}
      {blur('ni-near', 5)}
      <path fill="url(#ni-back)" d={all} />
      <g filter="url(#ni-far)">
        {flower(60, 60, 0.9, 10, 'plum')}
        {flower(150, 100, 1, 30, 'pink')}
        {flower(240, 90, 0.9, 5, 'plum')}
        {flower(110, 160, 0.9, 40, 'red')}
        {flower(196, 30, 0.8, 0, 'red')}
        {flower(20, 110, 0.8, 0, 'gold')}
      </g>
      {flower(30, 22, 1.15, 12, 'pink')}
      {flower(118, 10, 0.95, 30, 'gold')}
      {flower(262, 24, 1.2, 8, 'pink')}
      {flower(288, 112, 0.95, 20, 'gold')}
      {flower(26, 164, 1.2, 25, 'plum')}
      {flower(122, 190, 1.05, 5, 'pink')}
      {flower(256, 182, 1.15, 16, 'red')}
      {flower(188, 194, 0.7, 0, 'gold')}
      {fish(94, 86, 0.92, 10)}
      {fish(214, 130, 0.78, -12, -1)}
      <g filter="url(#ni-near)" opacity=".85">
        <circle cx="0" cy="206" r="30" fill="#ff1f86" />
        <circle cx="304" cy="-4" r="28" fill="#ffb300" />
      </g>
      <g fill="#fff">
        {([[150, 58, 2.4], [158, 48, 1.5], [60, 126, 2], [170, 88, 1.6], [232, 66, 2.2]] as const).map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} opacity=".85" />
        ))}
      </g>
      {grain('ni', 0.8, 1.2, 0.2)}
    </>
  ),
  yamamoto: (
    <>
      {glow('ya-wall', [0, '#f3eee3'], [1, '#d9d0bf'])}
      {glow('ya-age', [0.45, '#3a2a14', 0], [1, '#3a2a14', 0.6])}
      <filter id="ya-worn" x="-10%" y="-10%" width="120%" height="125%">
        <feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="3" seed="5" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
      </filter>
      {blur('ya-shadow', 2.4)}
      <path fill="url(#ya-wall)" d={all} />
      {PRINTS.map(([x, y, size, turn, tone, picture]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          <path d="M0 3h42v31H0z" fill="#4d4130" opacity=".45" filter="url(#ya-shadow)" />
          <g filter="url(#ya-worn)">
            <path d="M-2-2h44v34H-2z" fill="#f4ecd9" />
            <path d="M0 0h40v30H0z" fill={tone} />
            {picture}
            <path d="M0 0h40v30H0z" fill="url(#ya-age)" />
            <path d="M31-2l11 10M-2 25l9 7" stroke="#fbf5e6" strokeWidth=".7" opacity=".8" />
          </g>
        </g>
      ))}
      {grain('ya', 0.5, 1.6, 0.35)}
    </>
  ),
  ueda: (
    <>
      {fade('ue-sky', [0, '#b9b7b1'], [0.6, '#dedcd6'], [1, '#efede7'])}
      {fade('ue-sand', [0, '#d9d5cb'], [0.3, '#c4bfb3'], [1, '#98938a'])}
      {blur('ue-soft', 0.9)}
      {blur('ue-dune', 5)}
      <path fill="url(#ue-sky)" d={all} />
      <path d="M-10 138C60 126 130 132 190 138S280 142 310 134V210H-10z" fill="url(#ue-sand)" />
      <path d="M-10 178C70 156 150 168 220 184S300 196 310 192V210H-10z" fill="#7f7a70" opacity=".4" filter="url(#ue-dune)" />
      <path d={times(9, (i) => `M${-20 + i * 9} ${166 + i * 4}q60-9 120 0t120 2t120-3`).join('')} fill="none" stroke="#fff" strokeWidth=".7" opacity=".3" />
      {onSand(52, 146, GENT)}
      {onSand(118, 144, JUMPER, 22)}
      {onSand(186, 149, LADY)}
      {onSand(254, 147, CHAIR)}
      <path d="M245 82h18v1.6h-18zM249 82v-6q5-3 10 0v6z" fill="#171614" transform="rotate(-14 254 80)" />
      {grain('ue', 0.85, 1.8, 0.35)}
    </>
  ),
  domon: (
    <>
      {glow('do-sun', [0, '#c9c7c1'], [1, '#6d6b67'])}
      {blur('do-soft', 0.7)}
      <filter id="do-chalk" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" result="line" />
        <feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -7 0 0 4.2" result="gaps" />
        <feComposite in="line" in2="gaps" operator="in" />
      </filter>
      <ellipse cx="176" cy="92" rx="260" ry="190" fill="url(#do-sun)" />
      <path d="M-10 62C60 70 92 54 150 62S262 40 310 50M210 210C214 176 236 168 232 128S262 92 310 96" fill="none" stroke="#2b2a28" strokeWidth="1.3" opacity=".7" />
      <path d={CHALK} fill="none" stroke="#fdfcf7" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" filter="url(#do-chalk)" />
      {/* The shadow of somebody mid-hop, whoever they are. */}
      <g transform="translate(254 204) rotate(-16) scale(1.75)" opacity=".85" filter="url(#do-soft)">
        <path d={JUMPER} fill="#121110" />
      </g>
      <g transform="translate(160 128)">
        <path d="M2 27C30 20 74 30 96 46C64 48 24 44 2 29z" fill="#100f0e" opacity=".8" filter="url(#do-soft)" />
        <path d="M-27-6C-27-14 27-14 27-6C25 8 6 20 1 28h-2C-6 20-25 8-27-6z" fill="#1b1a19" />
        <ellipse cy="-7" rx="27" ry="8.5" fill="#4b4946" />
        {[21, 15, 9].map((r) => (
          <ellipse key={r} cy="-7" rx={r} ry={r * 0.31} fill="none" stroke="#dedbd3" strokeWidth="1.1" opacity=".75" />
        ))}
        <path d="M-2-8v-13q2-3 4 0v13z" fill="#dedbd3" />
        <path d="M-24 1C-14 9-4 11 8 9" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".7" />
        <path d="M-35-12q-7 8 1 17M36-14q8 8 0 18" fill="none" stroke="#fff" strokeWidth="1.3" opacity=".6" strokeLinecap="round" />
      </g>
      {grain('do', 0.8, 3, 0.55)}
    </>
  ),
  tomatsu: (
    <>
      {fade('to-sky', [0, '#8d8d8b'], [0.55, '#dcdcd8'], [1, '#f6f6f2'])}
      {blur('to-air', 1.4)}
      {blur('to-haze', 10)}
      <path fill="url(#to-sky)" d={all} />
      <ellipse cx="60" cy="96" rx="90" ry="26" fill="#fff" opacity=".7" filter="url(#to-haze)" />
      <g transform="rotate(-9 150 100) translate(8 -16)" filter="url(#to-air)">
        <path d={JET} fill="#0c0c0c" />
        <path d="M150 12v92M30 97l100-34M270 97L170 63" stroke="#5a5a58" strokeWidth="1.1" fill="none" />
      </g>
      <path d="M-10 190l34-12 30 11 20-7 34 13 26-10 36 12 30-13 32 11 26-9 30 12 32-10v32H-10z" fill="#0a0a0a" />
      <path d="M262 206V122M252 132h20M254 140h16M16 206v-58" stroke="#0a0a0a" strokeWidth="2" />
      <path d="M16 153Q140 176 262 152" fill="none" stroke="#0a0a0a" strokeWidth="1.1" />
      <path d={WASHING} fill="#fbfbf7" stroke="#2a2a29" strokeWidth=".7" />
      {grain('to', 0.8, 3.4, 0.7)}
    </>
  ),
  fukase: (
    <>
      {glow('fu-moon', [0, '#f2f2f0'], [0.25, '#b9b9b7'], [1, '#2a2a2b'])}
      {blur('fu-air', 1.1)}
      {blur('fu-snow', 1.8)}
      <path fill="#2a2a2b" d={all} />
      <ellipse cx="104" cy="80" rx="215" ry="170" fill="url(#fu-moon)" />
      <path d={branches} fill="#060606" />
      <g fill="#060606">
        {([[250, 104, 1.25, 1], [196, 84, 1, -1], [214, 136, 1.15, 1], [274, 74, 0.9, -1], [176, 117, 0.85, -1]] as const).map(([x, y, size, way]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size * way} ${size})`}>
            <path d={PERCHED} />
            <circle cx="9" cy="-11" r="1.3" fill="#fff" />
          </g>
        ))}
        <g filter="url(#fu-air)">
          {([[74, 62, 1.5, -14], [136, 30, 0.9, 12], [26, 112, 1.05, 8], [112, 122, 0.7, -20], [34, 26, 0.6, 16]] as const).map(([x, y, size, turn]) => (
            <path key={x} d={FLYING} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} />
          ))}
        </g>
        <path d="M-10 186Q80 172 170 184T310 178V210H-10z" />
      </g>
      <g fill="#fff" filter="url(#fu-snow)">
        {([[48, 150, 4], [150, 64, 3], [92, 24, 2.6], [206, 32, 4.4], [286, 142, 3.4], [128, 158, 3], [12, 62, 3]] as const).map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} opacity=".75" />
        ))}
      </g>
      {grain('fu', 0.7, 4, 0.85)}
    </>
  ),
  ishiuchi: (
    <>
      {glow('is-box', [0, '#e9f4f8'], [0.5, '#a9c8d8'], [1, '#54788f'])}
      <linearGradient id="is-silk" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#ffffff" />
        <stop offset=".5" stopColor="#f3f2ec" />
        <stop offset="1" stopColor="#cdd6d8" />
      </linearGradient>
      {blur('is-soft', 3)}
      {blur('is-stain', 4)}
      <clipPath id="is-hand">
        <path d={GLOVE} />
      </clipPath>
      <ellipse cx="150" cy="100" rx="225" ry="160" fill="url(#is-box)" />
      <g transform="rotate(11 150 110)">
        <path d={GLOVE} fill="#1f3c4e" opacity=".5" transform="translate(4 5)" filter="url(#is-soft)" />
        <path d={GLOVE} fill="url(#is-silk)" opacity=".93" />
        <g clipPath="url(#is-hand)">
          <g filter="url(#is-stain)">
            <ellipse cx="160" cy="134" rx="20" ry="13" fill="#b98a55" opacity=".5" />
            <ellipse cx="121" cy="54" rx="9" ry="13" fill="#b98a55" opacity=".45" />
            <ellipse cx="136" cy="176" rx="12" ry="9" fill="#b07c48" opacity=".4" />
            <path d="M132 92C140 120 138 160 130 200M166 108C160 130 162 170 170 200" stroke="#fff" strokeWidth="8" fill="none" opacity=".75" />
          </g>
          <path d="M116 138Q148 152 184 132M118 147Q150 158 181 144M124 118Q134 126 138 100M156 100Q160 122 170 108" fill="none" stroke="#7f949e" strokeWidth=".9" opacity=".6" />
          <path d={times(8, (i) => `M${112 + i * 10} 170q5 7 10 0M${112 + i * 10} 177q5 7 10 0`).join('')} fill="none" stroke="#8fa9b6" strokeWidth="1.2" opacity=".9" />
        </g>
        <path d="M132 88L134 128M147 84V126M163 90L159 128" fill="none" stroke="#7f949e" strokeWidth="1" strokeDasharray="2.6 2" opacity=".75" />
        <path d={GLOVE} fill="none" stroke="#7f949e" strokeWidth=".9" opacity=".7" />
        <circle cx="148" cy="190" r="3.4" fill="#fffdf8" stroke="#7f949e" strokeWidth=".7" />
        {/* A darned fingertip, and a sprig of embroidery on the back. */}
        <path d="M113 39l10 8M112 43l10 8M113 48l8 6M122 38l-9 9M124 43l-10 9" stroke="#56717f" strokeWidth=".9" fill="none" />
        <path d="M151 164Q148 146 152 130M150 152q-9-2-12-9M150 145q9-2 12-9" fill="none" stroke="#7fa08c" strokeWidth="1.3" />
        {([[152, 127], [137, 141], [163, 134]] as const).map(([x, y]) => (
          <path key={x} d={times(5, (i) => ball(x + Math.cos(i * 1.257) * 3, y + Math.sin(i * 1.257) * 3, 2.1)).join('')} fill="#c98a96" />
        ))}
      </g>
      {grain('is', 0.9, 1.1, 0.22)}
    </>
  ),
  hatakeyama: (
    <>
      {fade('hy-sky', [0, '#6f9cc0'], [1, '#dfe6e4'])}
      {glow('hy-dust', [0, '#fffaf0'], [0.5, '#eadcc6', 0.85], [1, '#d9c5a8', 0])}
      {blur('hy-soft', 6)}
      <filter id="hy-rock" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".03 .13" numOctaves="4" seed="12" />
        <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .18  0 0 0 0 .12  3.6 0 0 0 -1.7" result="cracks" />
        <feComposite in="cracks" in2="SourceAlpha" operator="in" />
      </filter>
      <path fill="url(#hy-sky)" d={all} />
      <path d="M-10 92L30 84l34 6 40-22 52 4 48-16 40 10 66-14v60H-10z" fill="#b79f83" />
      {/* Each bench of the quarry: a lit ledge above a dark wall. */}
      {([[88, '#cdb899', '#a58b6d'], [112, '#dcc8aa', '#98795b'], [138, '#e6d5ba', '#8a6a4d'], [166, '#eee0c8', '#7a5a40']] as const).map(([y, ledge, wall], i) => (
        <g key={y}>
          <path d={`M-10 ${y + 6}L${60 + i * 12} ${y}L${170 - i * 9} ${y + 5}L310 ${y - 5}V210H-10z`} fill={wall} />
          <path d={`M-10 ${y + 6}L${60 + i * 12} ${y}L${170 - i * 9} ${y + 5}L310 ${y - 5}v6L${170 - i * 9} ${y + 12}L${60 + i * 12} ${y + 6}L-10 ${y + 12}z`} fill={ledge} />
        </g>
      ))}
      <path d="M-10 94L60 88l110 5 140-10v127H-10z" filter="url(#hy-rock)" opacity=".6" />
      <g filter="url(#hy-soft)">
        {([[172, 116, 62, 46], [138, 96, 36, 30], [206, 90, 40, 36], [176, 66, 34, 36], [110, 126, 34, 18], [238, 124, 38, 20]] as const).map(([x, y, rx, ry]) => (
          <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="url(#hy-dust)" />
        ))}
      </g>
      {rubble.map(({ d, tone }, i) => (
        <path key={i} d={d} fill={tone} />
      ))}
      <ellipse cx="172" cy="128" rx="46" ry="20" fill="#fffaf0" opacity=".85" filter="url(#hy-soft)" />
      {grain('hy', 0.85, 1.5, 0.3)}
    </>
  ),
  shiga: (
    <>
      {fade('sh-sky', [0, '#05030f'], [0.55, '#1a0b3a'], [1, '#5c1250'])}
      {fade('sh-sand', [0, '#3a0d3c'], [0.5, '#180920'], [1, '#07040b'])}
      {glow('sh-flash', [0, '#ff5a8a', 0.85], [0.5, '#c4206e', 0.4], [1, '#5c1250', 0])}
      {glow('sh-teal', [0, '#5ffff0', 0.9], [1, '#0a8f9a', 0])}
      {blur('sh-soft', 2.6)}
      <path fill="url(#sh-sky)" d={all} />
      <path d="M0 74h300v4q-60 5-120 1T60 80T0 78z" fill="#5ffff0" opacity=".45" filter="url(#sh-soft)" />
      <path d="M-10 78h320v130H-10z" fill="url(#sh-sand)" />
      <ellipse cx="150" cy="130" rx="170" ry="66" fill="url(#sh-flash)" />
      <ellipse cx="150" cy="126" rx="52" ry="24" fill="url(#sh-teal)" />
      {spiral.map(({ x, y, size, turn }) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <ellipse cx={n1(size * 0.9)} cy={n1(size * 0.55)} rx={n1(size * 1.5)} ry={n1(size * 0.5)} fill="#05020a" opacity=".8" />
          <ellipse rx={n1(size * 1.2)} ry={n1(size * 0.85)} fill="#ffd9e6" />
          <ellipse cx={n1(-size * 0.25)} cy={n1(-size * 0.2)} rx={n1(size * 0.7)} ry={n1(size * 0.45)} fill="#fff" />
        </g>
      ))}
      {/* Somebody in the middle, under a white sheet. */}
      <path d="M150 128C178 126 214 138 246 156C214 152 176 142 148 132z" fill="#05020a" opacity=".75" filter="url(#sh-soft)" />
      <path d="M150 76C158 76 160 84 160 90C164 102 168 118 170 130C164 127 160 133 155 130S147 134 142 130S134 132 130 129C133 116 137 102 140 90C140 84 142 76 150 76z" fill="#f4fbff" />
      <path d="M146 94C143 106 141 118 139 128M153 93C155 106 157 118 158 128M150 98v28" fill="none" stroke="#8fb9d6" strokeWidth="1.3" opacity=".8" />
      <g fill="#fff">
        {([[24, 20, 1], [70, 44, 0.7], [110, 14, 0.9], [196, 30, 1.1], [236, 12, 0.7], [272, 48, 0.9], [44, 58, 0.6], [222, 56, 0.6]] as const).map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} opacity=".85" />
        ))}
      </g>
      {grain('sh', 0.8, 2, 0.35)}
    </>
  ),
};
