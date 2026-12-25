// Picks icons out of an Iconify JSON package (its icons.json and info.json) into a set with those alone.
//
//   bun build/pick.ts <package folder> <set.json> <icon> …
//
// The icons already in <set.json> are kept and taken anew from the package; so without names it updates the set.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [from, to, ...names] = process.argv.slice(2);
if (!from || !to) { console.error('usage: bun build/pick.ts <package folder> <set.json> <icon> …'); process.exit(2); }
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const all = json(join(from, 'icons.json')), info = json(join(from, 'info.json')), version: string = json(join(from, 'package.json')).version;
const wanted = [...new Set([...(existsSync(to) ? Object.keys(json(to).icons) : []), ...names])].sort();
const missing = wanted.filter((n) => !Object.hasOwn(all.icons, n));
if (missing.length) { console.error(`not in ${all.prefix}: ${missing.join(', ')}`); process.exit(1); }
const { samples: _, total: __, ...about } = info;
writeFileSync(to, JSON.stringify({
  prefix: all.prefix, info: { ...about, total: wanted.length, version }, lastModified: all.lastModified, width: all.width, height: all.height,
  icons: Object.fromEntries(wanted.map((n) => [n, all.icons[n]])),
}, null, 1) + '\n');
console.log(`${to}: ${wanted.length} icons of ${all.prefix} ${version}`);
