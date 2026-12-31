import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { readMetadata, renderSocialPage, escapeHtml } from './generate-social-pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const template = '<html><head><title>Site</title><script type="module" src="/phatpham/assets/app.js"></script></head><body><div id="root"></div></body></html>';

test('metadata survives colons and is escaped in crawler-readable HTML', () => {
  const metadata = readMetadata('---\ntitle: Design: <script> & "intent"\nexcerpt: A "quote" & another <tag>\ncover: covers/example.jpg\ncoverAlt: Intent & result\ncoverWidth: 1200\ncoverHeight: 630\n---\nBody');
  const html = renderSocialPage(template, metadata, 'example', '/phatpham/');
  assert.match(html, /og:title" content="Design: &lt;script&gt; &amp; &quot;intent&quot;"/);
  assert.match(html, /name="description" content="A &quot;quote&quot; &amp; another &lt;tag&gt;"/);
  assert.match(html, /property="og:image" content="https:\/\/phatpt8.github.io\/phatpham\/covers\/example.jpg"/);
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /rel="canonical" href="https:\/\/phatpt8.github.io\/phatpham\/blog\/example\/"/);
  assert.match(html, /history.replaceState\(null, '', "\/phatpham\/" \+ location.search \+ "#\/blog\/example"\)/);
  assert.match(html, /<noscript>.*href="\/phatpham\/#\/blog\/example"/);
  assert.match(html, /src="\/phatpham\/assets\/app.js"/);
});

test('posts without covers still have a text social preview and local route', () => {
  const html = renderSocialPage(template, { title: 'No cover' }, 'no-cover');
  assert.match(html, /name="twitter:card" content="summary"/);
  assert.doesNotMatch(html, /property="og:image"/);
  assert.match(html, /"\/" \+ location.search \+ "#\/blog\/no-cover"/);
  assert.throws(() => renderSocialPage(template, {}, '../escape'), /Invalid post slug/);
});

test('every built post has a static canonical, title, preview, and working app assets', async () => {
  const postsDirectory = path.join(root, 'src/content/posts');
  const files = (await readdir(postsDirectory)).filter((file) => file.endsWith('.md'));
  for (const file of files) {
    const slug = file.slice(0, -3);
    const metadata = readMetadata(await readFile(path.join(postsDirectory, file), 'utf8'));
    const html = await readFile(path.join(root, 'dist/blog', slug, 'index.html'), 'utf8');
    assert.ok(html.includes(`property="og:title" content="${escapeHtml(metadata.title)}"`), slug);
    assert.ok(html.includes(`rel="canonical" href="https://phatpt8.github.io/phatpham/blog/${slug}/"`), slug);
    assert.match(html, /type="module"[^>]+src="[^\"]*\/assets\//, slug);
    assert.ok(html.includes(`#/blog/${slug}`), slug);
    assert.match(html, /<noscript>/, slug);
    if (metadata.cover) assert.match(html, /property="og:image" content="https:\/\//, slug);
  }
});
