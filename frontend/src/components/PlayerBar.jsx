import React, { useRef } from 'react';
import { usePlayer } from '../hooks/usePlayer';
import './PlayerBar.css';

const fmtTime = (pct) => {
  const secs = Math.floor(pct * 3.6);
  return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
};

const PlayerBar = () => {
  const { currentTrack, isPlaying, progress, togglePlay, scrub } = usePlayer();
  const barRef = useRef(null);

  const handleBarClick = (e) => {
    const rect = barRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    scrub(pct);
  };

  return (
    <div className="player-bar">
      {/* Cover + info */}
      <div className="player-left">
        <div className="player-cover">
          {currentTrack?.thumb
            ? <img src={`${currentTrack.thumb}/preview`} alt={currentTrack.name}
                onError={e => { e.target.style.display='none'; }} />
            : <span>🎵</span>
          }
        </div>
        <div className="player-track">
          <p className="player-track-name">{currentTrack?.name || '—'}</p>
          <p className="player-track-artist">{currentTrack?.artist || '—'}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="player-controls">
        <div className="player-btns">
          <button className="p-btn" title="Shuffle">⇄</button>
          <button className="p-btn" title="Previous" onClick={() => scrub(0)}>⏮</button>
          <button className="p-btn-main" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className="p-btn" title="Next" onClick={() => scrub(0)}>⏭</button>
          <button className="p-btn" title="Repeat">↺</button>
        </div>
        <div className="progress-wrap">
          <span className="p-time">{fmtTime(progress)}</span>
          <div className="progress-bar" ref={barRef} onClick={handleBarClick}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="p-time">{currentTrack?.duration || '0:00'}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="player-right">
        <span className="vol-icon">🔊</span>
        <div className="vol-track">
          <div className="vol-fill" />
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;
