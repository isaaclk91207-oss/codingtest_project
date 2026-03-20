import React from 'react';
import './MoodBanners.css';

const MoodBanners = ({ onBannerClick }) => {
  return (
    <div className="banners">
      <div className="banner banner-pink" onClick={() => onBannerClick('pop hits')}>
        <div className="banner-text">
          <h2 className="banner-title">GET LOST</h2>
          <p className="banner-sub">in your music.</p>
        </div>
        <button className="banner-play" aria-label="Play Get Lost">▶</button>
      </div>

      <div className="banner banner-blue" onClick={() => onBannerClick('mellow beats')}>
        <div className="banner-text">
          <h2 className="banner-title">MELLOW</h2>
          <p className="banner-sub">beats.</p>
        </div>
        <button className="banner-play" aria-label="Play Mellow">▶</button>
      </div>
    </div>
  );
};

export default MoodBanners;
