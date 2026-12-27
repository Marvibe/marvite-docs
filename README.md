# Marvite documentation

Marvite is a desktop editor for markdown, JSON and everyday code. It shows your project's files, the source text and a
live preview side by side. It runs on Linux and is free software.

![Marvite with the file tree on the left, markdown source in the middle and the live preview on the right](images/overview.png)

## Start here

- [Install Marvite](install.md): the .deb package or the AppImage, updates
- [Your first ten minutes](getting-started.md): open a folder, look around, write something

## Guides

- [Projects, files and tabs](projects.md): the file tree, saving, project settings
- [Writing markdown](writing.md): formatting, tables, images, spell check
- [What the preview can show](preview.md): diagrams, math, task lists, links
- [Working with JSON](json.md): tree and grid views, schemas
- [Code, HTML and text files](code.md): formats, Prettify, encodings, line endings
- [Finding things](search.md): in one file, in all files, by file name
- [Exporting to HTML and PDF](export.md): share a document as one file

## Reference

- [Keyboard shortcuts](shortcuts.md): every key, by task
- [Troubleshooting](troubleshooting.md): when something doesn't work
- [Where Marvite keeps its data](data.md): settings, recovered edits, how to start over

These pages describe Marvite 0.1.0.

## Improving these docs

Every page is a plain markdown file, so you can edit it in Marvite: open this folder as a project. Screenshots are in
`images/`. If something here is wrong or missing, please [open an issue](https://github.com/Marvibe/marvite-docs/issues)
or send a pull request. Problems with the app itself belong in the
[app's issue tracker](https://github.com/Marvibe/marvite/issues).

The website [docs.marvite.app](https://docs.marvite.app) is built from these pages with
[VitePress](https://vitepress.dev) and updates itself when a change reaches the `released` branch. To see it on your
computer, install [Node.js](https://nodejs.org) 22 or newer and run `npm install`, then `npm run dev`. A new page also
needs a line in the menu, in `.vitepress/config.mjs`.

## License

Marvite and this documentation are available under the GNU General Public License, version 3 or (at your option) any
later version. See [LICENSE](LICENSE).
