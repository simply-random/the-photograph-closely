import fs from 'node:fs';
import zlib from 'node:zlib';

// A print with a loupe on it. No dependencies: draws the PNGs itself.
const SIZE = 120;
const PRINT = { x: 20, y: 30, w: 80, h: 60 };
const HORIZON = 64;
const LOUPE = { x: 72, y: 62, r: 23, ring: 6 };
/** The same horizon, nearer, inside the loupe. */
const NEAR = 66;
const GREY = [34, 34, 34];
const SKY = [240, 240, 240];
const SEA = [150, 150, 150];
const ORANGE = [255, 138, 71];

function colorAt(x, y) {
  const d = Math.hypot(x - LOUPE.x, y - LOUPE.y);
  if (d <= LOUPE.r - LOUPE.ring) return y < NEAR ? SKY : GREY;
  if (d <= LOUPE.r) return ORANGE;
  const { x: px, y: py, w, h } = PRINT;
  if (x < px || x > px + w || y < py || y > py + h) return GREY;
  return y < HORIZON ? SKY : SEA;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, data.length + 8)), data.length + 8);
  return out;
}

/** `view` is how much of the drawing the icon shows: larger leaves more room around it. */
function png(size, view) {
  const raw = Buffer.alloc((size * 3 + 1) * size);
  const N = 3;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const sum = [0, 0, 0];
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++) {
          const c = colorAt(
            SIZE / 2 + ((x + (i + 0.5) / N) / size - 0.5) * view,
            SIZE / 2 + ((y + (j + 0.5) / N) / size - 0.5) * view,
          );
          for (let k = 0; k < 3; k++) sum[k] += c[k];
        }
      for (let k = 0; k < 3; k++) raw[y * (size * 3 + 1) + 1 + x * 3 + k] = Math.round(sum[k] / (N * N));
    }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head[8] = 8;
  head[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const hex = (c) => `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
const { x, y, w, h } = PRINT;
const inner = LOUPE.r - LOUPE.ring;
const half = Math.sqrt(inner ** 2 - (NEAR - LOUPE.y) ** 2);
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/apple-touch-icon.png', png(180, SIZE));
fs.writeFileSync('public/icon-192.png', png(192, SIZE));
fs.writeFileSync('public/icon-512.png', png(512, SIZE));
fs.writeFileSync('public/icon-maskable-512.png', png(512, 150));
fs.writeFileSync(
  'public/icon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="27" fill="${hex(GREY)}"/><path d="M${x} ${y}h${w}v${HORIZON - y}h${-w}z" fill="${hex(SKY)}"/><path d="M${x} ${HORIZON}h${w}v${y + h - HORIZON}h${-w}z" fill="${hex(SEA)}"/><circle cx="${LOUPE.x}" cy="${LOUPE.y}" r="${LOUPE.r}" fill="${hex(ORANGE)}"/><circle cx="${LOUPE.x}" cy="${LOUPE.y}" r="${inner}" fill="${hex(SKY)}"/><path d="M${(LOUPE.x - half).toFixed(2)} ${NEAR}A${inner} ${inner} 0 0 0 ${(LOUPE.x + half).toFixed(2)} ${NEAR}z" fill="${hex(GREY)}"/></svg>\n`,
);
console.log('Icons written to public/');
