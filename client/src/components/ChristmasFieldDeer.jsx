import deerSheet from '../assets/christmas/grazing-deer.png';
import leftClearing from '../assets/christmas/grazing-clearing-left.png';
import rightClearing from '../assets/christmas/grazing-clearing-right.png';
import '../christmas-grazing-frames.css';

// The Pixelorama cels include the deer's steps across the ground. Position
// the whole 96 × 64 canvas once so its hooves stay on the same snowbank.
function FieldDeer({ transform, companion = false }) {
  return (
    <g transform={transform}>
      <svg width="96" height="64" viewBox="0 0 96 64" overflow="hidden">
        <image
          className={companion ? 'christmas-field-graze christmas-field-graze-companion' : 'christmas-field-graze'}
          href={deerSheet} xlinkHref={deerSheet} width="960" height="640"
        />
      </svg>
    </g>
  );
}

export default function ChristmasFieldDeer() {
  return (
    <g className="christmas-field-deer">
      <image href={leftClearing} xlinkHref={leftClearing} x="813" y="503" width="92" height="60" />
      <image href={rightClearing} xlinkHref={rightClearing} x="1185" y="502" width="91" height="59" />
      <FieldDeer transform="translate(814 492)" />
      <FieldDeer transform="translate(1271 491) scale(-1 1)" companion />
    </g>
  );
}
