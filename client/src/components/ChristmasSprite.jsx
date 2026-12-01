import christmasSprites from '../assets/christmas/christmas-sprites.png';

// Preserve the supplied artwork by displaying one cell of its transparent sheet.
const POSITIONS = {
  gift: '0% 0%', wreath: '33.333333% 0%', 'cocoa-mug': '66.666667% 0%', gingerbread: '100% 0%',
  'snow-globe': '0% 50%', stocking: '33.333333% 50%', 'christmas-tree': '66.666667% 50%', snowman: '100% 50%',
  reindeer: '0% 100%', santa: '33.333333% 100%', 'candy-canes': '66.666667% 100%',
};

export default function ChristmasSprite({ name = 'gift', className = '' }) {
  return (
    <span
      className={`christmas-sprite ${className}`}
      aria-hidden="true"
      style={{ backgroundImage: `url(${christmasSprites})`, backgroundPosition: POSITIONS[name] || POSITIONS.gift }}
    />
  );
}
