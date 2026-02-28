import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SEGMENTS = 8;

const Snake = ({ className, style, segments = SEGMENTS }) => (
  <div className={className} style={style} aria-hidden="true">
    {Array.from({ length: segments }, (_, i) => (
      <span
        key={i}
        className="roaming-snake-segment"
        style={{
          opacity: i === 0 ? 1 : Math.max(0.3, 1 - (i * 0.09)),
        }}
      />
    ))}
  </div>
);

const RoamingSnakes = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="roaming-snakes-container" aria-hidden="true">
        <Snake
          className="roaming-snake roaming-snake-1"
          style={{ '--snake-color': 'rgba(34, 197, 94, 0.5)' }}
        />
        <Snake
          className="roaming-snake roaming-snake-2"
          style={{ '--snake-color': 'rgba(249, 115, 22, 0.45)' }}
        />
        <Snake
          className="roaming-snake roaming-snake-3"
          style={{ '--snake-color': 'rgba(236, 72, 153, 0.4)' }}
        />
        <Snake
          className="roaming-snake roaming-snake-4"
          style={{ '--snake-color': 'rgba(34, 197, 94, 0.35)' }}
        />
      </div>
      {/* Play game button - outside container so it's always clickable and visible */}
      <Link
        to="/game"
        className="roaming-snakes-hint"
        title="Play Snake game"
      >
        🐍 {t('game.playHint', 'Play game')}
      </Link>
    </>
  );
};

export default RoamingSnakes;
