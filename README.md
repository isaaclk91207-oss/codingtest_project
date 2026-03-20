# 🎵 Melodia — Full Stack Music App
> Coding Test · Full Stack Developer Position · Visible One MM Limited

---

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, CSS Modules, Custom Hooks     |
| Backend   | Node.js, Express.js                     |
| API       | TheAudioDB (free, API key = `2`)        |
| HTTP      | Axios (frontend → backend → AudioDB)   |

---

## Project Structure

```
melodia/
├── backend/                  ← Node.js / Express
│   ├── src/
│   │   ├── index.js          ← Entry point, middleware setup
│   │   ├── routes/
│   │   │   └── music.js      ← All /api/music/* endpoints
│   │   └── services/
│   │       └── audiodbService.js  ← AudioDB API calls
│   ├── .env.example
│   └── package.json
│
└── frontend/                 ← React app
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api.js            ← Frontend API calls → backend
    │   ├── App.jsx           ← Main app + page logic
    │   ├── App.css
    │   ├── index.js
    │   ├── hooks/
    │   │   ├── usePlayer.js  ← Global player state (Context)
    │   │   └── useSearch.js  ← Generic async fetch hook
    │   ├── components/
    │   │   ├── Sidebar.jsx / .css
    │   │   ├── MoodBanners.jsx / .css
    │   │   ├── TrackList.jsx / .css
    │   │   ├── ArtistCard.jsx / .css
    │   │   ├── ArtistModal.jsx / .css
    │   │   └── PlayerBar.jsx / .css
    │   └── styles/
    │       └── global.css
    └── package.json
```

---

## Setup & Run

### 1. Backend

```bash
cd backend
cp .env.example .env      # copy env file
npm install
npm run dev               # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start                 # runs on http://localhost:3000
```

> The frontend `package.json` has `"proxy": "http://localhost:5000"` so all `/api/*` requests automatically go to the backend in development.

---

## API Endpoints (Backend)

| Method | Endpoint                          | Description                    |
|--------|-----------------------------------|--------------------------------|
| GET    | `/api/health`                     | Health check                   |
| GET    | `/api/music/search?q=coldplay`    | Search artists by name         |
| GET    | `/api/music/albums?artist=adele`  | Search albums by artist name   |
| GET    | `/api/music/artist/:id`           | Artist details + discography   |
| GET    | `/api/music/album/:id/tracks`     | Tracks for an album            |
| GET    | `/api/music/artist/:id/top`       | Top 10 tracks for artist       |
| GET    | `/api/music/tracks?t=bohemian`    | Search tracks by name          |

---

## Features

- 🎨 **Task 1** — Responsive news layout (see `task1-news-layout.html`)
- 🎵 **Task 2** — Music app matching Adobe XD design:
  - Left sidebar with Browse + Playlists
  - Two mood hero banners (GET LOST / MELLOW)
  - Recently Played track list with like/unlike
  - Recommended For You grid
  - Fixed bottom player bar with progress scrubbing
- 🔌 **Task 3** — Full AudioDB API integration:
  - Backend proxies all requests (hides API key, adds rate limiting)
  - Artist search with live results
  - Click any artist card → modal with bio + discography
  - Playlist buttons trigger live searches
  - Player bar updates on every play action

---

## Notes

- TheAudioDB free API key is `2` — no signup required
- Rate limiting: 100 req / 15 min per IP
- CORS restricted to `http://localhost:3000` in dev (configure `FRONTEND_URL` in `.env` for production)
