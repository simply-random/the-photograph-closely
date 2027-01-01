import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildServiceWorkerSource } from './sw_template.mjs';

const dist = path.resolve('dist');
const files = fs
  .readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && e.name !== 'sw.js' && !e.name.endsWith('.woff'))
  .map((e) => path.relative(dist, path.join(e.parentPath, e.name)).split(path.sep).join('/'))
  .sort();

// Hash what is in the files, not only their names, so that any change reaches people.
const hash = crypto.createHash('sha256');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(dist, f)));
const version = hash.digest('hex').slice(0, 12);

fs.writeFileSync(path.join(dist, 'sw.js'), buildServiceWorkerSource({ version, files }));
const kb = files.reduce((n, f) => n + fs.statSync(path.join(dist, f)).size, 0) / 1024;
console.log(`Offline: ${files.length} files, ${Math.round(kb)} KB, version ${version}`);
