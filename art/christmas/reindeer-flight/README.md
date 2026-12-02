# Lead reindeer flight study

Open [review.html](review.html) to watch the stride at its native size or inspect the six poses side by side. The 4× option enlarges each pixel into a square. The fixed 56 × 56 canvas includes transparent space around the animal.

Open [reindeer-flight.pxo](reindeer-flight.pxo) in Pixelorama to edit the timeline. The far legs, body, near legs, and bright red nose are separate layers. Hide the nose layer to reveal the ordinary muzzle for another member of the team.

The six poses play at 8 frames per second, for a 0.75-second loop. The harness attachment stays at pixel `(40, 33)`, measured from the upper-left corner of each frame.

## Export after editing

Save the project with **Include blended images** enabled. From this directory, run the following command to regenerate the [native sprite sheet](reindeer-flight-sheet.png) using Pixelorama.

```sh
./export-sheet.sh
```

The script locates Pixelorama on the command path or in the standard macOS app locations, including the mounted download. For a different location, set `PIXELORAMA` to the path of the executable.

To refresh the contact sheet and review loops, run the following command with Python and Pillow 10.1 or later. The review images use the frame timing saved in the Pixelorama project.

```sh
python3 build-preview.py
```

To regenerate the banner's [team sprite sheet](../../../client/src/assets/christmas/reindeer-team.png) from the saved project, run the following command. It uses Python 3 and Pixelorama.

```sh
python3 export-team.py
```

The first row contains the six ordinary poses. The second contains the same poses with the red nose visible. Keep the layer name **Lead nose (hide for team)** so the exporter can identify it. Pixelorama renders both rows from the editable cels into one transparent 336 × 112 PNG.
