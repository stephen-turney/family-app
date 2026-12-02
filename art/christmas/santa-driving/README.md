# Santa driving the sleigh

Open `santa-driving.pxo` in Pixelorama. The sleigh and seated Santa were
traced from the approved balanced Christmas landscape. The driving arm,
cuff and mitten occupy a separate editable layer.

Each frame is 98 × 78 pixels. At 8 fps, the resting pose holds for 7.5 seconds
before the rein cue. Grip coordinates are pixels measured from the top-left of
one frame. If you move the mitten, update the corresponding rein endpoint in
the flight animation.

| Frame | Pose | Duration in frames | Grip (x, y) |
| --- | --- | ---: | --- |
| 1 | Rest | 60 | (74, 43) |
| 2 | Lift | 2 | (74, 27) |
| 3 | Snap | 1 | (84, 35) |
| 4 | Settle | 2 | (77, 41) |

After saving the Pixelorama project, run `./export-sheet.sh` from this
directory to rebuild `client/src/assets/christmas/santa-driving.png`. The
sheet stores the four poses left to right at their native size.
