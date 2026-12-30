import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { prefissoBase } from './src/lib/rehype-base.mjs';

// Indirizzo del sito. Con GitHub Pages «di progetto» il sito vive in /ia_semplice;
// con un dominio proprio basta impostare SITO_URL=https://… e SITO_BASE=/ nella build.
const site = process.env.SITO_URL || 'https://fraba94.github.io';
const base = process.env.SITO_BASE || '/ia_semplice';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [prefissoBase, { base }]],
    }),
  },
});
