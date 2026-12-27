# Projects, files and tabs

## Projects

A project is just a folder. Click the project name at the top left to:

- **Open folder…** (`Ctrl+O`)
- start a **New project…** (`Ctrl+Shift+N`). The folder you choose becomes the project. It is created if it doesn't
  exist, and files already in it are kept.
- **Open file…** (`Ctrl+Shift+O`), for a single file from anywhere. It opens next to your project's files.
- go back to a recent project
- change **Project settings…**, or **Close project**

Switching or closing a project saves your unsaved files first.

To take a project off the recent list, close the open project and click the × next to its name on the start screen.

## The file tree

Click a file to open it. Right-click a file or folder for more:

| Action | Shortcut |
| --- | --- |
| New file | `Ctrl+N` |
| New folder | |
| Rename | `F2` |
| Move to trash | `Del` |
| Copy path | |
| Exclude a folder from search, or include it again | |

A new file goes into the selected folder. If you give it a name without an extension, Marvite adds `.md`.

The tree follows changes made by other programs. Files and folders whose names start with a dot are not shown, but
[search](search.md) does find them. In very large projects the tree stops at 20,000 entries; excluding folders you don't
need helps.

## The outline

The second icon above the tree shows the headings of a markdown document, or the keys of a JSON file. Click one to jump
to it. The section your cursor is in is highlighted.

## Tabs

- Switch with `Ctrl+Tab` and `Ctrl+Shift+Tab`.
- Close with `Ctrl+W`, the ×, or a middle click.
- Drag to reorder.
- Right-click to close others, close saved ones, or show the file in the tree.

## Saving

| To | Do this |
| --- | --- |
| Save the open file | `Ctrl+S` |
| Save all files | `Ctrl+Shift+S` |
| Save as you type | Turn on **Autosave** in the status bar |
| Throw changes away | Close the tab and choose **Don't save** |

Unsaved files are orange in the tabs and in the tree, and so are the folders they are in. You can switch between tabs
without saving.

**Closing the window saves everything**, without asking. You are only asked if a file can't be saved.

If another program changes a file you have open, Marvite loads the new version. If you have unsaved changes in it, they
are kept instead, and a message says so.

### After a crash

While you type, Marvite keeps a copy of your unsaved changes. If it or the computer crashes, the next start offers to
restore them. Restored changes are not saved yet, so you can look first. **Not now** keeps the copies for the next time.

## Project settings

Click the gear above the file tree.

![The project settings](images/project-settings.png)

- **When the project opens:** bring back the files from last time, open `README.md`, or open nothing.
- **Show only markdown and JSON files in the tree:** hides everything else.
- **Line endings of saved files:** see [Line endings](code.md#line-endings).
- **Folder for pasted and dropped images:** `images` means a folder next to each document, `/images` means one folder for
  the whole project.
- **Excluded folders:** these are not searched and can't be opened in the tree. A name such as `build` covers every folder
  called that; `/docs/old` means that one folder.

The settings are saved in the project, in `.marvite/settings.json`. If you share the project through git, you can commit
that file to share the settings, or ignore it to keep them to yourself.
