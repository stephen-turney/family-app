# Christmas pixel art

Eleven transparent PNG decorations prepared from the user's December 1, 2026
screenshots using the built-in image generation tool's background extraction.
The original screenshots are preserved in
[references/christmas/originals](../../../../references/christmas/originals/).

Each decoration has a 320 × 320 transparent canvas, centered artwork, and at
least 16 pixels of padding. White artwork details remain opaque, including the
snowman, Santa's beard, whipped cream, icing, snowflakes, candy-cane stripes,
and stocking cuff. The wreath center and mug handle are transparent. The snow
globe's gray glass and white snow remain opaque.

Faint stray pixels were removed and alpha normalized to 0 or 255. Assets use
nearest-neighbor resizing and optimized PNG color palettes. Use
`image-rendering: pixelated` when displaying them at other sizes.

## Files and sprite sheet

Use individual PNG imports for simple decorations, or `christmas-sprites.png`
for a shared 4-column × 3-row sheet (1280 × 960). Cells are 320 × 320 and the
last cell is empty. Coordinates and file metadata are in `manifest.json`.

| Row | Column 1 | Column 2 | Column 3 | Column 4 |
| --- | --- | --- | --- | --- |
| 1 | `gift.png` | `wreath.png` | `cocoa-mug.png` | `gingerbread.png` |
| 2 | `snow-globe.png` | `stocking.png` | `christmas-tree.png` | `snowman.png` |
| 3 | `reindeer.png` | `santa.png` | `candy-canes.png` | Empty |

For CSS sprite backgrounds use `background-size: 400% 300%`, column positions
`0%`, `33.333333%`, `66.666667%`, `100%`, and row positions `0%`, `50%`, `100%`.

- [Preview on light and dark surfaces](../../../../references/christmas/christmas-assets-preview.png)
- [Extraction prompts](../../../../output/imagegen/christmas/prompts.md)

The decorations are used on member cards and routine panels when Christmas is
selected in Settings. Switching themes does not change saved family data.

## Snowy landscape

`winter-background-balanced-preview.png` is the user-selected Christmas home
banner: a snowy field, evergreens, a warm cottage, and Santa flying with his
reindeer in the central background. It balances deliberate, clean pixel shapes
with layered snow shading, branch structure, and warm cottage lighting. The
approved simplified scene and the detailed `winter-background-v6.png` scene are
retained as separate assets.

The original landscape was generated with the built-in image generation tool
using the Thanksgiving landscape as the primary style reference and these
Christmas sprites as a supporting reference. A targeted second edit simplifies
Santa, the reindeer, and the snowman using the user's original character sprites
as references. The user
then requested that Santa face right toward the reindeer while driving, with a
moon in the sky behind him. Following a larger-moon revision, a distance revision
places the whole flight farther away, reducing Santa, the sleigh, and all three
flying reindeer to about 45% of their previous size. The warm yellow moon is
about 20% smaller and remains centered behind the whole flying group. The v6
revision removes crater marks, leaving a plain moon with its size, position,
and warm yellow color preserved. Two small grazing deer use simple coarse pixel
shapes in the distant background near the
tree line, leaving the foreground snowy field open. Earlier scenes
`winter-background.png`, `winter-background-v2.png`, `winter-background-v3.png`,
`winter-background-v4.png`, and `winter-background-v5.png` are retained. The compact
central flight remains visible in phone crops.

- [Current approved balanced scene](../../../../output/imagegen/christmas/winter-background-balanced-preview.png)
- [Balanced variant prompt and reference roles](../../../../output/imagegen/christmas/winter-balanced-preview-prompt.md)

## Animated homepage scene

`ChristmasScene.jsx` uses the approved `winter-background-balanced-preview.png`
as its base. Two soft masks bring in clean sky from `winter-background-animation.png`
above the chimney and where the flying team was painted across the moon.
Two small clearing patches cover the painted field deer. Their animated
replacements share the [grazing deer Pixelorama project](../../../../art/christmas/grazing-deer/).
They face each other and take turns walking while the other deer chews.

`ChristmasFlight.jsx` uses the [reindeer Pixelorama project and export](../../../../art/christmas/reindeer-flight/)
and the [Santa driving cels](../../../../art/christmas/santa-driving/).
`reindeer-team.png` contains the ordinary reindeer in the top row and the
red-nosed leader below. The three animals start two poses apart. Each hand
pose in `santa-driving.png` has a matching rein path from the mitten to
the attachment point on each harness.

- [Background preparation prompts and method](../../../../output/imagegen/christmas/winter-animation-background-prompts.md)
- [Detailed scene with smooth moon](../../../../output/imagegen/christmas/winter-background-v6.png)
- [Smooth moon edit prompt](../../../../output/imagegen/christmas/winter-smooth-moon-prompt.md)
- [Previous scene with distant Santa and smaller moon](../../../../output/imagegen/christmas/winter-background-v5.png)
- [Distant flight edit prompt](../../../../output/imagegen/christmas/winter-distant-flight-prompt.md)
- [Previous scene with larger moon and grazing deer](../../../../output/imagegen/christmas/winter-background-v4.png)
- [Larger moon and field deer edit prompt](../../../../output/imagegen/christmas/winter-large-moon-deer-prompt.md)
- [Previous scene with driving Santa and moon](../../../../output/imagegen/christmas/winter-background-v3.png)
- [Santa and moon edit prompt](../../../../output/imagegen/christmas/winter-santa-moon-prompt.md)
- [Previous scene with refined characters](../../../../output/imagegen/christmas/winter-background-v2.png)
- [Character edit prompt and reference inputs](../../../../output/imagegen/christmas/winter-character-refinement-prompt.md)
- [Original generated image](../../../../output/imagegen/christmas/winter-background.png)
- [Original landscape prompt](../../../../output/imagegen/christmas/winter-landscape-prompt.md)

## Whole-scene comparison variant

`winter-background-handcrafted-preview.png` explores extending the characters'
simple, deliberately drawn pixel style to the entire environment: broader flat
color clusters, a more restrained palette, simpler snowbanks, tiered tree shapes,
and clear cottage/fence geometry. It is saved separately alongside the detailed
v6 scene and the current balanced banner above.

- [Comparison artwork](../../../../output/imagegen/christmas/winter-background-handcrafted-preview.png)
- [Generation prompt and reference roles](../../../../output/imagegen/christmas/winter-handcrafted-preview-prompt.md)

The user approved this simplified version and requested that it be kept. A
separate `winter-background-balanced-preview.png` explores the midpoint between
its clean shapes and the v6 scene's richer shading, depth, and atmosphere.
The user selected the balanced version for the Christmas theme. Both variants
are retained, and the home banner now uses the balanced artwork.

- [Selected balanced artwork](../../../../output/imagegen/christmas/winter-background-balanced-preview.png)
- [Balanced variant prompt and reference roles](../../../../output/imagegen/christmas/winter-balanced-preview-prompt.md)
