# Christmas asset extraction prompts — December 1, 2026

Used the built-in `image_gen` tool with `transparent_background: true`, one edit per user-supplied image. Source screenshots are preserved under `references/christmas/originals/`.

Prepared application copies live in `client/src/assets/christmas/`. After extraction, faint alpha noise and detached specks were removed, nearly opaque content made fully opaque, the sprite cropped and centered within a 320 × 320 transparent canvas (16 px minimum padding), and resized using nearest-neighbor sampling. PNGs use optimized indexed color with no dithering. These are tool-extracted versions of the supplied artwork; the screenshots remain the exact originals.

## gift

- Input: `references/christmas/originals/gift.png`
- Tool output: `exec-0778be9b-3309-4f67-99e1-8418c08c999d.png`
- Prepared asset: `client/src/assets/christmas/gift.png`

Use case: background-extraction. Edit target: the attached gift screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A red square gift box with a gold/yellow ribbon and large gold bow on top, black pixel outline. Keep all ribbon and bow highlights opaque. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## wreath

- Input: `references/christmas/originals/wreath.png`
- Tool output: `exec-e5ffd25c-4f3d-4827-bdb8-6f8921888c44.png`
- Prepared asset: `client/src/assets/christmas/wreath.png`

Use case: background-extraction. Edit target: the attached wreath screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A round green Christmas wreath with yellow/white lights, black outline and red bow with two hanging tails. The central white hole and gaps around bow tails are empty background and must be transparent. Keep all white highlights in the yellow lights opaque. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## cocoa-mug

- Input: `references/christmas/originals/cocoa-mug.png`
- Tool output: `exec-b3807532-6804-4b1f-a7b0-c24d6530d388.png`
- Prepared asset: `client/src/assets/christmas/cocoa-mug.png`

Use case: background-extraction. Edit target: the attached cocoa-mug screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A red hot cocoa mug with a green Christmas tree on it, black outline and white whipped cream with brown specks. Keep the cream opaque white. Remove white background inside the red handle so it is an open transparent hole. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## gingerbread

- Input: `references/christmas/originals/gingerbread.png`
- Tool output: `exec-0ec21ddf-2cf9-4d7b-8e52-3547da2eb54b.png`
- Prepared asset: `client/src/assets/christmas/gingerbread.png`

Use case: background-extraction. Edit target: the attached gingerbread screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A brown smiling gingerbread person with white icing face and cuffs, red cheeks, green buttons and a red scarf. Keep icing details opaque white. Remove background only, including negative space under the arms and between the legs. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## snow-globe

- Input: `references/christmas/originals/snow-globe.png`
- Tool output: `exec-835d1d25-0a9e-4925-9043-5ac39b02d6f1.png`
- Prepared asset: `client/src/assets/christmas/snow-globe.png`

Use case: background-extraction. Edit target: the attached snow-globe screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A snow globe with black outline, opaque pale gray glass with white snowflakes, a green Christmas tree with red ornaments, opaque white snow at the bottom, and a red pedestal base. Preserve the full pale gray glass interior and all white snow opaque; only remove the white background outside the globe/base and side gaps outside the silhouette. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## stocking

- Input: `references/christmas/originals/stocking.png`
- Tool output: `exec-de8ca6ad-9224-4fdf-a2eb-a842ef776222.png`
- Prepared asset: `client/src/assets/christmas/stocking.png`

Use case: background-extraction. Edit target: the attached stocking screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A red Christmas stocking with white snowflake pattern, white cuff with light gray shading, white decorative heel/seam and black outline. Keep the entire white cuff, snowflake and trim opaque. Only background surrounding stocking should become transparent. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## christmas-tree

- Input: `references/christmas/originals/christmas-tree.png`
- Tool output: `exec-a94b58ff-c5c1-47b0-a4d9-093177cfe95f.png`
- Prepared asset: `client/src/assets/christmas/christmas-tree.png`

Use case: background-extraction. Edit target: the attached christmas-tree screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A green Christmas tree with yellow and white lights, yellow topper, brown trunk and black pixel outline. Keep all opaque white lights inside the tree. Remove the white background around the tree, including gaps next to trunk and branches. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## snowman

- Input: `references/christmas/originals/snowman.png`
- Tool output: `exec-2ab07220-0fc1-40b7-8eb7-f1a4638c2a51.png`
- Prepared asset: `client/src/assets/christmas/snowman.png`

Use case: background-extraction. Edit target: the attached snowman pixel art screenshot. Asset type: transparent PNG for Family App's Christmas theme. Remove only the plain white background surrounding the sprite, including negative spaces/holes. Subject: Snowman with red hat and scarf, black stick arms, coal features and orange nose. Keep the entire white snowman body and hat trim opaque, including gray body shading. Preserve the exact original silhouette, blocky pixel grid, black outlines, colors, pose, proportions and all original design details. This is a background extraction, not a redraw or restyle. No added pixels, smoothing, gradients, shadows, texture, text or scenery. Keep image edges crisp and pixelated. Single complete sprite centered with a small transparent margin, no cropping. Output genuine alpha transparency, no white matte or checkerboard background.

## reindeer

- Input: `references/christmas/originals/reindeer.png`
- Tool output: `exec-824a0512-956e-49bb-8de8-b0715d6490c8.png`
- Prepared asset: `client/src/assets/christmas/reindeer.png`

Use case: background-extraction. Edit target: the attached reindeer screenshot. Asset type: transparent Christmas pixel art PNG for Family App. Primary request: extract this exact sprite by deleting the plain white background, without redrawing. Subject details: A brown reindeer face with symmetrical dark brown antlers, ears, red cheeks, dark muzzle and closed eyes. Negative space between antlers and surrounding the entire head must be transparent. Preserve exact source design, silhouette, coarse square pixel grid, black outlines, colors, orientation and proportions. All blocks of original color should remain flat and solid; avoid generated texture and gradients. Keep edges hard and pixelated. Do not smooth, restyle, invent decorations, alter details, or add shadows, scenery, text. One complete centered sprite with small transparent margin. Output real alpha transparency, never a checkerboard or white matte.

## santa

- Input: `references/christmas/originals/santa.png`
- Tool output: `exec-ed9dd886-d708-469c-a55f-12e1c1fe347c.png`
- Prepared asset: `client/src/assets/christmas/santa.png`

Use case: background-extraction. Edit target: the attached santa pixel art screenshot. Asset type: transparent PNG for Family App's Christmas theme. Remove only the plain white background surrounding the sprite, including negative spaces/holes. Subject: Santa's red hat and suit, pale skin, pink nose, white brim/pompom/beard and moustache. Keep all white facial and hat details opaque. Preserve the exact original silhouette, blocky pixel grid, black outlines, colors, pose, proportions and all original design details. This is a background extraction, not a redraw or restyle. No added pixels, smoothing, gradients, shadows, texture, text or scenery. Keep image edges crisp and pixelated. Single complete sprite centered with a small transparent margin, no cropping. Output genuine alpha transparency, no white matte or checkerboard background.

## candy-canes

- Input: `references/christmas/originals/candy-canes.png`
- Tool output: `exec-74a4cb55-3058-466d-9b35-eb28f5dddbba.png`
- Prepared asset: `client/src/assets/christmas/candy-canes.png`

Use case: background-extraction. Edit target: the attached candy-canes pixel art screenshot. Asset type: transparent PNG for Family App's Christmas theme. Remove only the plain white background surrounding the sprite, including negative spaces/holes. Subject: Two crossed candy canes with red and green stripes, black outlines and white stripes. Keep all white candy stripes opaque, but make all empty areas between and inside the hooks transparent. Preserve the exact original silhouette, blocky pixel grid, black outlines, colors, pose, proportions and all original design details. This is a background extraction, not a redraw or restyle. No added pixels, smoothing, gradients, shadows, texture, text or scenery. Keep image edges crisp and pixelated. Single complete sprite centered with a small transparent margin, no cropping. Output genuine alpha transparency, no white matte or checkerboard background.
