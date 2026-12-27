# Working with JSON

A `.json` file opens with its text in the editor and a structured view next to it. You can edit in either one. The two
icons at the top left of the view switch between tree and grid.

## Tree

![A JSON file in the tree view](images/json-tree.png)

| To | Do this |
| --- | --- |
| Change a value | Click it. `true` and `false` switch right away. |
| Rename a key | Click it |
| Change a type, such as text to number | Click the type at the end of the row |
| Reorder, or move into another object or list | Drag the dots at the start of the row |
| Add, duplicate or delete | Use the buttons that appear on the row, or right-click it |
| See a row in the text | Click an empty part of the row |

While editing, `Enter` accepts and `Escape` cancels.

## Grid

The grid suits lists of similar items. Each item is a row and each key a column.

![A list of objects in the grid view](images/json-grid.png)

- Click a cell to change it. Clicking an empty cell adds that key to the row.
- Double-click a column's name to rename the key in every row.
- Click a nested value, such as `[3]` or `{4}`, to open it. The path at the top leads back.
- Below the table, add rows and columns.

From the tree, right-click an object or list and choose **Open in grid** to go straight to it.

## What happens to your text

Changes in the view only rewrite the part you changed. Everything else keeps its layout, key order and exact numbers,
however long they are. `Ctrl+Z` undoes changes in the view as well.

If the text isn't valid JSON, the view says where the problem is and waits until it is fixed. JSON has no comments, so a
file with comments shows an error there; you can still edit its text.

Lists show their first 500 entries, with a button for the rest.

## Format and Minify

**Format** puts every item on its own line. **Minify** removes all spaces and line breaks. Both can be undone.

## Checking against a schema

A [JSON Schema](https://json-schema.org/learn/getting-started-step-by-step) describes what a file should contain. Marvite
can check your file against one as you type.

Either name the schema in the file, relative to it:

```json
{
  "$schema": "trip.schema.json",
  "region": "Lake district"
}
```

or click **Schema** and then **Choose schema file…**. The schema must be in the project. Marvite remembers the choice in
the project settings; **Stop checking** in the same menu undoes it.

The button then shows a check mark, or the number of problems. Problems are listed above the data. Click one to jump to
its line.

Marvite supports drafts 4, 7, 2019-09 and 2020-12. It never downloads schemas, so for a `$schema` that starts with
`https://`, save a copy in your project and choose that.
