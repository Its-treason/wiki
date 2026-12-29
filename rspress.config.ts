import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import wikiLink from '@flowershow/remark-wiki-link';
import { readdirSync } from 'node:fs';

const files = readdirSync('docs', { recursive: true })
  .map((f) => String(f).replaceAll('\\', '/'))
  .filter((f) => /\.mdx?$/.test(f));

// "blog/my-post.md" -> "/blog/my-post"
const permalinks = Object.fromEntries(
  files.map((f) => [
    f,
    '/' + f.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '$1'),
  ]),
);

// Images in docs/public are served from the site root: "dart.png" -> "/dart.png"
const images = readdirSync('docs/public', { recursive: true })
  .map((f) => String(f).replaceAll('\\', '/'))
  .filter((f) => /\.(png|jpe?g|gif|svg|webp|avif)$/i.test(f));

for (const f of images) {
  files.push(f);
  permalinks[f] = `/${f}`;
}

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  lang: 'en',
  title: 'Timons wiki',
  markdown: {
    remarkPlugins: [[wikiLink, { files, permalinks }]],
  },
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/its-treason/wiki',
      },
    ],
  },
});
