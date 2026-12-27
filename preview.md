# What the preview can show

The preview understands markdown as used on GitHub, plus diagrams and math.

| Works | Doesn't work yet |
| --- | --- |
| Headings, lists, quotes, links, images | Footnotes |
| Tables, ~~strikethrough~~, task lists | Alert boxes such as `> [!NOTE]`, shown as normal quotes |
| Code blocks in color | Emoji names such as `:smile:`; type the emoji itself 🙂 |
| Mermaid diagrams | PlantUML diagrams |
| Math | |
| HTML inside markdown, without scripts and `<style>` blocks | |

**Front matter** (settings between `---` lines at the very top of a file, such as `title: My page`) stays in the file but
isn't shown in the preview, the outline or exports.

Straight quotes, `--` and `...` become typographic “quotes”, – and … in the preview. Your source isn't changed.

## Task lists

```markdown
- [x] Check the ferry times
- [ ] Pack rain jackets
```

Click a checkbox in the preview to tick it. This changes the source, so remember to save.

## Code

Name the language after the opening backticks:

````markdown
```python
print("Hello")
```
````

## Diagrams

A code block marked `mermaid` becomes a diagram:

````markdown
```mermaid
flowchart LR
    A[Viewpoint] --> B{Before 15:00?}
    B -- yes --> C[Lower pier]
    B -- no --> D[Upper pier]
```
````

This works for flowcharts, sequence and class diagrams, Gantt charts, pie charts and more. The
[Mermaid documentation](https://mermaid.js.org/intro/) lists them all.

If the diagram has a mistake, the preview shows the error message.

## Math

Marvite uses [KaTeX](https://katex.org/docs/supported.html), which understands most LaTeX math.

Within a line, use single dollar signs: `$e^{i\pi} + 1 = 0$`. Prices like $5 and $10 stay normal text.

On its own line, use double dollar signs:

```markdown
$$
t = \frac{d}{v} + \frac{h}{600}
$$
```

A code block marked `math` does the same.

## Links

- `[Plan](plan.md)` opens the file in a tab. This works for any text file, not only markdown.
- `[Photos](photos/)` shows the folder in the file tree.
- `[Costs](#costs)` jumps to the heading "Costs" in the same document. For longer headings, use lower case and replace
  spaces with hyphens: `#before-you-go`.
- Web links open in your browser.

A link such as `plan.md#costs` opens `plan.md`, but doesn't jump to the heading.

## Scrolling

Editor and preview scroll together, whichever one you scroll. Wide diagrams scroll sideways.
