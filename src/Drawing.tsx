/** Our own sketch of how each photographer sees, standing in for photos that are not ours to use. */
export function Drawing({ id }: { id: string }) {
  return (
    <svg className="drawing" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {SKETCHES[id] ?? (
        <>
          <path fill="#8a8a8a" d="M0 0h300v200H0z" />
          <path d="M110 82V68h20M170 68h20v14M190 118v14h-20M130 132h-20v-14" fill="none" stroke="#fff" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

const person = (x: number, y: number, s: number, fill: string) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cy="-15" r="3.6" />
    <path d="M-3.6-10.5h7.2L4.4 1H2.8l-.6 10H.5L0 2l-.5 9h-1.7L-2.8 1h-1.6z" />
  </g>
);

const SKETCHES: Record<string, React.ReactNode> = {
  // A tilted street at night: hard black, grain, movement.
  moriyama: (
    <>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -1.25" />
      </filter>
      <filter id="shake">
        <feGaussianBlur stdDeviation="3.2 0.3" />
      </filter>
      <path fill="#080808" d="M-9-9h318v218H-9z" />
      <g transform="rotate(-11 150 100)">
        <path fill="#f2f2f2" d="M-20 20h92v26h-92zM228 4h110v44H228zM246 70h80v16h-80z" />
        <path fill="#8d8d8d" d="M84 250l46-170h40l90 170z" />
        <path fill="#dcdcdc" d="M-20 70h60v70h-60z" />
        <g filter="url(#shake)">{person(160, 146, 4, '#000')}{person(88, 124, 2.2, '#e9e9e9')}</g>
      </g>
      <path filter="url(#grain)" opacity=".5" d="M-9-9h318v218H-9z" />
    </>
  ),
  // Two small figures, a lot of pale air, blossom close to the lens.
  hamada: (
    <>
      <filter id="near" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <path fill="#e3eef0" d="M0 0h300v200H0z" />
      <path fill="#cfdcc0" d="M0 138c80-8 200-6 300 2v60H0z" />
      {person(192, 142, 1, '#4c6a78')}
      {person(203, 144, 0.8, '#b98f86')}
      <g filter="url(#near)" fill="#fbf1f0">
        <circle cx="30" cy="22" r="46" />
        <circle cx="92" cy="6" r="34" />
        <circle cx="6" cy="92" r="30" />
      </g>
    </>
  ),
  // The horizon, exactly halfway.
  sugimoto: (
    <>
      <linearGradient id="air" x2="0" y2="1">
        <stop stopColor="#a9a9a9" />
        <stop offset="1" stopColor="#d9d9d9" />
      </linearGradient>
      <linearGradient id="water" x2="0" y2="1">
        <stop stopColor="#6b6b6b" />
        <stop offset="1" stopColor="#2b2b2b" />
      </linearGradient>
      <path fill="url(#air)" d="M0 0h300v100H0z" />
      <path fill="url(#water)" d="M0 100h300v100H0z" />
    </>
  ),
  // One flower, far too close, lit by flash.
  araki: (
    <>
      <path fill="#14090d" d="M0 0h300v200H0z" />
      <path d="M150 105C168 150 158 180 138 215" fill="none" stroke="#33532f" strokeWidth="9" />
      {[0, 51, 103, 154, 206, 257, 309].map((a, i) => (
        <path key={a} transform={`rotate(${a} 158 92)`} fill={i % 2 ? '#c2264f' : '#e0587a'} d="M158 92C112 62 118 2 156-22 202 0 206 60 158 92z" />
      ))}
      <circle cx="158" cy="92" r="19" fill="#f2c53d" />
      <path d="M158 92l-9-14M158 92l11-12M158 92l-15 5M158 92l14 8M158 92l-2 16" stroke="#6b2413" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  // A dancer under one hard lamp.
  hosoe: (
    <>
      <path fill="#0a0a0a" d="M0 0h300v200H0z" />
      <path fill="#e9e9e9" d="M70 0h130l64 200H62z" />
      <g fill="none" stroke="#0a0a0a" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="17" d="M149 82l12 40" />
        <path strokeWidth="9" d="M147 78l-34-18-14-30M150 78l36-8 22-30M160 124l-26 24-4 38M162 124l30 20 22 38" />
      </g>
      <circle cx="140" cy="57" r="12" fill="#0a0a0a" />
    </>
  ),
  // A drop of water holding all the light.
  kawauchi: (
    <>
      <radialGradient id="glow">
        <stop stopColor="#fff" />
        <stop offset=".3" stopColor="#fff" stopOpacity=".75" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <path fill="#b9d6e2" d="M0 0h300v200H0z" />
      <path fill="#93bfae" d="M-10 210C30 110 150 70 310 96v114z" />
      <path d="M-10 210C90 150 190 128 310 134" fill="none" stroke="#b5d5c6" strokeWidth="3" />
      <ellipse cx="166" cy="128" rx="25" ry="19" fill="#dff0f2" />
      <circle cx="160" cy="120" r="62" fill="url(#glow)" />
    </>
  ),
  // A child at eye level, looking straight back.
  kawashima: (
    <>
      <path fill="#e8d3a6" d="M0 0h300v200H0z" />
      <path fill="#c8332b" d="M62 210c4-46 36-62 88-62s84 16 88 62z" />
      <path fill="#1d1715" d="M82 118C72 44 104 14 150 14s78 30 68 104c-2 22-10 34-20 36h-96c-10-2-18-14-20-36z" />
      <path fill="#f3c7a3" d="M98 76h104v28c0 36-22 58-52 58s-52-22-52-58z" />
      <path fill="#1d1715" d="M94 50h112v32H94z" />
      <g fill="#1d1715">
        <circle cx="126" cy="108" r="6" />
        <circle cx="174" cy="108" r="6" />
      </g>
      <g fill="#e58a74">
        <circle cx="113" cy="126" r="9" />
        <circle cx="187" cy="126" r="9" />
      </g>
      <path d="M143 139q7-5 14 0" fill="none" stroke="#9b3d33" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  // Sun straight into the lens.
  okuyama: (
    <>
      <filter id="haze" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="15" />
      </filter>
      <path fill="#55747a" d="M0 0h300v200H0z" />
      <g filter="url(#haze)">
        <path fill="#2f4a50" d="M0 128h300v90H0z" />
        <path fill="#c9683f" d="M176 96h140v70H176z" />
        <ellipse cx="132" cy="90" rx="84" ry="66" fill="#f5bd72" />
        <ellipse cx="130" cy="88" rx="56" ry="46" fill="#fff8e8" />
      </g>
    </>
  ),
  // Goldfish and petals, no empty corner.
  ninagawa: (
    <>
      <path fill="#0b2fb0" d="M0 0h300v200H0z" />
      {[[28, 26, '#ff2e88'], [112, 10, '#ffd400'], [214, 18, '#ff2e88'], [286, 62, '#a31fe0'], [18, 120, '#a31fe0'], [64, 186, '#ffd400'], [166, 192, '#ff2e88'], [268, 176, '#ff5a1f']].map(
        ([x, y, fill]) => (
          <g key={`${x} ${y}`} fill={String(fill)}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={x} cy={Number(y) - 17} rx="13" ry="19" transform={`rotate(${a} ${x} ${y})`} />
            ))}
            <circle cx={x} cy={y} r="7" fill="#fff" />
          </g>
        ),
      )}
      {[[88, 74, 1, -8], [206, 126, -0.9, 12]].map(([x, y, s, a]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${Math.abs(s)})`}>
          <path fill="#ff8a5c" d="M22 0C48-34 64-22 58-4 68 6 60 32 22 0z" />
          <path fill="#ff3212" d="M-36 2C-26-24 10-24 30 0 10 24-26 24-36 2z" />
          <circle cx="-22" cy="-3" r="3.4" fill="#fff" />
        </g>
      ))}
    </>
  ),
  // Small worn prints, with the wall between them.
  yamamoto: (
    <>
      <path fill="#ece7dd" d="M0 0h300v200H0z" />
      {[[40, 62, 34, 26, -5], [88, 104, 22, 30, 4], [122, 58, 26, 20, 2], [164, 92, 40, 30, -3], [216, 52, 20, 26, 7], [236, 118, 30, 22, -6], [140, 142, 20, 24, 5]].map(([x, y, w, h, a], i) => (
        <g key={x} transform={`rotate(${a} ${x} ${y})`}>
          <path fill="#c9b490" d={`M${x} ${y}h${w}v${h}h${-w}z`} />
          <path fill={i % 3 ? '#8d7a5d' : '#5c4f3d'} d={`M${x + 3} ${y + h * 0.62}h${w - 6}v${h * 0.38 - 3}h${6 - w}z`} />
        </g>
      ))}
      <path d="M176 104q5-6 9 0q5-6 9 0" fill="none" stroke="#3d3428" strokeWidth="1.6" />
    </>
  ),
};
