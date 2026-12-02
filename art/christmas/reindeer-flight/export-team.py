"""Export ordinary and lead reindeer in two rows with Pixelorama."""

import copy
import json
import subprocess
import tempfile
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


HERE = Path(__file__).resolve().parent
PROJECT = HERE / 'reindeer-flight.pxo'
ATLAS = HERE.parents[2] / 'client/src/assets/christmas/reindeer-team.png'


def prepare_export(source, assembled):
    """Build one transient timeline for the two rows, using the saved cels."""
    project = json.loads(source.read('data.json'))
    frames = project['frames']
    count = len(frames)
    if (count, project['size_x'], project['size_y']) != (6, 56, 56):
        raise ValueError('The banner expects six 56 × 56 poses.')
    nose = next(i for i, layer in enumerate(project['layers'])
                if layer['name'] == 'Lead nose (hide for team)')
    project['layers'][nose]['visible'] = True

    ordinary = copy.deepcopy(frames)
    for frame in ordinary:
        frame['cels'][nose]['opacity'] = 0
    project['frames'] = ordinary + frames
    # Use Pixelorama's one-row-per-six-frames export. Always include all frames
    # and visible layers, regardless of the last interactive export selection.
    project['export_profile'] = {'current_tab': '1', 'orientation': '1', 'lines_count': str(count)}
    assembled.writestr('data.json', json.dumps(project))
    for name in source.namelist():
        if name == 'data.json' or name.startswith('image_data/final_images/'):
            # Cached composites contain the visible nose. Let Pixelorama render
            # each row from its source cels with the intended visibility.
            continue
        data = source.read(name)
        assembled.writestr(name, data)
        if name.startswith('image_data/frames/') and not name.endswith('/'):
            prefix, frame_id, layer_file = name.rsplit('/', 2)
            assembled.writestr(f'{prefix}/{int(frame_id) + count}/{layer_file}', data)


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as scratch:
        staged = Path(scratch) / 'team.pxo'
        with ZipFile(PROJECT) as source, ZipFile(staged, 'w', ZIP_DEFLATED) as assembled:
            prepare_export(source, assembled)
        subprocess.run([HERE / 'export-sheet.sh', staged, ATLAS], check=True)
