# Troubleshooting

## The window freezes, or the preview stays empty

This is usually the graphics driver, most often NVIDIA's own. Marvite works around the known problem by itself. If it
still happens, start it from a terminal like this:

```bash
WEBKIT_DISABLE_COMPOSITING_MODE=1 marvite
```

With the AppImage, write its file name in place of `marvite`.

If the automatic workaround itself causes trouble, `WEBKIT_DISABLE_DMABUF_RENDERER=0 marvite` turns it off.

## The AppImage doesn't start

- Make sure it may be run: `chmod +x Marvite_*.AppImage`
- If the message mentions FUSE, see [Install Marvite](install.md#the-appimage).
- On a distribution older than Ubuntu 24.04, it may not run at all.

## A file doesn't open

Marvite opens text files up to 20 MB. For anything else, it says that the file is binary or too large.

## Letters look wrong

The file's encoding was probably guessed wrong. Don't save it yet. Click the encoding in the status bar and try
**Read as** with the one that fits your language. See [Encodings](code.md#encodings).

## A file or folder is missing from the tree

- Names that start with a dot are never shown. Find such files with `Ctrl+P`.
- **Show only markdown and JSON files in the tree** may be on in the [project settings](projects.md#project-settings).
- Excluded folders are listed, but don't open. Right-click one and choose **Include in search**.

## Search doesn't find something

The file may be in an excluded folder, or a file type may be chosen below the search box. Also check whether **match
case**, **whole word** or **regular expression** is on.

## There is no language for the spell check

Install its Hunspell dictionary and restart Marvite. See [Spell check](writing.md#spell-check).

## I closed Marvite and it saved changes I didn't want

Closing the window saves all files. If you use git or have a backup, get the old version from there. Next time, close the
tab first and choose **Don't save**.

## Something else

Look through the [known issues](https://github.com/Marvibe/marvite/issues), or report a new one. Please include your
Marvite version (click the project name, then **About Marvite**), your Linux distribution, and what you did before the
problem appeared.
