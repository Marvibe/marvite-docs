# Finding things

| To find | Press |
| --- | --- |
| Text in the open file | `Ctrl+F` |
| Text in the open file, and replace it | `Ctrl+H` |
| Text in all files of the project | `Ctrl+Shift+F` |
| A file by its name | `Ctrl+P` |

## In the open file

Type in the box to jump to the first match. `Enter` or `F3` goes to the next one, `Shift+Enter` or `Shift+F3` to the
previous one, and `Escape` closes the box.

The buttons in the box are **match case** (`Aa`), **whole word** (`ab`) and **regular expression** (`.*`).

To replace, press `Ctrl+H`. `Enter` in the second box replaces one match, `Ctrl+Enter` replaces all. With regular
expressions on, `$1` stands for the first group. For example, find `(\d+) km` and replace it with `$1 kilometers`.

## In all files

![Search results in the left panel](images/search.png)

Results appear on the left, grouped by file. Click one to open it. Below the search box you can limit the search to one
file type.

Marvite searches every text file, including hidden ones and changes you haven't saved. It skips binary files and
excluded folders. At first these are `.git`, `node_modules`, `target` and `__pycache__`. To exclude another folder,
right-click it in the tree and choose **Exclude from search**, or edit the list in
[Project settings](projects.md#project-settings).

At most 200 matches per file and 2,000 in all are shown.

You can't replace text in all files at once.

## By file name

Press `Ctrl+P` and type a few letters of the name. They don't have to be next to each other: `lklp` finds
`lake-loop.md`. Choose with the arrow keys and `Enter`. Before you type, the files you used last are at the top.
