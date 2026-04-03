import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const DANCE_MOVES = {
  dance1: 'dance-wiggle',
  dance2: 'dance-bounce',
  dance3: 'dance-spin',
  dance4: 'dance-groove',
};

export default function DancingCat({ isPlaying, speed, currentMove }) {
  const animationClass = DANCE_MOVES[currentMove] || 'dance-wiggle';
  const duration = (1 / speed).toFixed(2);

  return (
    <div className="cat-stage">
      <div
        className={`cat-wrapper ${isPlaying ? animationClass : 'paused'}`}
        style={{ '--dance-duration': `${duration}s` }}
      >
        <img src={catSvg} alt="춤추는 고양이" className="cat-image" />
      </div>
      <div className="stage-floor" />
      <div className="music-notes" aria-hidden="true">
        {isPlaying && (
          <>
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </>
        )}
      </div>
    </div>
  );
}
