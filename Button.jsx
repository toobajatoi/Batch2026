// Button.jsx — Pixel-art button component
// Uses image assets for authentic pixel appearance

const PixelButton = ({ variant = 'graduate', onClick, style = {} }) => {
  const variants = {
    graduate: { src: '../../assets/btn-press-to-graduate.png', width: 459, height: 101 },
    again:    { src: '../../assets/btn-press-again.png',        width: 459, height: 101 },
    press:    { src: '../../assets/btn-press.png',              width: 285, height: 76  },
    restart:  { src: '../../assets/btn-restart.png',            width: 285, height: 76  },
  };
  const v = variants[variant] || variants.graduate;
  const [pressed, setPressed] = React.useState(false);

  const handleDown = () => setPressed(true);
  const handleUp = () => { setPressed(false); onClick && onClick(); };

  return (
    <img
      src={v.src}
      style={{
        width: v.width,
        height: v.height,
        imageRendering: 'pixelated',
        cursor: 'pointer',
        transform: pressed ? 'translateY(3px)' : 'none',
        transition: 'transform 0.05s',
        userSelect: 'none',
        display: 'block',
        ...style,
      }}
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      onTouchStart={handleDown}
      onTouchEnd={handleUp}
      draggable={false}
      alt={variant}
    />
  );
};

Object.assign(window, { PixelButton });
