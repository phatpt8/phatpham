import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const clientRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const siteUrl = 'https://phatpt8.github.io/phatpham/';

// Match the blog's deliberately small, single-line frontmatter format.
export function readMetadata(markdown) {
  const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  return Object.fromEntries((frontmatter?.[1] ?? '').split('\n').flatMap((line) => {
    const colon = line.indexOf(':');
    return colon < 0 ? [] : [[line.slice(0, colon).trim(), line.slice(colon + 1).trim()]];
  }));
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function renderSocialPage(template, metadata, slug, base = '/') {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid post slug: ${slug}`);
  const title = metadata.title || slug;
  const description = metadata.excerpt || `Read ${title} by Phat Pham.`;
  const canonical = new URL(`blog/${slug}/`, siteUrl).href;
  const image = metadata.cover ? new URL(metadata.cover.replace(/^\//, ''), siteUrl).href : null;
  if (image && !/^https?:/.test(image)) throw new Error(`Invalid cover URL for ${slug}`);
  const meta = (attribute, name, value) => `    <meta ${attribute}="${name}" content="${escapeHtml(value)}" />`;
  const tags = [
    `    <link rel="canonical" href="${canonical}" />`,
    meta('name', 'description', description),
    meta('property', 'og:type', 'article'),
    meta('property', 'og:site_name', 'Phat Pham'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', canonical),
    meta('name', 'twitter:card', image ? 'summary_large_image' : 'summary'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
  ];
  if (metadata.date) tags.push(meta('property', 'article:published_time', metadata.date));
  if (image) {
    const alt = metadata.coverAlt || `Cover for ${title}`;
    tags.push(meta('property', 'og:image', image), meta('property', 'og:image:alt', alt),
      meta('name', 'twitter:image', image), meta('name', 'twitter:image:alt', alt));
    if (/^\d+$/.test(metadata.coverWidth ?? '') && /^\d+$/.test(metadata.coverHeight ?? '')) {
      tags.push(meta('property', 'og:image:width', metadata.coverWidth),
        meta('property', 'og:image:height', metadata.coverHeight));
    }
  }
  const articlePath = `${base}#/blog/${slug}`;
  // HashRouter needs the existing app route. Run before deferred Vite modules;
  // crawlers receive the metadata above without executing any JavaScript.
  const serializedPath = JSON.stringify(base).replace(/</g, '\\u003c');
  const serializedHash = JSON.stringify(`#/blog/${slug}`);
  const bridge = `    <script>history.replaceState(null, '', ${serializedPath} + location.search + ${serializedHash});</script>`;
  const fallback = `<noscript><main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><p><a href="${escapeHtml(articlePath)}">Open this article with JavaScript enabled</a></p></main></noscript>`;
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)} · Phat Pham</title>`)
    .replace('</head>', `${tags.join('\n')}\n${bridge}\n  </head>`)
    .replace('</body>', `${fallback}\n  </body>`);
}

export async function generateSocialPages({ root = clientRoot, base = process.env.GITHUB_ACTIONS ? '/phatpham/' : '/' } = {}) {
  const dist = path.join(root, 'dist');
  const template = await readFile(path.join(dist, 'index.html'), 'utf8');
  const postsDirectory = path.join(root, 'src/content/posts');
  const files = (await readdir(postsDirectory)).filter((file) => file.endsWith('.md'));
  for (const file of files) {
    const slug = file.slice(0, -3);
    const metadata = readMetadata(await readFile(path.join(postsDirectory, file), 'utf8'));
    const destination = path.join(dist, 'blog', slug);
    await mkdir(destination, { recursive: true });
    await writeFile(path.join(destination, 'index.html'), renderSocialPage(template, metadata, slug, base));
  }
  console.log(`Generated crawler-readable social pages for ${files.length} posts.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await generateSocialPages();
}
