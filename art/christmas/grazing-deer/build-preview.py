"""Make the study loops and review-page timing from the exported Pixelorama project.

Run after export-sheet.sh using Python 3 and Pillow. No preview data is used by
the Family App.
"""

import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


HERE = Path(__file__).resolve().parent
SNOW = '#ccdcf5'


def frame_delays(durations, unit_ms):
    # Round timestamps, then difference them, so odd timings do not drift when
    # quantized to whole milliseconds (APNG) or centiseconds (GIF).
    result = []
    elapsed = 0.0
    previous = 0
    for duration in durations:
        elapsed += duration
        tick = round(elapsed / unit_ms)
        result.append((tick - previous) * unit_ms)
        previous = tick
    return result


def main():
    with ZipFile(HERE / 'grazing-deer.pxo') as project:
        timeline = json.loads(project.read('data.json'))
    durations = [frame['duration'] * 1000 / timeline['fps'] for frame in timeline['frames']]
    width, height = timeline['size_x'], timeline['size_y']
    with Image.open(HERE / 'grazing-deer-sheet.png') as sheet:
        if sheet.size != (width * len(durations), height):
            raise ValueError('Expected the saved project timeline as one horizontal row at native size')
        frames = [sheet.crop((i * width, 0, (i + 1) * width, height)).convert('RGBA')
                  for i in range(len(durations))]

    delays = frame_delays(durations, 1)
    frames[0].save(HERE / 'grazing-deer-loop.png', save_all=True, append_images=frames[1:],
                   duration=delays, loop=0, disposal=0, blend=0)
    matted = []
    for frame in frames:
        image = Image.new('RGB', (width, height), SNOW)
        image.paste(frame, mask=frame.getchannel('A'))
        matted.append(image)
    matted[0].save(HERE / 'grazing-deer-loop.gif', save_all=True, append_images=matted[1:],
                   duration=frame_delays(durations, 10), loop=0, disposal=1, optimize=True)

    phases = [{'name': tag['name'], 'from': tag['from'], 'to': tag['to']}
              for tag in timeline.get('tags', [])]
    metadata = {'width': width, 'height': height, 'durations': delays, 'phases': phases}
    (HERE / 'timing.js').write_text('const deerTiming = ' + json.dumps(metadata) + ';\n')


if __name__ == '__main__':
    main()
