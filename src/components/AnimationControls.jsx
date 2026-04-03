import '../styles/controls.css';

const MOVES = [
  { key: 'dance1', label: '🕺 위글' },
  { key: 'dance2', label: '⬆️ 바운스' },
  { key: 'dance3', label: '🌀 스핀' },
  { key: 'dance4', label: '🎵 그루브' },
];

const SPEEDS = [
  { value: 0.5, label: '느리게' },
  { value: 1, label: '보통' },
  { value: 2, label: '빠르게' },
];

export default function AnimationControls({ isPlaying, speed, currentMove, onToggle, onSpeedChange, onMoveChange }) {
  return (
    <div className="controls" role="region" aria-label="애니메이션 제어">
      <h1 className="title">🐱 댄싱 캣</h1>

      <button
        className={`play-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="control-group">
        <p className="group-label">댄스 동작</p>
        <div className="move-buttons">
          {MOVES.map(({ key, label }) => (
            <button
              key={key}
              className={`move-btn ${currentMove === key ? 'active' : ''}`}
              onClick={() => onMoveChange(key)}
              aria-pressed={currentMove === key}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <p className="group-label">속도 조절</p>
        <div className="speed-buttons">
          {SPEEDS.map(({ value, label }) => (
            <button
              key={value}
              className={`speed-btn ${speed === value ? 'active' : ''}`}
              onClick={() => onSpeedChange(value)}
              aria-pressed={speed === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
