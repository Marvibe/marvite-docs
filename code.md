# Code, HTML and text files

## Formats

| Format | Extensions | Prettify |
| --- | --- | :---: |
| Markdown | `md` `markdown` `mdown` `mkd` `mdx` | |
| JSON | `json` | ✓ |
| HTML | `html` `htm` `xhtml` | ✓ |
| XML | `xml` `svg` `xsd` `xsl` `xslt` `rss` `plist` | ✓ |
| PHP | `php` `phtml` `phtm` `php3` `php4` `php5` `php7` `inc` | ✓ |
| JavaScript, JSX | `js` `mjs` `cjs` `jsx` | ✓ |
| TypeScript, TSX | `ts` `mts` `cts` `tsx` | ✓ |
| CSS, SCSS, Less | `css` `scss` `less` | ✓ |
| YAML | `yml` `yaml` | ✓ |
| Python | `py` `pyw` `pyi` | |
| Shell | `sh` `bash` `zsh` `ksh` | |
| Rust | `rs` | |
| C, C++, C# | `c` `h` `cpp` `cc` `cxx` `hpp` `hh` `hxx` `cs` | |
| Java, Kotlin | `java` `kt` `kts` | |
| Plain text | `txt` `text` `log` | |

Any other text file opens as plain text. Images, archives and other binary files can't be opened, nor can files over
20 MB.

Only markdown, JSON and HTML have a preview. For other files the editor takes the whole width.

![A Python file in the dark theme](images/code-dark.png)

New lines are indented the way the file already does it, with tabs or with spaces.

## Prettify

**Prettify** in the status bar, or `Alt+Shift+F`, tidies the layout of the open file. Marvite never does this on its own.
`Ctrl+Z` brings the old layout back.

If the file has a syntax error, it is left as it is and the message says where the error is.

## HTML preview

HTML files show as a page, with their local styles and images.

![An HTML page with the notice that scripts are off](images/html-preview.png)

Scripts never run in the preview. If the page has any, a yellow strip says so, because the page may then look different
in a browser.

## Encodings

Most files today are UTF-8. Older ones may not be, and Marvite detects that and saves them the way they were. The
encoding is shown at the right of the status bar.

Click it to:

- **Convert to UTF-8.** The file changes when you save it.
- **Read as…** another encoding, if letters look wrong. This only changes how the file is read.

If you type a character that the file's encoding can't store, Marvite asks whether to save the file as UTF-8.

## Line endings

Linux and macOS end lines with LF, Windows with CRLF. Marvite keeps what each file has, and shows it in the status bar.

To use one kind for the whole project, choose it in [Project settings](projects.md#project-settings). Files change when
you next save them.
