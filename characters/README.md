# Design a character

Every character is an SVG drawn on a grid of **16 squares across and 22 down**. Players can pick any of them, and they also turn up working in the offices.

![Spec sheet showing a character on the 16 by 22 grid](spec-sheet.svg)

## The spec

| | |
| --- | --- |
| File | SVG |
| Artboard | **160 × 220 px**, one character per file |
| One game pixel | A **10 × 10 px** square |
| Grid | 16 columns × 22 rows |
| Position | Centred, facing forward, feet on the bottom row (row 22) |
| Background | None. Leave empty squares empty |
| Fills | Solid colours at 100% opacity, about 5 to 8 per character |
| Not allowed | Placed photos or bitmaps, live text |
| Avoid | Gradients, strokes, curves, blurs, transparency. The game takes one flat colour from the middle of each square |
| File name | Lowercase, hyphens, no spaces, like `maya-lee.svg` |

Characters appear on cream, gold, orange, teal, brown and near-black. A character that relies on one of those colours alone can vanish, so test it (see below).

## Set up in Illustrator

1. Download [`template.svg`](template.svg) and open it. It has the artboard, the grid and swatches of the game's colours beside the artboard.
2. Go to **Settings (or Preferences) > Guides & Grid**. Set **Gridline every** to `10 px` and **Subdivisions** to `1`.
3. Turn on **View > Snap to Grid**.
4. Draw on the `character` layer with the Rectangle Tool, with a fill and no stroke. Rectangles can be longer than one square, as long as their edges sit on the grid.
5. Leave the `guides` layer alone. The game ignores any layer whose name starts with `guides`, so you don't have to delete it.
6. Choose **File > Export > Export As**, pick **SVG** and tick **Use Artboards**. Set **Styling** to **Presentation Attributes** and **Object IDs** to **Layer Names**.

Inkscape, Figma and Affinity Designer also work. Keep the 160 × 220 artboard and snap to a 10 px grid. If your app doesn't keep layer names, delete the guides before exporting.

## Test it before handing it in

Open `characters.html` on the live game and choose your file. It shows the character at game size on every background and lists anything to fix, with the column and row. The file stays on your computer; nothing is uploaded.

## Add it to the game

1. In this folder on GitHub, choose **Add file > Upload files**, drop in the SVG and commit.
2. Open [`list.md`](list.md), click the pencil and add a line:

   ```
   - maya-lee.svg: Maya the illustrator, by Sam
   ```

3. Commit. The character appears in the game within a few minutes.

To remove a character, delete its line. The site is public, so check with students before using their names; a first name, initials or no credit all work.

## Colours

Matching these keeps everyone in the same world, but any solid colour works.

| Name | Hex |
| --- | --- |
| Ink | `#17111c` |
| Cream | `#f8e9c6` |
| White | `#ffffff` |
| Red | `#c8321f` |
| Orange | `#dd6a2b` |
| Gold | `#e9aa35` |
| Yellow | `#f3c64f` |
| Teal | `#1d6a68` |
| Navy | `#33405e` |
| Sage | `#a9b8a8` |
| Grey | `#7a7f86` |
| Brown | `#6d3b22` |
| Dark red | `#54201a` |
| Plum | `#3a2030` |
| Skin 1 | `#eab48a` |
| Skin 1 shadow | `#c98a62` |
| Skin 2 | `#b97a4e` |
| Skin 2 shadow | `#94592f` |
| Skin 3 | `#7a4a2e` |
| Skin 3 shadow | `#59331f` |

## Files here

- `spec-sheet.svg`: the picture above, handy for printing
- `template.svg`: start here
- `list.md`: who is in the game
- `art-director.svg`, `copywriter.svg`: the two original characters, useful to open and take apart
