# Animated Christmas background — December 1, 2026

Method: built-in imagegen, edit mode, opaque background. The approved balanced
landscape is retained unmodified. The two edits prepared a scenery-only plate
for the initial animation exploration. Following live review, the original
static landscape and all its characters are restored; only a softly masked clear-sky
patch from this plate is used to remove the stationary smoke. SVG overlays
animate snowfall, a growing snowbank, chimney smoke, and snowman blinking.

Final application asset:
`client/src/assets/christmas/winter-background-animation.png` (2172 × 724).

## Character removal

Input/edit target:
`client/src/assets/christmas/winter-background-balanced-preview.png`.

Use case: precise-object-edit. Asset type: background plate for animating this existing pixel-art Christmas homepage banner. Input image 1 is the EDIT TARGET. Preserve its EXACT composition, dimensions/aspect ratio, pixel art style, all colors and all scenery. Remove ONLY these four subjects, filling behind them seamlessly: (1) Santa, sleigh, flying three reindeer, reins and small gold trail in front of the yellow moon near center top, leaving the plain yellow moon intact; (2) tiny grazing deer left of center in the distant snowy field; (3) tiny grazing deer right of center in the distant snowy field; (4) snowman with red Santa hat, red scarf and brown twig arms at lower left, keeping the presents, tree, snow and plants next to him unchanged. These subjects will be reintroduced as animated layers in code. Keep the house, fence, trees, snowy hills, path, gifts, stars, clouds, moon, entire framing, perspective and lighting IDENTICAL. Do not add subjects. No restyling, no text, no characters. Output the same very wide 3:1 landscape image.

## Chimney smoke removal

Input/edit target: the scenery-only result of the first edit.

Use case: precise-object-edit. This existing 2172 by 724 pixel-art Christmas background is the EDIT TARGET for animation layers. Remove ONLY the stationary pale blue smoke plume above the cottage chimney at the right (smoke between approximately x1810..1930, y215..308). Replace only the smoke with the matching blue night sky, seamless. Keep the chimney itself and snowy chimney cap intact. Preserve EVERY other pixel, all framing/dimensions/aspect, moon, clouds, stars, tree branches, cottage, gifts, landscape, snow colors and pixel art style unchanged. Do not add anything. A moving smoke layer will be added in code. No restyling. No characters, no text.
