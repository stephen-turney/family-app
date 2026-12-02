# Grazing deer study

Open [the review](review.html) to watch the deer at one screen pixel per sprite pixel. Use 4× to inspect the jaw, ears, and hooves. The reference is the left-hand field deer in the [Christmas landscape](../../../client/src/assets/christmas/winter-background-balanced-preview.png).

Open [grazing-deer.pxo](grazing-deer.pxo) in Pixelorama to edit the head, body, and legs or change how long a pose holds. After saving, run these commands from this directory to refresh the sprite sheet and the review loop.

```sh
./export-sheet.sh
python3 build-preview.py
```

The first command uses Pixelorama. The second needs Python with Pillow and uses the timing saved in the project.

Run `python3 build-banner.py` after editing to regenerate the banner's 10-column atlas and CSS from the saved Pixelorama project. The first 27.4 seconds follow the approved study, then the deer grazes and chews at its original patch for 27.4 seconds. The companion starts halfway through the 54.8-second cycle, so only one deer can lift its head or walk at a time.
