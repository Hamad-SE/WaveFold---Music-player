# Wavefold — MERN Music Player (Task 3)

Full MERN stack music player with playlist functionality, search/category filters, and play/pause/skip/volume controls.

## Stack
- **MongoDB** — stores tracks (and playlists)
- **Express** — REST API (`/server`)
- **React (Vite)** — frontend (`/client`)
- **Node.js** — runtime

## Project Structure
```
music-player-mern/
├── server/
│   ├── models/        Track.js, Playlist.js
│   ├── routes/         tracks.js, playlists.js
│   ├── server.js       Express entry point
│   ├── seed.js          Seeds sample tracks
│   └── .env.example
└── client/
    ├── src/
    │   ├── components/  Sidebar, TrackList, TrackForm, Player
    │   ├── App.jsx
    │   ├── api.js        Axios calls to backend
    │   └── index.css
    └── vite.config.js
```

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env     # set your MONGO_URI if needed
npm run dev               # or: npm start
```
Runs on `http://localhost:5000`.

> Make sure MongoDB is running locally before starting the backend. If you use a local MongoDB server, start it with `mongod` or use MongoDB Atlas and update `MONGO_URI` in `server/.env`.

### Seed sample data (optional)
```bash
node seed.js
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```
Runs on `http://localhost:5173`, proxies `/api` requests to the backend.

### Optional: explicit client API URL
Create `client/.env` with:
```env
VITE_API_URL=/api
```
If you need the frontend to call a different backend host or port, set `VITE_API_URL` to that full URL, for example:
```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | /api/tracks          | List tracks (supports `?search=` & `?category=`) |
| GET    | /api/tracks/:id       | Get single track          |
| POST   | /api/tracks           | Create track              |
| PUT    | /api/tracks/:id        | Update track              |
| DELETE | /api/tracks/:id        | Delete track              |
| GET    | /api/playlists         | List playlists            |
| POST   | /api/playlists          | Create playlist           |
| PUT    | /api/playlists/:id       | Update playlist            |
| DELETE | /api/playlists/:id       | Delete playlist            |

## Features (Task 3 Requirements)
- Web-based music player with playlist functionality (tracks stored in MongoDB)
- Search by title/artist and filter by category (Lo-fi, Electronic, Acoustic, Ambient, etc.)
- Play, pause, skip (next/previous), and volume control
- Add/delete tracks via the UI (CRUD against the Express API)

## Notes
- Provide a real audio file URL in the `src` field when adding a track to enable playback.
- Update `MONGO_URI` in `.env` for MongoDB Atlas if not running locally.
