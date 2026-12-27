// Builds themes/azure/icons.json (Iconify JSON) from Microsoft's Azure architecture icons, unpacked:
//
//   bun build/azure.ts <folder of the unpacked zip> [version]
//
// Download the zip yourself from https://learn.microsoft.com/azure/architecture/icons/ – that is where its terms are
// accepted. The icons are not changed: no recolouring, cropping or rounding of coordinates.
//
// `10245-icon-service-Key-Vaults.svg` becomes `key-vaults`. An icon that sits in several folders is taken once; two that
// share a name but not a drawing are told apart by their number (`workspaces`, `workspaces-00400`).

import { readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const [folder, version = 'V25'] = process.argv.slice(2);
if (!folder) { console.error('bun build/azure.ts <folder of the unpacked zip> [version]'); process.exit(2); }

type Icon = { body: string; width?: number; height?: number; left?: number; top?: number };
const SIZE = 18; // nearly all are 18 × 18

/** The rules of the few files with a <style> of simple classes, written onto the elements: a class would leak into a drawing. */
function inlineClasses(svg: string): string {
  const rules = new Map<string, string>();
  for (const s of svg.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
    for (const r of s[1]!.matchAll(/([^{}]+)\{([^}]*)\}/g))
      for (const sel of r[1]!.split(',')) {
        const cls = /^\s*\.([\w-]+)\s*$/.exec(sel)?.[1];
        if (!cls) throw new Error(`a style rule that is not one class: ${sel}`);
        rules.set(cls, (rules.get(cls) ?? '') + r[2]!.split(';').filter((d) => d.trim()).map((d) => { const [k, ...v] = d.split(':'); return ` ${k!.trim()}="${v.join(':').trim()}"`; }).join(''));
      }
  return svg.replace(/<style[^>]*>[\s\S]*?<\/style>/g, '').replace(/\sclass="([^"]*)"/g, (_, names: string) => names.split(/\s+/).map((n) => rules.get(n) ?? '').join(''));
}

function iconOf(file: string): Icon {
  const svg = inlineClasses(readFileSync(file, 'utf8').replace(/<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>/g, ''));
  const root = /<svg\b([^>]*)>([\s\S]*)<\/svg>/.exec(svg);
  if (!root) throw new Error('no <svg>');
  const attr = (name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(root[1]!)?.[1];
  const [left, top, width, height] = (attr('viewBox') ?? `0 0 ${parseFloat(attr('width') ?? '18')} ${parseFloat(attr('height') ?? '18')}`).trim().split(/[\s,]+/).map(Number) as [number, number, number, number];
  let body = root[2]!.replace(/<title>[\s\S]*?<\/title>/g, '').replace(/>\s+</g, '><').trim();
  // what the outer element says about drawing holds for the icon as well
  const kept = ['fill', 'stroke', 'stroke-width', 'fill-rule', 'clip-rule', 'style'].flatMap((a) => (attr(a) ? [`${a}="${attr(a)}"`] : []));
  if (kept.length) body = `<g ${kept.join(' ')}>${body}</g>`;
  return { body, ...(width !== SIZE ? { width } : {}), ...(height !== SIZE ? { height } : {}), ...(left ? { left } : {}), ...(top ? { top } : {}) };
}

const icons: Record<string, Icon> = {};
const files = [...new Bun.Glob('**/*.svg').scanSync({ cwd: folder })].sort((a, b) => basename(a).localeCompare(basename(b)) || a.localeCompare(b));
let skipped = 0;
for (const path of files) {
  const [, number = '', label = ''] = /^(\d+)-icon-service-(.+)\.svg$/.exec(basename(path)) ?? [, '', basename(path, '.svg')];
  const name = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  try {
    const icon = iconOf(join(folder, path));
    if (!icons[name]) icons[name] = icon;
    else if (icons[name].body !== icon.body && number) icons[`${name}-${number}`] ??= icon;
  } catch (e) { skipped++; console.error(`${path}: left out – ${(e as Error).message}`); }
}

const names = Object.keys(icons).sort();
const set = {
  prefix: 'azure',
  info: {
    name: 'Azure architecture icons', total: names.length, version,
    author: { name: 'Microsoft', url: 'https://learn.microsoft.com/azure/architecture/icons/' },
    license: { title: 'Microsoft terms for Azure architecture icons', url: 'https://learn.microsoft.com/azure/architecture/icons/' },
    palette: true,
  },
  width: SIZE, height: SIZE,
  icons: Object.fromEntries(names.map((n) => [n, icons[n]])),
};
const out = join(import.meta.dir, '..', 'themes', 'azure', 'icons.json');
writeFileSync(out, `${JSON.stringify(set, null, 1)}\n`);
console.log(`${out}: ${names.length} icons from ${files.length} files${skipped ? `, ${skipped} left out` : ''}`);
