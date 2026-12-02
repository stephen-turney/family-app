"""Build the reindeer review images from the exported sheet and the PXO's timing.

Requires Pillow 10.1 or later. Run after exporting the sheet from Pixelorama.
"""

import json
import math
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageDraw, ImageFont


HERE = Path(__file__).resolve().parent
POSES = ('Stretch', 'Downsweep', 'Recoil', 'Gather', 'Unfold', 'Reach')
PAPER = '#edf0ed'
FIELD = '#f4d891'
INK = '#283f43'


def draw_contact_sheet(frames):
    """Keep each enlarged pixel square and each frame on its original canvas."""
    scale = 3
    padding = 10
    label_height = 36
    width, height = frames[0].size
    cell_width = width * scale + 2 * padding
    canvas = Image.new('RGB', (cell_width * len(frames), height * scale + label_height), PAPER)
    draw = ImageDraw.Draw(canvas)
    font = ImageFont.load_default(size=16)
    for index, frame in enumerate(frames):
        left = index * cell_width
        draw.rectangle((left, label_height, left + cell_width - 1, canvas.height), fill=FIELD)
        if index:
            draw.line((left, 0, left, canvas.height), fill='#d0b87c')
        pose = POSES[index] if index < len(POSES) else 'Pose'
        draw.text((left + padding, 9), f'{index + 1:02}   {pose}', font=font, fill=INK)
        enlarged = frame.resize((width * scale, height * scale), Image.Resampling.NEAREST)
        canvas.paste(enlarged, (left + padding, label_height), enlarged)
    canvas.save(HERE / 'contact-sheet.png')


def main():
    with ZipFile(HERE / 'reindeer-flight.pxo') as project:
        timeline = json.loads(project.read('data.json'))
    count = len(timeline['frames'])
    with Image.open(HERE / 'reindeer-flight-sheet.png') as sheet:
        if sheet.width % count:
            raise ValueError('Expected one horizontal row of equal-width frames')
        width = sheet.width // count
        frames = [sheet.crop((i * width, 0, (i + 1) * width, sheet.height)).convert('RGBA') for i in range(count)]

    # GIF stores centiseconds. Round elapsed time so the full stride stays in sync.
    elapsed = 0.0
    previous_tick = 0
    gif_durations = []
    durations = []
    for frame in timeline['frames']:
        milliseconds = 1000 * frame['duration'] / timeline['fps']
        durations.append(round(milliseconds))
        elapsed += milliseconds
        tick = math.floor(elapsed / 10 + .5)
        gif_durations.append((tick - previous_tick) * 10)
        previous_tick = tick

    frames[0].save(HERE / 'reindeer-loop.png', save_all=True, append_images=frames[1:],
                   duration=durations, loop=0, disposal=0, blend=0)
    # An opaque review matte avoids viewer-specific GIF transparency artifacts.
    gif_frames = []
    for frame in frames:
        matte = Image.new('RGB', frame.size, FIELD)
        matte.paste(frame, mask=frame.getchannel('A'))
        gif_frames.append(matte)
    gif_frames[0].save(HERE / 'reindeer-loop.gif', save_all=True, append_images=gif_frames[1:],
                       duration=gif_durations, loop=0, disposal=1, optimize=False)
    draw_contact_sheet(frames)


if __name__ == '__main__':
    main()
