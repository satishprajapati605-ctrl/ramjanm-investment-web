import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const pages = readdirSync(root).filter((name) => extname(name) === '.html');
const issues = [];

for (const page of pages) {
  const file = resolve(root, page);
  const html = readFileSync(file, 'utf8');
  const h1s = [...html.matchAll(/<h1\b/gi)].length;
  if (h1s !== 1) issues.push(`${page}: expected one H1, found ${h1s}`);
  if (!/<html lang="en-IN">/i.test(html)) issues.push(`${page}: missing en-IN language`);
  if (!/<meta name="description"/i.test(html)) issues.push(`${page}: missing meta description`);
  if (!/<link rel="canonical"/i.test(html)) issues.push(`${page}: missing canonical link`);
  if (!/<script type="application\/ld\+json"/i.test(html)) issues.push(`${page}: missing structured data`);
  if (!/<main\b/i.test(html)) issues.push(`${page}: missing main landmark`);
  if (/href="#"/i.test(html)) issues.push(`${page}: contains empty hash link`);
  if (/lorem ipsum|pearo|envytheme|bigbasket/i.test(html)) issues.push(`${page}: contains legacy template text`);

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const ref = match[1];
    if (/^(?:https?:|mailto:|tel:|#|data:)/i.test(ref)) continue;
    const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
    if (!existsSync(resolve(dirname(file), clean))) issues.push(`${page}: missing local reference ${ref}`);
  }
}

if (!existsSync(resolve(root, 'sitemap.xml'))) issues.push('sitemap.xml: missing');
if (!existsSync(resolve(root, 'robots.txt'))) issues.push('robots.txt: missing');
const robots = readFileSync(resolve(root, 'robots.txt'), 'utf8');
if (!/Sitemap:/i.test(robots)) issues.push('robots.txt: missing sitemap reference');

const assetDir = resolve(root, 'assets', 'images');
const sourceRefs = new Set();
for (const page of pages) {
  sourceRefs.add(readFileSync(resolve(root, page), 'utf8'));
}
sourceRefs.add(readFileSync(resolve(root, 'scripts', 'build.mjs'), 'utf8'));
const referencedAssets = new Set();
for (const text of sourceRefs) {
  for (const match of text.matchAll(/assets\/images\/[^"'\\s)]+/g)) referencedAssets.add(match[0]);
}
if (existsSync(assetDir)) {
  for (const file of readdirSync(assetDir)) {
    const assetPath = `assets/images/${file}`;
    if (!referencedAssets.has(assetPath)) issues.push(`orphan asset: ${assetPath} is not referenced by the site`);
  }
}

if (issues.length) {
  console.error(issues.join('\n'));
  process.exit(1);
}

console.log(`Checked ${pages.length} pages: all local references and structural checks passed.`);
