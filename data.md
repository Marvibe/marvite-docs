# Where Marvite keeps its data

Your documents stay where they are, as normal files. Besides them, Marvite stores:

| What | Where |
| --- | --- |
| Settings of a project | `.marvite/settings.json` in the project |
| Recent projects | `~/.config/dev.marvite.editor/recent-projects.json` |
| Words you added to the dictionary | `~/.config/dev.marvite.editor/dictionary.txt`, one word per line |
| Copies of unsaved changes | `~/.local/share/dev.marvite.editor/drafts/` |
| Theme, layout and open tabs | elsewhere in `~/.local/share/dev.marvite.editor/` |

Copies of unsaved changes are deleted when you save the file or close its tab. Only your user account can read them.

To start over, close Marvite and delete the two `dev.marvite.editor` folders. This also deletes any unsaved changes
waiting to be restored, and your added words.

## Network use

Marvite has no account, and collects no usage data. It works offline. It only uses the network when:

- a document shows images from the web, which are loaded from there
- you export an HTML page to PDF and the page uses content from the web
- you click a web link, which opens in your browser

## The settings file

You normally change these in [Project settings](projects.md#project-settings). In the file they look like this:

```json
{
  "startup": "last",
  "markdownOnly": false,
  "exclude": [".git", "node_modules", "target", "__pycache__"],
  "lineEndings": "auto",
  "imageFolder": "images",
  "schemas": {
    "/data/trips.json": "/schemas/trip.schema.json"
  },
  "version": 1
}
```

| Setting | Values |
| --- | --- |
| `startup` | `last`, `readme` or `none` |
| `markdownOnly` | `true` shows only markdown and JSON files in the tree |
| `exclude` | folder names, or paths that start with `/` |
| `lineEndings` | `auto`, `lf` or `crlf` |
| `imageFolder` | a folder next to the document, or in the project if it starts with `/` |
| `schemas` | JSON files and the schema each is checked against, as paths from the project folder |
| `version` | written by Marvite; leave it as it is |
