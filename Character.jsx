// Character.jsx — Pixel character sprite
// state: 'casual-front' | 'casual-back' | 'graduation' | 'celebrating'

const CHARACTER_STATES = {
  'casual-front':  '../../assets/characters-casual-front.png',
  'casual-back':   '../../assets/characters-casual-back.png',
  'graduation':    '../../assets/characters-graduation-front.png',
  'celebrating':   '../../assets/characters-celebrating.png',
};

const Character = ({ state = 'graduation', height = 320, style = {} }) => {
  return (
    <img
      src={CHARACTER_STATES[state] || CHARACTER_STATES.graduation}
      style={{
        height,
        width: 'auto',
        imageRendering: 'pixelated',
        display: 'block',
        userSelect: 'none',
        ...style,
      }}
      draggable={false}
      alt="character"
    />
  );
};

Object.assign(window, { Character });
