import React, { useState, useCallback, useEffect } from 'react';
import { PlayerProvider } from './hooks/usePlayer';
import { useSearch } from './hooks/useSearch';
import { searchArtists, getArtist } from './api';

import Sidebar    from './components/Sidebar';
import MoodBanners from './components/MoodBanners';
import TrackList  from './components/TrackList';
import ArtistCard from './components/ArtistCard';
import ArtistModal from './components/ArtistModal';
import PlayerBar  from './components/PlayerBar';

import './styles/global.css';
import './App.css';

// ── Spinner ───────────────────────────────────────────────────
const Spinner = () => (
  <div className="spinner-wrap">
    <div className="spinner-dots">
      <span /><span /><span />
    </div>
    <p>Loading…</p>
  </div>
);

// ── Empty / Error states ──────────────────────────────────────
const EmptyState = ({ icon, message }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <p>{message}</p>
  </div>
);

// ── Recommended grid ──────────────────────────────────────────
const RecommendedGrid = ({ artists, onCardClick }) => (
  <div className="reco-grid">
    {artists.map((artist, i) => (
      <ArtistCard
        key={artist.idArtist}
        artist={artist}
        index={i}
        onClick={onCardClick}
      />
    ))}
  </div>
);

// ── Main App ──────────────────────────────────────────────────
const RECOMMENDED_SEEDS = ['coldplay', 'daft punk', 'adele', 'radiohead', 'eminem'];

function App() {
  const [activePage,    setActivePage]    = useState('home');
  const [sidebarOpen,   setSidebarOpen]   = useState(false);
  const [searchQuery,   setSearchQuery]   = useState('');
  const [searchVisible, setSearchVisible] = useState(false);
  const [modalData,     setModalData]     = useState(null);

  // ── Hooks ──────────────────────────────────────────────────
  const artistSearch  = useSearch(searchArtists);
  const recoSearch    = useSearch(searchArtists);
  const artistDetail  = useSearch(getArtist);

  // Load recommended on mount
  useEffect(() => {
    const seed = RECOMMENDED_SEEDS[Math.floor(Math.random() * RECOMMENDED_SEEDS.length)];
    recoSearch.execute(seed);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handlers ───────────────────────────────────────────────
  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    artistSearch.execute(searchQuery.trim());
    setSearchVisible(true);
  }, [searchQuery, artistSearch]);

  const handleBannerClick = useCallback((query) => {
    setSearchQuery(query);
    artistSearch.execute(query);
    setSearchVisible(true);
  }, [artistSearch]);

  const handleCardClick = useCallback(async (artist) => {
    await artistDetail.execute(artist.idArtist);
  }, [artistDetail]);

  // Open modal when artist detail loads
  useEffect(() => {
    if (artistDetail.data) setModalData(artistDetail.data);
  }, [artistDetail.data]);

  const handleNavChange = useCallback((page) => {
    setActivePage(page);
    setSidebarOpen(false);
    if (page === 'charts') handleBannerClick('top charts');
    if (page === 'songs')  handleBannerClick('popular music');
    if (page === 'foryou') {
      const seed = RECOMMENDED_SEEDS[Math.floor(Math.random() * RECOMMENDED_SEEDS.length)];
      recoSearch.execute(seed);
    }
  }, [handleBannerClick, recoSearch]);

  return (
    <PlayerProvider>
      <div className="app-layout">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <div className={sidebarOpen ? 'sidebar-wrap open' : 'sidebar-wrap'}>
          <Sidebar
            activePage={activePage}
            onNavChange={handleNavChange}
            onPlaylistClick={(q) => { handleBannerClick(q); setSidebarOpen(false); }}
          />
        </div>

        {/* Main content */}
        <div className="app-main">
          {/* Top bar */}
          <div className="topbar">
            <button className="hamburger-btn" onClick={() => setSidebarOpen(o => !o)} aria-label="Menu">
              <span /><span /><span />
            </button>

            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-input-wrap">
                <span className="search-icon-inner">🔍</span>
                <input
                  type="text"
                  placeholder="Search artists, albums…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
              <button type="submit" className="search-submit">Search</button>
            </form>

            <button className="notif-btn" aria-label="Notifications">
              🔔 <span className="notif-dot" />
            </button>
          </div>

          {/* Scrollable page area */}
          <div className="page-content">

            {/* ── Mood Banners ── */}
            <MoodBanners onBannerClick={handleBannerClick} />

            {/* ── Search Results ── */}
            {searchVisible && (
              <section className="results-section">
                <div className="section-header">
                  <h2>
                    {searchQuery ? `Results for "${searchQuery}"` : 'Search Results'}
                  </h2>
                  <button className="see-all" onClick={() => setSearchVisible(false)}>✕ close</button>
                </div>
                {artistSearch.loading && <Spinner />}
                {artistSearch.error && (
                  <EmptyState icon="⚠️" message={artistSearch.error} />
                )}
                {!artistSearch.loading && artistSearch.data?.length === 0 && (
                  <EmptyState icon="🔇" message={`No artists found for "${searchQuery}"`} />
                )}
                {artistSearch.data && artistSearch.data.length > 0 && (
                  <RecommendedGrid
                    artists={artistSearch.data}
                    onCardClick={handleCardClick}
                  />
                )}
              </section>
            )}

            {/* ── Recently Played ── */}
            <TrackList
              title="Recently Played"
              onSeeAll={() => handleBannerClick('top hits')}
            />

            {/* ── Recommended For You ── */}
            <section className="results-section">
              <div className="section-header">
                <h2>Recommended For You</h2>
                <button className="see-all" onClick={() => {
                  const seed = RECOMMENDED_SEEDS[Math.floor(Math.random() * RECOMMENDED_SEEDS.length)];
                  recoSearch.execute(seed);
                }}>
                  refresh
                </button>
              </div>
              {recoSearch.loading && <Spinner />}
              {recoSearch.error && <EmptyState icon="⚠️" message={recoSearch.error} />}
              {recoSearch.data && recoSearch.data.length > 0 && (
                <RecommendedGrid
                  artists={recoSearch.data.slice(0, 3)}
                  onCardClick={handleCardClick}
                />
              )}
            </section>

          </div>{/* end page-content */}
        </div>{/* end app-main */}

        {/* Player bar */}
        <PlayerBar />

        {/* Artist detail modal */}
        {modalData && (
          <ArtistModal
            data={modalData}
            onClose={() => { setModalData(null); artistDetail.reset(); }}
          />
        )}
      </div>
    </PlayerProvider>
  );
}

export default App;
