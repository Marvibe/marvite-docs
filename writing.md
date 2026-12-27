# Writing markdown

New to markdown? [CommonMark's one-minute reference](https://commonmark.org/help/) covers the basics.

## Formatting

Select some text, or put the cursor in a word, and press:

| Shortcut | Result |
| --- | --- |
| `Ctrl+B` | **bold** |
| `Ctrl+I` | *italic* |
| `Ctrl+E` | `code`; several selected lines become a code block |
| `Ctrl+K` | a link |
| `Ctrl+Alt+1` to `Ctrl+Alt+6` | a heading of that level |
| `Ctrl+Alt+0` | no heading |

Pressing bold, italic, code or a heading level again takes it off. The same commands are under **Format** in the status
bar and in the editor's right-click menu, except headings 4 to 6, which only have shortcuts.

`Enter` in a list starts the next item.

## Tables

Choose **Format**, then **Insert table…**, and enter the number of columns and rows. Or type the first two lines
yourself:

```markdown
| Stage | Distance |
|---|---|
```

With the cursor in a table:

- `Tab` goes to the next cell and `Shift+Tab` to the previous one. The columns are lined up as you go.
- `Enter` goes to the next row, and adds one at the end.
- `Enter` in an empty last row leaves the table.

**Table** in the status bar adds, moves, deletes and aligns rows and columns. It only appears while the cursor is in a
table.

![The table menu](images/table-menu.png)

## Images

- **Paste** a screenshot, or an image file you copied in the file manager.
- **Drop** image files on the window. They land where you drop them in the text.
- Choose **Format**, then **Insert image…**.

Marvite copies the image to an `images` folder next to your document and adds a link to it. An image that is already in
the project stays where it is and is only linked. To use another folder, see
[Project settings](projects.md#project-settings).

Images can be up to 100 MB each.

## Spell check

Misspelled words are underlined in markdown and plain text files. Code, web addresses, file names and words in capitals
are left alone.

Right-click a marked word for suggestions, or to add it to your dictionary.

**Spelling** in the status bar turns the check on and off, and lets you choose languages. You can use several at once.

US English is included. For other languages, install a dictionary and restart Marvite. On Ubuntu and Debian, for example:

```bash
sudo apt install hunspell-de-de   # German
sudo apt install hunspell-uk      # Ukrainian
```

If you can't install packages, put the dictionary's `.aff` and `.dic` files in `~/.local/share/hunspell`.

## Writing with fewer distractions

Hide the file tree with `Ctrl+1` and the preview with `Ctrl+3`. Or hide the editor with `Ctrl+2` to just read. One panel
always stays.
