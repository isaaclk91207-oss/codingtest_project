const express = require('express');
const router  = express.Router();
const {
  searchArtists,
  searchAlbums,
  getArtistById,
  getAlbumsByArtistId,
  getTracksByAlbumId,
  getTopTracks,
  searchTracks,
} = require('../services/audiodbService');

// Helper — wrap async route handlers
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ── GET /api/music/search?q=coldplay ─────────────────────────
// Search artists by name
router.get('/search', asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 1) {
    return res.status(400).json({ error: 'Query parameter "q" is required.' });
  }
  const artists = await searchArtists(q.trim());
  res.json({ artists });
}));

// ── GET /api/music/albums?artist=coldplay ────────────────────
// Search albums by artist name
router.get('/albums', asyncHandler(async (req, res) => {
  const { artist } = req.query;
  if (!artist) {
    return res.status(400).json({ error: 'Query parameter "artist" is required.' });
  }
  const albums = await searchAlbums(artist.trim());
  res.json({ albums });
}));

// ── GET /api/music/artist/:id ────────────────────────────────
// Get full artist details + albums
router.get('/artist/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [artist, albums] = await Promise.all([
    getArtistById(id),
    getAlbumsByArtistId(id),
  ]);
  if (!artist) {
    return res.status(404).json({ error: 'Artist not found.' });
  }
  res.json({ artist, albums });
}));

// ── GET /api/music/album/:id/tracks ──────────────────────────
// Get tracks for a specific album
router.get('/album/:id/tracks', asyncHandler(async (req, res) => {
  const tracks = await getTracksByAlbumId(req.params.id);
  res.json({ tracks });
}));

// ── GET /api/music/artist/:id/top ────────────────────────────
// Top 10 tracks for an artist
router.get('/artist/:id/top', asyncHandler(async (req, res) => {
  const tracks = await getTopTracks(req.params.id);
  res.json({ tracks });
}));

// ── GET /api/music/tracks?t=bohemian ─────────────────────────
// Search tracks by name
router.get('/tracks', asyncHandler(async (req, res) => {
  const { t } = req.query;
  if (!t) {
    return res.status(400).json({ error: 'Query parameter "t" is required.' });
  }
  const tracks = await searchTracks(t.trim());
  res.json({ tracks });
}));

// Route-level error handler
router.use((err, req, res, next) => {
  console.error('[MusicRoute Error]', err.message);
  if (err.response) {
    // Axios error from AudioDB
    res.status(502).json({ error: 'Failed to reach AudioDB API. Try again later.' });
  } else {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
