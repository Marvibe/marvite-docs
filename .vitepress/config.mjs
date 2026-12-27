import { defineConfig } from 'vitepress';
import { icon } from './icons.mjs';
import { siteMarkdown } from './markdown.mjs';

const REPO = 'https://github.com/Marvibe/marvite-docs';
const APP = 'https://github.com/Marvibe/marvite';

/** A line in the menu. */
const page = (name, text) => ({ text: `${icon(name)}${text}`, link: name === 'index' ? '/' : `/${name}` });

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
  markdown: { config: (md) => siteMarkdown(md, REPO) },
  transformPageData(data) {
    if (data.relativePath === 'index.md') Object.assign(data.frontmatter, { pageClass: 'front', aside: false, prev: false, next: false });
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
          page('index', 'Overview'),
          page('install', 'Install Marvite'),
          page('getting-started', 'Your first ten minutes'),
        ],
      },
      {
        text: 'Guides',
        items: [
          page('projects', 'Projects, files and tabs'),
          page('writing', 'Writing markdown'),
          page('preview', 'What the preview can show'),
          page('json', 'Working with JSON'),
          page('code', 'Code, HTML and text files'),
          page('search', 'Finding things'),
          page('export', 'Exporting to HTML and PDF'),
        ],
      },
      {
        text: 'Reference',
        items: [
          page('shortcuts', 'Keyboard shortcuts'),
          page('troubleshooting', 'Troubleshooting'),
          page('data', 'Where Marvite keeps its data'),
        ],
      },
    ],
    sidebarMenuLabel: 'All pages',
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
    editLink: { pattern: `${REPO}/edit/main/:path`, text: 'Improve this page on GitHub' },
  },
});
