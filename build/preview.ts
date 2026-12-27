// Draws every icon of each theme's icons.json with its name, for browsing on GitHub:
//
//   bun build/preview.ts [theme] …        all themes without a name
//
// Writes preview.svg and README.md into the theme's folder, which GitHub shows under the folder. Run it after a set changes.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type Icon = { body: string; width?: number; height?: number; left?: number; top?: number };
type IconSet = { info: { name: string; version?: string }; width?: number; height?: number; icons: Record<string, Icon> };

const COLUMNS = 8, CELL = 120, ICON = 40, LINE = 12, CHARS = 19;
const root = join(import.meta.dir, '..', 'themes');
const setOf = (theme: string) => join(root, theme, 'icons.json');
const named = process.argv.slice(2).map((t) => t.replace(/\/$/, ''));
const unknown = named.filter((t) => !existsSync(setOf(t)));
if (unknown.length) { console.error(`no icons.json in: ${unknown.join(', ')}`); process.exit(2); }
const themes = named.length ? named : readdirSync(root).filter((d) => existsSync(setOf(d))).sort();

/** A name in lines that fit a cell, broken after hyphens. */
function lines(name: string): string[] {
  const out = [''];
  for (const part of name.split(/(?<=-)/)) {
    if (out.at(-1)! && (out.at(-1)! + part).length > CHARS) out.push(part); else out[out.length - 1] += part;
  }
  return out;
}

/** Ids are unique within an icon only: made so for the whole picture. */
const ownIds = (body: string, n: number) => body
  .replace(/\bid="([^"]+)"/g, `id="i${n}-$1"`)
  .replace(/url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g, `url(#i${n}-$2)`)
  .replace(/href="#([^"]+)"/g, `href="#i${n}-$1"`);

for (const theme of themes) {
  const set: IconSet = JSON.parse(readFileSync(setOf(theme), 'utf8'));
  const names = Object.keys(set.icons).sort();
  let y = 12, n = 0, cells = '';
  for (let i = 0; i < names.length; i += COLUMNS) {
    const row = names.slice(i, i + COLUMNS).map((name) => ({ name, text: lines(name) }));
    row.forEach(({ name, text }, c) => {
      const icon = set.icons[name]!, x = c * CELL;
      const box = [icon.left ?? 0, icon.top ?? 0, icon.width ?? set.width ?? 16, icon.height ?? set.height ?? 16].join(' ');
      cells += `<svg x="${x + (CELL - ICON) / 2}" y="${y}" width="${ICON}" height="${ICON}" viewBox="${box}">${ownIds(icon.body, n++)}</svg>\n`
        + `<text>${text.map((t, l) => `<tspan x="${x + CELL / 2}" y="${y + ICON + 15 + l * LINE}">${t}</tspan>`).join('')}</text>\n`;
    });
    y += ICON + 15 + Math.max(...row.map((r) => r.text.length)) * LINE + 14;
  }
  const width = COLUMNS * CELL;
  writeFileSync(join(root, theme, 'preview.svg'), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${y}" viewBox="0 0 ${width} ${y}">
<rect width="${width}" height="${y}" fill="#fff"/>
<g font-family="Helvetica, Arial, sans-serif" font-size="10" text-anchor="middle" fill="#333">
${cells}</g>
</svg>
`);
  writeFileSync(join(root, theme, 'README.md'), `<!-- written by build/preview.ts -->
# ${theme}

${names.length} icons: ${set.info.name}${set.info.version ? ` ${set.info.version}` : ''}. Their licence is in [NOTICE.md](NOTICE.md), what Ivory uses them for in
[theme.yaml](theme.yaml).

An icon for one element: \`ivory set <element> --prop icon=${theme}:<name>\`

![Every icon in the set with its name; the names are listed below](preview.svg)

## Names

${names.map((name) => `\`${name}\``).join(' · ')}
`);
  console.log(`${theme}: ${names.length} icons`);
}
