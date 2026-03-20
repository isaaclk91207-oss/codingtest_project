const axios = require('axios');

const BASE_URL = process.env.AUDIODB_BASE_URL || 'https://www.theaudiodb.com/api/v1/json';
const API_KEY  = process.env.AUDIODB_API_KEY  || '2';

// Shared axios instance with timeout
const client = axios.create({
  baseURL: `${BASE_URL}/${API_KEY}`,
  timeout: 8000,
});

// ── Search artists by name ────────────────────────────────────
const searchArtists = async (query) => {
  const { data } = await client.get('/search.php', { params: { s: query } });
  return data.artists || [];
};

// ── Search albums by artist name ──────────────────────────────
const searchAlbums = async (artistName) => {
  const { data } = await client.get('/searchalbum.php', { params: { s: artistName } });
  return data.album || [];
};

// ── Get single artist by ID ───────────────────────────────────
const getArtistById = async (id) => {
  const { data } = await client.get('/artist.php', { params: { i: id } });
  return data.artists?.[0] || null;
};

// ── Get albums by artist ID ───────────────────────────────────
const getAlbumsByArtistId = async (artistId) => {
  const { data } = await client.get('/album.php', { params: { i: artistId } });
  return data.album || [];
};

// ── Get tracks by album ID ────────────────────────────────────
const getTracksByAlbumId = async (albumId) => {
  const { data } = await client.get('/track.php', { params: { m: albumId } });
  return data.track || [];
};

// ── Get top tracks by artist ID ───────────────────────────────
const getTopTracks = async (artistId) => {
  const { data } = await client.get('/track-top10.php', { params: { s: artistId } });
  return data.track || [];
};

// ── Search tracks by name ─────────────────────────────────────
const searchTracks = async (query) => {
  const { data } = await client.get('/searchtrack.php', { params: { t: query } });
  return data.track || [];
};

module.exports = {
  searchArtists,
  searchAlbums,
  getArtistById,
  getAlbumsByArtistId,
  getTracksByAlbumId,
  getTopTracks,
  searchTracks,
};
