import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState({
    name: 'Mind-Blowing Beats',
    artist: 'Various Artists',
    thumb: null,
    duration: '09:10',
  });
  const [isPlaying, setIsPlaying]   = useState(true);
  const [progress, setProgress]     = useState(0);
  const [liked, setLiked]           = useState(new Set());
  const intervalRef = useRef(null);

  // Simulate playback progress
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { clearInterval(intervalRef.current); return 0; }
          return +(p + 0.25).toFixed(2);
        });
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  const play = useCallback((track) => {
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => setIsPlaying(p => !p), []);

  const toggleLike = useCallback((trackName) => {
    setLiked(prev => {
      const next = new Set(prev);
      next.has(trackName) ? next.delete(trackName) : next.add(trackName);
      return next;
    });
  }, []);

  const scrub = useCallback((pct) => {
    setProgress(Math.max(0, Math.min(100, pct)));
  }, []);

  return (
    <PlayerContext.Provider value={{ currentTrack, isPlaying, progress, liked, play, togglePlay, toggleLike, scrub }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
};
