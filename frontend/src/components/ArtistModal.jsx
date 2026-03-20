import React, { useEffect } from 'react';
import { usePlayer } from '../hooks/usePlayer';
import './ArtistModal.css';

const ArtistModal = ({ data, onClose }) => {
  const { play } = usePlayer();

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!data) return null;
  const { artist, albums } = data;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        {/* Banner */}
        <div className="modal-banner">
          {artist.strArtistFanart && (
            <img src={`${artist.strArtistFanart}/preview`} alt="fanart" className="modal-fanart"
              onError={e => e.target.style.display='none'} />
          )}
          <div className="modal-banner-overlay" />
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          {/* Artist avatar */}
          <div className="modal-avatar">
            {artist.strArtistThumb
              ? <img src={`${artist.strArtistThumb}/preview`} alt={artist.strArtist}
                  onError={e => { e.target.style.display='none'; }} />
              : <span>🎤</span>
            }
          </div>

          <h2 className="modal-name">{artist.strArtist}</h2>
          <p className="modal-genre">
            {[artist.strGenre, artist.strStyle, artist.strCountry, artist.intFormedYear]
              .filter(Boolean).join(' · ')}
          </p>

          {artist.strBiographyEN && (
            <p className="modal-bio">
              {artist.strBiographyEN.slice(0, 480)}…
            </p>
          )}

          {/* Play button */}
          <button
            className="modal-play-btn"
            onClick={() => play({
              name: artist.strArtist,
              artist: artist.strGenre || 'Artist',
              thumb: artist.strArtistThumb || null,
              duration: '--:--',
            })}
          >
            ▶ Play Artist
          </button>

          {/* Albums */}
          {albums && albums.length > 0 && (
            <div className="modal-albums">
              <h3 className="modal-albums-title">📀 Discography ({albums.length})</h3>
              <div className="album-list">
                {albums.slice(0, 6).map(album => (
                  <div key={album.idAlbum} className="album-row">
                    <div className="album-thumb">
                      {album.strAlbumThumb
                        ? <img src={`${album.strAlbumThumb}/preview`} alt={album.strAlbum}
                            onError={e => { e.target.style.display='none'; }} />
                        : <span>💿</span>
                      }
                    </div>
                    <div className="album-info">
                      <p className="album-name">{album.strAlbum}</p>
                      <p className="album-year">{album.intYearReleased || 'Unknown year'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtistModal;
