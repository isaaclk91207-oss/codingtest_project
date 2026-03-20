import axios from 'axios';

// All requests go to our Node.js backend (proxied in dev via package.json "proxy")
const api = axios.create({
  baseURL: '/api/music',
  timeout: 10000,
});

// ── Search artists ────────────────────────────────────────────
export const searchArtists = async (query) => {
  const { data } = await api.get('/search', { params: { q: query } });
  return data.artists;
};

// ── Search albums ─────────────────────────────────────────────
export const searchAlbums = async (artistName) => {
  const { data } = await api.get('/albums', { params: { artist: artistName } });
  return data.albums;
};

// ── Get artist detail + albums ────────────────────────────────
export const getArtist = async (id) => {
  const { data } = await api.get(`/artist/${id}`);
  return data; // { artist, albums }
};

// ── Get album tracks ──────────────────────────────────────────
export const getAlbumTracks = async (albumId) => {
  const { data } = await api.get(`/album/${albumId}/tracks`);
  return data.tracks;
};

// ── Get top 10 tracks ─────────────────────────────────────────
export const getTopTracks = async (artistId) => {
  const { data } = await api.get(`/artist/${artistId}/top`);
  return data.tracks;
};

// ── Search tracks ─────────────────────────────────────────────
export const searchTracks = async (trackName) => {
  const { data } = await api.get('/tracks', { params: { t: trackName } });
  return data.tracks;
};
