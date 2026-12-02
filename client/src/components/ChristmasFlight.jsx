import { useId } from 'react';
import reindeerSheet from '../assets/christmas/reindeer-team.png';
import santaSheet from '../assets/christmas/santa-driving.png';
import '../christmas-flight.css';

// Each 56px cel places the harness ring at (40, 33), even when the legs
// change pose. Two-frame offsets distribute the six poses across the team.
const TEAM = [
  { x: 167, y: 15, phase: 0, lead: false },
  { x: 220, y: 14, phase: 2, lead: false },
  { x: 273, y: 12, phase: 4, lead: true },
];
const SLEIGH_X = 78;
const POSE_WIDTH = 340;
const HARNESS = TEAM.map(({ x, y }) => ({ x: x + 40, y: y + 33 }));

// Mitt position in each 98 × 78 Pixelorama cel, plus the change in slack
// along the reins as Santa lifts his hand, snaps forward and settles.
const CUES = [
  { grip: [74, 43], slack: [12, 7, 6] },
  { grip: [74, 27], slack: [-4, 7, 6] },
  { grip: [84, 35], slack: [-8, -3, 5] },
  { grip: [77, 41], slack: [7, 1, -3] },
];

function reinPath({ grip, slack }) {
  let x = SLEIGH_X + grip[0];
  let y = grip[1];
  let path = `M${x} ${y}`;
  HARNESS.forEach((ring, index) => {
    const midX = (x + ring.x) / 2;
    const midY = (y + ring.y) / 2 + slack[index];
    path += ` Q${midX} ${midY} ${ring.x} ${ring.y}`;
    x = ring.x;
    y = ring.y;
  });
  return path;
}

const TRAIL = [[4, 48], [13, 57], [20, 46], [27, 53], [35, 42], [39, 61], [44, 52], [52, 46], [57, 59], [61, 50], [70, 63], [75, 55]];

export default function ChristmasFlight() {
  const id = useId().replace(/:/g, '');
  return (
    <g className="christmas-flight">
      <defs>
        <image id={`deer-${id}`} href={reindeerSheet} xlinkHref={reindeerSheet} width="336" height="112" />
        <image id={`santa-${id}`} href={santaSheet} xlinkHref={santaSheet} width="392" height="78" />
      </defs>
      <g fill="#ffd364">
        {TRAIL.map(([x, y], i) => i % 3 === 0
          ? <path key={x} d={`M${x} ${y - 3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z`} />
          : <rect key={x} x={x} y={y} width="2.5" height="2.5" />)}
      </g>
      {TEAM.map(({ x, y, phase, lead }) => (
        <svg key={x} x={x} y={y} width="56" height="56" viewBox="0 0 56 56" overflow="hidden">
          <g className="christmas-stride" style={{
            animationDelay: `-${phase * .125}s`, transform: `translateX(-${phase * 56}px)`,
          }}>
            <use href={`#deer-${id}`} xlinkHref={`#deer-${id}`} y={lead ? -56 : 0} />
          </g>
        </svg>
      ))}
      {/* Each animation cel contains BOTH the grip artwork and its matching
          rein path. A pause, seek, or dropped frame cannot separate them. */}
      <svg width={POSE_WIDTH} height="80" viewBox={`0 0 ${POSE_WIDTH} 80`} overflow="hidden">
        <g className="christmas-driving-poses">
          {CUES.map((cue, i) => (
            <g key={i} transform={`translate(${i * POSE_WIDTH} 0)`}>
              <path d={reinPath(cue)} fill="none" stroke="#61361d" strokeWidth="2.8" />
              <path d={reinPath(cue)} fill="none" stroke="#e8aa57" strokeWidth="1.1" />
              <svg x={SLEIGH_X} width="98" height="78" viewBox="0 0 98 78" overflow="hidden">
                <use href={`#santa-${id}`} xlinkHref={`#santa-${id}`} x={-i * 98} />
              </svg>
            </g>
          ))}
        </g>
      </svg>
      {HARNESS.map(({ x, y }) => <rect key={x} x={x - 1} y={y - 1} width="2.5" height="2.5" fill="#ffe49a" />)}
    </g>
  );
}
