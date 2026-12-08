// Writes small redirect pages for addresses the site used to have, so links
// that were already shared keep working. Run after `ng build`.
//
// The journey pages used to be a separate app under /journey/ with German
// under /journey/de/…; the whole site is one app now, German under /de/.
// After the move to the root of martin1088.github.io, the old /journey/… addresses
// of the project site forward as well (see below).

import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..', 'dist', 'journey-app', 'browser');

/** old path → new path, both relative to the base href. */
const REDIRECTS = {
  'journey/de': 'de/weg',
  'journey/de/quikstep': 'de/weg/quikstep',
  'journey/de/ausbildung': 'de/weg/ausbildung',
  'journey/de/dkfz': 'de/weg/dkfz',
  'journey/de/suche': 'de/suche',
  'journey/search': 'search',
};

const html = await readFile(join(ROOT, 'index.html'), 'utf8');
const base = html.match(/<base href="([^"]*)"/)?.[1] ?? '/';

async function redirect(from, to) {
  const target = `${base}${to ? to + '/' : ''}`;
  const lang = to.startsWith('de') ? 'de' : 'en';
  const text = lang === 'de' ? 'Diese Seite ist umgezogen:' : 'This page has moved:';
  const page = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${lang === 'de' ? 'Weiterleitung' : 'Redirect'} – Martin Jurk</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
</head>
<body>
<p>${text} <a href="${target}">${target}</a></p>
</body>
</html>
`;
  const dir = join(ROOT, from);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), page);
  console.log(`/${from}/ → ${target}`);
}

// Every page as it exists now (path relative to the base href, '' = start page).
async function pages(dir, rel = '') {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) out.push(...(await pages(join(dir, entry.name), rel ? `${rel}/${entry.name}` : entry.name)));
    else if (entry.name === 'index.html') out.push(rel);
  }
  return out;
}
const existing = new Set(await pages(ROOT));

// As a project site the old addresses above sit under the base href. After the move to the
// root they are covered, with the /journey/ prefix of the project site, by the loop below.
if (base !== '/') for (const [from, to] of Object.entries(REDIRECTS)) await redirect(from, to);

// Until December 2026 the site was a project site under https://martin1088.github.io/journey/.
// Once it is served from the root of the host, every old address /journey/<page>/ forwards to
// /<page>/ – unless the new site has a page of its own there (the English journey pages live
// under /journey/ too). Redirect targets go straight to the final page, without a second hop.
if (base === '/') {
  for (const page of [...existing, ...Object.keys(REDIRECTS)]) {
    const from = page ? `journey/${page}` : 'journey';
    if (existing.has(from)) continue;
    await redirect(from, REDIRECTS[page] ?? page);
  }
}
