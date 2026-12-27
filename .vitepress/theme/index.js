import { h } from 'vue';
import DefaultTheme from 'vitepress/theme-without-fonts';
import './style.css';

/** Shows a screenshot as large as the window allows; a click or Escape closes it. */
function showLarge(img) {
  const dialog = document.createElement('dialog');
  dialog.className = 'zoomed';
  dialog.setAttribute('aria-label', img.alt);
  const large = Object.assign(document.createElement('img'), { src: img.src, alt: img.alt });
  dialog.append(large);
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

const APP = 'https://github.com/Marvibe/marvite';
const Footer = () =>
  h('footer', { class: 'site-footer' }, [
    h('div', [
      h('p', 'Marvite is free software under the GPL, version 3 or later.'),
      h('a', { href: APP }, 'Source code'),
      h('a', { href: `${APP}/blob/HEAD/CHANGELOG.md` }, 'Changelog'),
      h('a', { href: 'mailto:question@marvite.app' }, 'question@marvite.app'),
    ]),
  ]);

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'layout-bottom': () => h(Footer) }),
  enhanceApp() {
    if (typeof document === 'undefined') return;
    document.addEventListener('click', (e) => {
      const img = e.target.closest?.('.zoom')?.querySelector('img');
      if (img) showLarge(img);
      if (e.target.closest?.('.find')) document.querySelector('.VPNavBarSearch button')?.click();
    });
  },
};
