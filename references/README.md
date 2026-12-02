# Project references

## Reports spacing and recalculation — November 6, 2026

User-provided screenshot: [Original Reports layout](reports/original-spacing.png).

The screenshot shows “Generate report now” touching the first saved report. Add
space below that button and place a “Recalculate” button immediately to the left
of each report's “Delete” button. Recalculation should use the current checkboxes
from that saved report's week and replace its saved totals so retroactive checks
are reflected.

## Theme row and dropdown arrow — November 6, 2026

User-provided screenshot: [Original Theme layout below Backup/Restore](themes/original-layout.png).

Keep the Theme heading and current-theme dropdown on one line, with the dropdown
aligned to the right like the Backup/Restore actions above it. Move the arrow
inward from the dropdown's right edge with padding. Keep other theme names hidden
until the dropdown opens.

## Thanksgiving theme — November 6, 2026

The user approved the generated pixel art and requested a Thanksgiving theme using those
images and their colour palette. Keep the autumn countryside background and the transparent
nine-decoration sheet as the visual reference; use warm cream, brown, pumpkin orange,
mustard gold, olive, and cranberry. The theme remains selectable alongside Default and Spooky.

- [Approved autumn background](../output/imagegen/thanksgiving/autumn-background.png)
- [Approved transparent decoration sheet](../output/imagegen/thanksgiving/thanksgiving-sprites.png)
- [Original generation prompts](../output/imagegen/thanksgiving/prompts.md)

The application copies are in `client/src/assets/thanksgiving/`. Decorations are displayed
as sprite-sheet cells, preserving the original generated artwork.

Follow-up: keep the banner as artwork only, with no overlaid text. The top bar's
seasonal label reads “Give Thanks”.

## npm vulnerability warnings — November 9, 2026

User-provided [deployment and npm error log](npm-vulnerabilities/deployment-log.txt).
The log reports five client and three server vulnerabilities, followed by ENOLOCK
when npm audit fix was run at the repository root. Audit/install commands belong
in client/ and server/, which each contain their own package-lock.json.

## Custom report calendar — November 9, 2026

- [Original custom report dialog](reports/custom-report-original.png)
- [Adjacent-month calendar reference](reports/calendar-adjacent-month-reference.png)

Use Monday–Sunday weeks and fill partial weeks with selectable dates from the
previous and next months. Remove the date summary and explanatory text below the
calendar. Highlight the full range only once the end date is selected. Keep the
Cancel and Generate Report buttons.

## Custom report calendar sizing — November 9, 2026

User-provided [six-week calendar reference](reports/calendar-six-week-sizing.png).

Keep the selector the same size across months by reserving six week rows. Render
only the four, five, or six weeks the month needs, leaving unused rows blank.
Remove the visible "Custom report" title. Center the month navigation and size its
label space from "September 20XX" so the arrows sit close to the label and stay in
fixed positions when changing months.

Follow-up: remove the bottom Cancel button, leaving Generate Report as the only
footer action. Keep the existing close button at the top.

## Christmas pixel art assets — December 1, 2026

The user supplied these eleven pixel art screenshots for the Christmas theme.
Remove their backgrounds and prepare transparent assets while preserving each
original design, pixel art style, and internal white details. The untouched
screenshots below are visual references for the asset preparation request.

- [Gift](christmas/originals/gift.png)
- [Wreath](christmas/originals/wreath.png)
- [Cocoa mug](christmas/originals/cocoa-mug.png)
- [Gingerbread](christmas/originals/gingerbread.png)
- [Snow globe](christmas/originals/snow-globe.png)
- [Stocking](christmas/originals/stocking.png)
- [Christmas tree](christmas/originals/christmas-tree.png)
- [Snowman](christmas/originals/snowman.png)
- [Reindeer](christmas/originals/reindeer.png)
- [Santa](christmas/originals/santa.png)
- [Candy canes](christmas/originals/candy-canes.png)

Prepared outputs:

- [Light/dark transparency preview](christmas/christmas-assets-preview.png)
- [Application assets and sprite-sheet guide](../client/src/assets/christmas/README.md)
- [Background-extraction prompts](../output/imagegen/christmas/prompts.md)

### Stocking navigation

Use the [prepared stocking](../client/src/assets/christmas/stocking.png) for the
Christmas theme's previous/next day controls on Home and the task checklists.
Keep both stockings hanging upright: the original artwork's toe points left for
previous, and a horizontal mirror points right for next. Preserve the supplied
pixel art and the existing labeled navigation buttons.

## Christmas knit patterns — December 1, 2026

The user supplied two knit-pattern screenshots and requested that their patterns
be extrapolated into the Christmas theme:

- Navy and ivory Nordic knit: stepped diamond rosettes, eight-point snowflakes,
  and alternating light and dark bands. Original supplied path:
  `/Users/stephenturney/Desktop/Screenshot 2026-12-01 at 4.09.25 PM.png`
  (the source file was no longer available on disk when archiving references).
- [Red and ivory Fair Isle reference](christmas/patterns/red-ivory-knit-reference.png):
  repeating snowflakes, stepped zigzags, checker stitches, and tiny snow dots.

Use crisp square-grid motifs in seamless SVG patterns, with navy/ivory bands on
member cards and routine panels and a red/ivory home banner. Keep text and
interactive controls on solid surfaces. The source SVGs live in
`client/src/assets/christmas/knit-navy.svg` and `knit-red.svg`.

## Christmas snowy landscape — December 1, 2026

The user requested a reimagined Christmas theme: keep the snowflake as the
Settings button and create a snowy field with Santa flying with his reindeer
in the background. Use the existing Christmas pixel-art assets and create new
art as needed, matching the cozy landscape style of the Thanksgiving theme.
This direction replaces the knit-heavy banner and panel treatment above.

- [Thanksgiving landscape style reference](../client/src/assets/thanksgiving/autumn-background.png)
- [Existing Christmas sprite references](christmas/christmas-assets-preview.png)
- [Generated snowy Christmas landscape](../output/imagegen/christmas/winter-background.png)
- [Final prompt, reference roles, and generation method](../output/imagegen/christmas/winter-landscape-prompt.md)

The banner remains artwork only. Santa and the reindeer stay together in the
center of the sky so they remain visible on phones. The app uses snowy blue
surfaces, a navy top bar, cranberry and evergreen accents, and the original
Christmas sprites on member cards and routine panels. The existing snowflake
Settings control and selectable theme behavior are preserved.

### Character refinement

The user approved the house, trees, snowy field, sky, presents, and fence, but
felt Santa, the reindeer, and the snowman looked too AI-created. Preserve the
landscape while giving those characters simpler, deliberately drawn pixel-art
shapes, clearer faces and anatomy, limited shading, and individual poses.
Use the supplied original Santa, reindeer, and snowman screenshots as character
style references. This request applies to the landscape characters; keep the
existing snowflake Settings button.

- [Character revision prompt and original sprite references](../output/imagegen/christmas/winter-character-refinement-prompt.md)
- [Landscape with refined characters](../client/src/assets/christmas/winter-background-v2.png)

### Santa's driving pose and moon

The user said the refined characters looked better and requested that Santa face
right toward the reindeer while driving, rather than facing the viewer and
waving. Add a moon in the sky behind Santa, preserving the snowy landscape and
the simpler pixel-art character style.

- [Landscape with driving Santa and moon](../client/src/assets/christmas/winter-background-v3.png)
- [Santa and moon revision prompt](../output/imagegen/christmas/winter-santa-moon-prompt.md)

### Larger yellow moon and grazing deer

The user first requested a moon about three times larger in diameter and
yellower, behind Santa and the sleigh, plus two deer grazing in the snowy field.
The next refinement enlarged the moon a little more again (about 20–25%) and
centers it behind Santa, the sleigh, and all three flying reindeer as one whole
group. Make the two grazing deer much smaller, with simpler coarse pixel shapes,
farther away near the distant tree line, leaving the foreground snowy field
open. Retain Santa's driving pose and the established winter landscape.

- [Landscape with larger moon and grazing deer](../client/src/assets/christmas/winter-background-v4.png)
- [Larger moon and field deer revision prompt](../output/imagegen/christmas/winter-large-moon-deer-prompt.md)

### More distant Santa and smaller moon

The user requested that Santa appear farther back in the background, like the
grazing deer, and that the moon be a little smaller. Reduce the whole flight—
Santa, the sleigh, and all three flying reindeer—to about 45% of its previous
size while retaining the forward-driving pose. Reduce the warm yellow moon
by about 20%, keeping it centered behind the whole flying group. Preserve the
two distant grazing deer and the established scenery.

- [Landscape with distant Santa and smaller moon](../client/src/assets/christmas/winter-background-v5.png)
- [Distant flight revision prompt](../output/imagegen/christmas/winter-distant-flight-prompt.md)

### Plain moon without craters

The user requested removing the moon's crater marks. Keep the moon plain while
preserving its warm yellow color, size, position behind the distant flying group,
and the rest of the Christmas scene.

- [Detailed landscape with smooth moon](../client/src/assets/christmas/winter-background-v6.png)
- [Smooth moon revision prompt](../output/imagegen/christmas/winter-smooth-moon-prompt.md)

### Whole-scene style exploration

The user requested the same "humanization" previously applied to the snowman,
Santa, and reindeer across the whole image, to see the result. Create a separate
comparison variant with deliberate coarse pixel shapes, fewer colors and shading
details, simpler snowbanks and tree branches, and clearer house/fence geometry.
Keep the approved composition, plain yellow moon, distant flight, and two tiny
grazing deer. The crater-free v6 scene was retained as the detailed reference
during this exploration.

- [Whole-scene comparison artwork](../client/src/assets/christmas/winter-background-handcrafted-preview.png)
- [Style exploration prompt and source references](../output/imagegen/christmas/winter-handcrafted-preview-prompt.md)

### Balanced whole-scene variant

The user approved the simplified whole-scene image and requested keeping it,
then asked for a second version that splits the difference between that image
and the detailed crater-free v6 scene. Preserve the simplified artwork and save
another comparison variant with clean pixel shapes plus moderate environmental
shading, snowbank depth, branch structure, and warm cottage lighting.

The user selected the balanced version for the Christmas theme and requested
committing and pushing the finished changes. The current home banner uses
`winter-background-balanced-preview.png`. Keep the approved simplified scene
and detailed v6 scene as separate retained assets.

- [Approved simplified scene](../client/src/assets/christmas/winter-background-handcrafted-preview.png)
- [Current approved balanced scene](../client/src/assets/christmas/winter-background-balanced-preview.png)
- [Balanced variant prompt and input roles](../output/imagegen/christmas/winter-balanced-preview-prompt.md)

## Christmas knit top bar — December 1, 2026

Replace the Christmas theme's blue top bar with the
[red-and-ivory Fair Isle pattern](christmas/patterns/red-ivory-knit-reference.png).
Use cream panels with cranberry serif lettering for the family name and the
snowflake Settings control so the text stays readable against the knit motifs.
The user requested removing the “Merry Christmas” greeting for now.

## Christmas banner animation — December 1, 2026

Animate the approved balanced landscape on the homepage: gentle snowfall that
gradually accumulates; occasional snowman blinks and a cozy settling shimmy;
Santa flying slowly left to right with moving reindeer legs and occasional
rein flicks, waiting 30 seconds offscreen before replaying; two distant deer
raising their heads, looking around, stepping to a new patch, lowering their
heads and chewing. Follow-up: add chimney smoke puffing upward into the sky.

After reviewing the live animation, the user chose to keep falling snow,
chimney smoke, and snowman blinking only. Restore Santa and the deer to their
original static images and remove the snowman's shimmy. The approved balanced
illustration now supplies all stationary characters directly; only the original
smoke is covered by clear sky for the animated puffs.

Keep the pixel art, scenery, small distant animals, banner dimensions, and
centered phone crop. Snow accumulation grows to a shallow bank over three
minutes and then stops growing. Animations pause when the banner is outside
the viewport or the tab is hidden and show a still scene for reduced motion.

- [Original approved balanced scene](../client/src/assets/christmas/winter-background-balanced-preview.png)
- [Scenery prepared for animated layers](../client/src/assets/christmas/winter-background-animation.png)
- [Background preparation prompts and method](../output/imagegen/christmas/winter-animation-background-prompts.md)
- [Scene implementation](../client/src/components/ChristmasScene.jsx)

## Christmas page background — December 1, 2026

User-provided [green color swatch](christmas/background-green-reference.png).
Use its exact color, `#213b33`, for the Christmas theme's page background only.
Keep the existing light panel surfaces and use light headings directly on the
green background.

## Flying reindeer stride study — December 1, 2026

The user supplied this brief for the next Pixelorama animation:

> Leave the scene, snowfall, and chimney smoke alone. Make a standalone looping preview of one reindeer flying in place, using the existing sprite’s palette and pixel scale. Block out the stride in 4–6 distinct poses on a fixed canvas and show me a contact sheet and a loop at actual size before integrating it. Once the stride reads, stagger it across the team, animate Santa’s hand separately, and keep the reins pinned to the hand and harness. Keep the source frames editable and add a repeatable sprite-sheet export.

The visual reference is the [flying team in the approved banner](../client/src/assets/christmas/winter-background-balanced-preview.png). The user requested a bright red nose for the reindeer at the front. The [standalone study](../art/christmas/reindeer-flight/) shows this lead reindeer for stride review before work begins on the team.

After approving the six poses, the user asked to see the team in the banner
with staggered strides, the red nose on the leader, and reins attached to
Santa’s moving hand and each harness. The [driver’s editable timeline](../art/christmas/santa-driving/)
contains the resting, raised, forward, and settling hand poses.

## Christmas present card shadows — December 1, 2026

User-provided [present box shading screenshot](christmas/present-box-shading-reference.png).
Remove the dark inset shading, pale bottom edge, and outer shadow from the
Christmas user-selection present boxes, including on hover.

## Grazing deer animation study — December 1, 2026

Use the small antlerless deer on the left of the [approved snowy field](../client/src/assets/christmas/winter-background-balanced-preview.png) as the reference. The requested sequence is chewing, raising its head to look around, taking a few steps, then lowering its head to graze again. Review the [standalone Pixelorama loop](../art/christmas/grazing-deer/review.html) at its native pixel size before integrating it into the banner.

On December 2, the user approved the loop for both field deer. In the banner
they face inward at their original spots and take turns looking up and walking.
