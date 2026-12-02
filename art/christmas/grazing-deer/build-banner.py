"""Export the saved Pixelorama deer and generate the banner atlas and pose timing."""

from collections import defaultdict
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from PIL import Image


HERE = Path(__file__).resolve().parent
CLIENT = HERE.parents[2] / 'client/src'
COLUMNS = 10


def banner_sequence(frames, first_lift):
    """Play the study once, then graze at the starting patch for as long."""
    authored = [(i, frame['duration']) for i, frame in enumerate(frames)]
    remaining = sum(ticks for _, ticks in authored)
    opening = authored[:first_lift]
    if not opening or any(ticks <= 0 for _, ticks in authored):
        raise ValueError('Expected an opening graze and positive frame durations.')

    # The opening cels include grazing, jaw motion and an ear twitch. Vary the
    # first grazing hold a little between repetitions while retaining the jaw
    # timing, so the companion has something quiet to do for the entire study.
    idle = []
    repeats = 0
    while remaining > 0:
        for i, ticks in opening:
            if i == 0:
                ticks = max(1, ticks + (0, 3, -2, 1)[repeats % 4])
            hold = min(ticks, remaining)
            idle.append((i, hold))
            remaining -= hold
            if remaining == 0:
                break
        repeats += 1
    return authored + idle


def build_atlas(source, width, height, count):
    if source.size != (count * width, height):
        raise ValueError('The native sheet must have one full-size cell per frame.')
    atlas = Image.new('RGBA', (COLUMNS * width, ((count + COLUMNS - 1) // COLUMNS) * height))
    for i in range(count):
        cel = source.crop((i * width, 0, (i + 1) * width, height))
        atlas.paste(cel, ((i % COLUMNS) * width, (i // COLUMNS) * height))
    return atlas


def timing_css(sequence, width, height, fps):
    total = sum(hold for _, hold in sequence)
    percent_by_cel = defaultdict(list)
    tick = 0
    for cel, hold in sequence:
        pct = f'{tick * 100 / total:.8f}'.rstrip('0').rstrip('.')
        percent_by_cel[cel].append(f'{pct}%')
        tick += hold
    percent_by_cel[0].append('100%')

    lines = [
        '/* Generated from the Pixelorama timeline by art/christmas/grazing-deer/build-banner.py.',
        '   Each keyframe holds a whole cell until the next authored pose. */',
        '.christmas-field-graze {',
        f'  animation: christmas-field-graze {total / fps:g}s steps(1, end) infinite;',
        '}',
        f'.christmas-field-graze-companion {{ animation-delay: -{total / (2 * fps):g}s; }}',
        '',
        '@keyframes christmas-field-graze {',
    ]
    for cel, selectors in percent_by_cel.items():
        x, y = -(cel % COLUMNS) * width, -(cel // COLUMNS) * height
        lines.append(f'  {", ".join(selectors)} {{ transform: translate({x}px, {y}px); }}')
    return '\n'.join(lines + ['}', ''])


def main():
    # Re-export with Pixelorama so artist edits reach both the row and the atlas.
    subprocess.run([HERE / 'export-sheet.sh'], check=True)
    with ZipFile(HERE / 'grazing-deer.pxo') as project:
        timeline = json.loads(project.read('data.json'))
    width, height = timeline['size_x'], timeline['size_y']
    frames = timeline['frames']
    first_lift = next(tag['from'] - 1 for tag in timeline['tags'] if tag['name'] == 'Lift')
    with Image.open(HERE / 'grazing-deer-sheet.png') as source:
        atlas = build_atlas(source.convert('RGBA'), width, height, len(frames))
    css = timing_css(banner_sequence(frames, first_lift), width, height, timeline['fps'])
    atlas.save(CLIENT / 'assets/christmas/grazing-deer.png', optimize=True)
    (CLIENT / 'christmas-grazing-frames.css').write_text(css, encoding='utf-8')


if __name__ == '__main__':
    main()
