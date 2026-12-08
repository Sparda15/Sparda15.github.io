// Check the actual static output: routes, fragments, local assets and metadata.
// No network requests or browser dependencies are needed.
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('dist');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(join(dir,e.name)) : join(dir,e.name)))).flat();
}
const files = await walk(root);
const htmlFiles = files.filter(f => f.endsWith('.html'));
let references = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const label = relative(root, file);
  assert.match(html, /<html[^>]+lang="en"/, `${label}: language`);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${label}: one h1`);
  for (const token of ['name="description"', 'name="author"', 'property="og:title"', 'property="og:description"', 'rel="canonical"', 'id="main"']) {
    assert.ok(html.includes(token), `${label}: missing ${token}`);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${label}: duplicate IDs`);
  // Astro can serialize empty alt text as a bare `alt` attribute (valid HTML).
  for (const img of html.matchAll(/<img\b[^>]*>/g)) assert.match(img[0], /\salt(?:="[^"]*"|(?=\s|>))/, `${label}: image alt`);
  for (const control of html.matchAll(/\baria-controls="([^"]+)"/g)) {
    for (const id of control[1].split(/\s+/)) assert.ok(ids.includes(id), `${label}: missing controlled element ${id}`);
  }
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|data:|tel:)/.test(url)) continue;
    assert.ok(url !== '#', `${label}: placeholder link`);
    const [path, fragment] = url.split('#');
    const clean = decodeURIComponent(path.split('?')[0]);
    let target = clean ? (clean.startsWith('/') ? resolve(root, '.' + clean) : resolve(dirname(file),clean)) : file;
    assert.ok(target.startsWith(root), `${label}: path escapes dist`);
    const info = await stat(target).catch(() => null);
    assert.ok(info, `${label}: missing asset or page ${url}`);
    if (info.isDirectory()) target = join(target,'index.html');
    await stat(target);
    if (fragment && target.endsWith('.html')) {
      const body = await readFile(target,'utf8');
      assert.ok(body.includes(`id="${decodeURIComponent(fragment)}"`), `${label}: missing fragment ${url}`);
    }
    references++;
  }
}
const projectFiles = htmlFiles.filter(f => relative(root,f).replaceAll('\\','/').startsWith('projects/') && relative(root,f).replaceAll('\\','/') !== 'projects/index.html');
assert.ok(projectFiles.length >= 5, 'Project detail routes must exist');
for (const file of projectFiles) {
  const html = await readFile(file,'utf8');
  assert.ok(html.includes('ON THIS PAGE'), 'Project table of contents');
}
for (const file of ['robots.txt','sitemap-index.xml','sitemap-0.xml','404.html']) await stat(join(root,file));
const robots = await readFile(join(root,'robots.txt'),'utf8');
assert.ok(robots.includes('https://sparda15.github.io/sitemap-index.xml'));
console.log(`Verified ${htmlFiles.length} HTML pages, ${projectFiles.length} project details and ${references} local references; metadata, IDs, image alt attributes, sitemap and robots.txt passed.`);
