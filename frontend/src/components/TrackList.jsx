import React from 'react';
import { usePlayer } from '../hooks/usePlayer';
import './TrackList.css';

const DEMO_TRACKS = [
  { name: 'All that Jazz',      artist: 'Various Artists', duration: '12:30', icon: '🎷' },
  { name: 'Splashed',           artist: 'Blue-Eyed D.',    duration: '05:12', icon: '🌊' },
  { name: 'Prism',              artist: 'Duo Bot',          duration: '03:23', icon: '🎹' },
  { name: 'Mind-blowing Beats', artist: 'Various Artists', duration: '09:10', icon: '🥁' },
];

const TrackRow = ({ track, isActive }) => {
  const { play, toggleLike, liked } = usePlayer();
  const isLiked = liked.has(track.name);

  return (
    <div
      className={`track-row${isActive ? ' playing' : ''}`}
      onClick={() => play({ name: track.name, artist: track.artist, thumb: track.thumb || null, duration: track.duration })}
    >
      <div className="track-thumb">
        {track.thumb
          ? <img src={track.thumb} alt={track.name} onError={e => { e.target.style.display='none'; }} />
          : <span>{track.icon || '🎵'}</span>
        }
      </div>

      <div className="track-info">
        <span className={`track-name${isActive ? ' active' : ''}`}>{track.name}</span>
        <span className="track-artist">{track.artist}</span>
      </div>

      <span className="track-duration">{track.duration}</span>

      <button
        className={`track-heart${isLiked ? ' liked' : ''}`}
        onClick={e => { e.stopPropagation(); toggleLike(track.name); }}
        aria-label={isLiked ? 'Unlike' : 'Like'}
      >
        {isLiked ? '♥' : '♡'}
      </button>

      <button className="track-more" onClick={e => e.stopPropagation()}>
        •••
      </button>
    </div>
  );
};

const TrackList = ({ tracks = DEMO_TRACKS, title = 'Recently Played', onSeeAll }) => {
  const { currentTrack } = usePlayer();

  return (
    <section className="track-list-section">
      <div className="section-header">
        <h2>{title}</h2>
        {onSeeAll && <button className="see-all" onClick={onSeeAll}>see all</button>}
      </div>
      <div className="track-list">
        {tracks.map((track, i) => (
          <TrackRow
            key={`${track.name}-${i}`}
            track={track}
            isActive={currentTrack?.name === track.name}
          />
        ))}
      </div>
    </section>
  );
};

export default TrackList;
