import { defineConfig } from 'vitepress';

const REPO = 'https://github.com/Marvibe/marvite-docs';
const APP = 'https://github.com/Marvibe/marvite';

export default defineConfig({
  lang: 'en',
  title: 'Marvite docs',
  description: 'How to use Marvite, a desktop editor for markdown, JSON and everyday code on Linux.',
  cleanUrls: true,
  // The pages are laid out for reading on GitHub, where README.md is the front page.
  rewrites: { 'README.md': 'index.md' },
  sitemap: { hostname: 'https://docs.marvite.app' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/marvite.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  ],
  markdown: {
    config(md) {
      // Files that aren't pages of the site, such as LICENSE, are on GitHub.
      md.core.ruler.push('repository_links', (state) => {
        for (const block of state.tokens) {
          for (const token of block.children || []) {
            if (token.type === 'link_open' && token.attrGet('href') === 'LICENSE') token.attrSet('href', `${REPO}/blob/main/LICENSE`);
          }
        }
      });
      // Screenshots are wider than the text; a click shows them in full (see theme/index.js).
      const image = md.renderer.rules.image;
      md.renderer.rules.image = (...args) => `<button type="button" class="zoom" title="Show larger">${image(...args)}</button>`;
    },
  },
  themeConfig: {
    logo: { src: '/marvite.svg', alt: '' },
    siteTitle: 'Marvite docs',
    nav: [
      { text: 'Home', link: 'https://marvite.app' },
      { text: 'Download', link: 'https://marvite.app/#download' },
    ],
    socialLinks: [{ icon: 'github', link: APP, ariaLabel: 'Marvite on GitHub' }],
    sidebar: [
      {
        text: 'Start here',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Install Marvite', link: '/install' },
          { text: 'Your first ten minutes', link: '/getting-started' },
        ],
      },
      {
        text: 'Guides',
        items: [
          { text: 'Projects, files and tabs', link: '/projects' },
          { text: 'Writing markdown', link: '/writing' },
          { text: 'What the preview can show', link: '/preview' },
          { text: 'Working with JSON', link: '/json' },
          { text: 'Code, HTML and text files', link: '/code' },
          { text: 'Finding things', link: '/search' },
          { text: 'Exporting to HTML and PDF', link: '/export' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Keyboard shortcuts', link: '/shortcuts' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Where Marvite keeps its data', link: '/data' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
    editLink: { pattern: `${REPO}/edit/main/:path`, text: 'Improve this page on GitHub' },
  },
});
