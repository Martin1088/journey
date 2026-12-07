// Writes sitemap.xml (every indexable page with its language versions) and,
// when the site lives at the root of its host, robots.txt. Run after `ng build`.
//
// Everything comes from the prerendered pages themselves: the canonical link
// is the page's address, the hreflang links are its language versions. Pages
// marked noindex (redirects) are left out.

import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..', 'dist', 'journey-app', 'browser');

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name === 'index.html') out.push(full);
  }
  return out;
}

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const urls = [];
for (const file of await htmlFiles(ROOT)) {
  const html = await readFile(file, 'utf8');
  if (/<meta name="robots" content="noindex"/.test(html)) continue;
  const links = html.match(/<link rel="(?:canonical|alternate)"[^>]*>/g) ?? [];
  const canonical = links.map((l) => l.startsWith('<link rel="canonical"') && attr(l, 'href')).find(Boolean);
  if (!canonical) throw new Error(`no canonical link in ${file}`);
  const alternates = links.filter((l) => attr(l, 'hreflang')).map((l) => [attr(l, 'hreflang'), attr(l, 'href')]);
  urls.push({ loc: canonical, alternates });
}
urls.sort((a, b) => a.loc.localeCompare(b.loc));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(({ loc, alternates }) => [
    `  <url>`,
    `    <loc>${loc}</loc>`,
    ...alternates.map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`),
    `  </url>`,
  ].join('\n'))
  .join('\n')}
</urlset>
`;
await writeFile(join(ROOT, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${urls.length} pages`);

// robots.txt only counts at the root of a host (https://host/robots.txt).
const site = urls.find((u) => new URL(u.loc).pathname.split('/').filter(Boolean).length === 0)?.loc;
if (site && new URL(site).pathname === '/') {
  await writeFile(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
  console.log(`robots.txt: Sitemap ${site}sitemap.xml`);
} else {
  console.log('robots.txt skipped: the site is not at the root of its host (submit the sitemap in Google Search Console instead)');
}
