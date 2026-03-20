import React from 'react';
import './Sidebar.css';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Home',        id: 'home' },
  { icon: '🎵', label: 'Songs',       id: 'songs' },
  { icon: '📋', label: 'Playlists',   id: 'playlists' },
  { icon: '💫', label: 'Just for You',id: 'foryou' },
  { icon: '📈', label: 'Top Charts',  id: 'charts' },
];

const PLAYLISTS = [
  { icon: '🏋️', label: 'Workout Mix',      query: 'workout' },
  { icon: '🛋️', label: "Chillin' at Home", query: 'chill' },
  { icon: '🎷', label: 'Booping at Adobe',  query: 'jazz' },
  { icon: '🎛️', label: 'XD 4 Life',         query: 'electronic' },
];

const Sidebar = ({ activePage, onNavChange, onPlaylistClick }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Melo<span>dia</span></div>

      <div className="user-block">
        <div className="user-avatar">J</div>
        <div className="user-info">
          <span className="user-name">Joshua ▾</span>
          <span className="user-badge">PREMIUM</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-section-label">Browse</p>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-item${activePage === item.id ? ' active' : ''}`}
            onClick={() => onNavChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-playlists">
        <p className="nav-section-label">Your Playlists</p>
        <button className="add-playlist">
          <span className="add-icon">+</span>
          Create Playlist
        </button>
        {PLAYLISTS.map(p => (
          <button
            key={p.label}
            className="nav-item"
            onClick={() => onPlaylistClick(p.query)}
          >
            <span className="nav-icon">{p.icon}</span>
            {p.label}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
