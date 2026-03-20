import React from 'react';
import { usePlayer } from '../hooks/usePlayer';
import './ArtistCard.css';

const ArtistCard = ({ artist, index = 0, onClick }) => {
  const { play } = usePlayer();

  const handlePlay = (e) => {
    e.stopPropagation();
    play({
      name: artist.strArtist,
      artist: artist.strGenre || artist.strCountry || 'Artist',
      thumb: artist.strArtistThumb || null,
      duration: '--:--',
    });
  };

  return (
    <div
      className="artist-card"
      style={{ animationDelay: `${index * 0.07}s` }}
      onClick={() => onClick && onClick(artist)}
    >
      <div className="artist-cover">
        {artist.strArtistThumb ? (
          <img
            src={`${artist.strArtistThumb}/preview`}
            alt={artist.strArtist}
            onError={e => { e.target.style.display = 'none'; }}
          />
        ) : (
          <span className="artist-cover-fallback">🎤</span>
        )}
        <div className="cover-overlay">
          <button className="cover-play-btn" onClick={handlePlay} aria-label="Play">▶</button>
        </div>
      </div>
      <div className="artist-info">
        <p className="artist-name">{artist.strArtist}</p>
        <p className="artist-meta">
          {[artist.strGenre, artist.strCountry].filter(Boolean).join(' · ') || 'Artist'}
        </p>
      </div>
    </div>
  );
};

export default ArtistCard;
