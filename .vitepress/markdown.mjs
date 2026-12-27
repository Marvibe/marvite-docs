import { icon } from './icons.mjs';

const REFERENCE = ['shortcuts', 'troubleshooting', 'data'];
const START = ['install', 'getting-started'];
const KEYS = /^(Ctrl|Alt|Shift|Tab|Enter|Escape|Esc|Del|F\d{1,2})(\+[^+\s]+)*$/;

/** Dresses up the plain markdown pages for the site, so that they stay plain to read and edit on GitHub. */
export function siteMarkdown(md, repo) {
  const html = (state, content) => Object.assign(new state.Token('html_block', '', 0), { content });
  const pageOf = (env) => (env.relativePath || '').replace(/\.md$/, '').replace('README', 'index');

  md.core.ruler.push('site', (state) => {
    const page = pageOf(state.env);
    const tokens = state.tokens;

    // Files that aren't pages of the site, such as LICENSE, are on GitHub.
    for (const block of tokens) {
      for (const token of block.children || []) {
        if (token.type === 'link_open' && token.attrGet('href') === 'LICENSE') token.attrSet('href', `${repo}/blob/main/LICENSE`);
      }
    }

    if (tokens[0]?.type !== 'heading_open') return;
    if (page !== 'index') {
      // The title goes on a strip of evening sky: morning for the first steps, night for the reference pages.
      const time = START.includes(page) ? 'morning' : REFERENCE.includes(page) ? 'night' : 'evening';
      const end = tokens.findIndex((t) => t.type === 'heading_close') + 1;
      tokens.splice(end, 0, html(state, '</div>\n'));
      tokens.unshift(html(state, `<div class="sky strip ${time}">\n`));
      return;
    }

    // On the front page, everything before the first section is the opening picture.
    const section = tokens.findIndex((t) => t.type === 'heading_open' && t.tag === 'h2');
    const image = tokens.findIndex((t) => t.children?.some((c) => c.type === 'image')) - 1;
    tokens.splice(section, 0, html(state, '</div>\n'));
    tokens.splice(image, 0, html(state, `<button type="button" class="find">${icon('search')}Search the docs</button></div>\n`));
    tokens.unshift(html(state, '<div class="sky opening"><div class="words">\n'));

    // The lists of pages get an icon each, and the text after the link becomes its description.
    for (const { type, children } of tokens) {
      const target = type === 'inline' && children[0]?.type === 'link_open' && /^\.?\/?([\w-]+)(\.md|\.html)?$/.exec(children[0].attrGet('href'));
      if (!target || !children[3]?.content.startsWith(': ')) continue;
      children[0].attrSet('class', 'page');
      children[1].type = 'html_inline';
      children[1].content = `${icon(target[1])}<span><b>${md.utils.escapeHtml(children[1].content)}</b>`;
      const text = children[3].content.slice(2);
      const note = Object.assign(new state.Token('html_inline', '', 0), {
        content: ` ${md.utils.escapeHtml(text[0].toUpperCase() + text.slice(1))}</span>`,
      });
      children.splice(2, 2, note, children[2]);
    }
  });

  // Screenshots are wider than the text; a click shows them in full (see theme/index.js).
  const image = md.renderer.rules.image;
  md.renderer.rules.image = (...args) => `<button type="button" class="zoom" title="Show larger">${image(...args)}</button>`;

  // Keyboard shortcuts look like keys.
  const code = md.renderer.rules.code_inline;
  md.renderer.rules.code_inline = (tokens, i, ...rest) => {
    const { content } = tokens[i];
    if (!KEYS.test(content)) return code(tokens, i, ...rest);
    return `<span class="keys">${content.split('+').map((key) => `<kbd>${md.utils.escapeHtml(key)}</kbd>`).join('+')}</span>`;
  };
}
