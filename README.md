# Wave Player

Wave Player is a browser-based music player built with React and Vite. Import local audio files, browse embedded metadata and artwork, organize songs into playlists, and control playback from a responsive player interface.

## Features

- Import multiple local audio files
- Persist imported songs and artwork in IndexedDB
- Read song title, artist, album, and embedded artwork with `jsmediatags`
- Play, pause, skip, shuffle, repeat, and adjust playback volume
- Seek through tracks with a progress slider
- Search songs by title or artist
- Create and delete playlists
- Add songs to playlists
- Mark and browse liked songs
- View recently played songs
- Restore the music library between sessions
- Responsive desktop and mobile layouts

## Supported Audio Formats

Wave Player accepts files through the browser's audio file picker and includes explicit filtering for MP3, WAV, OGG, M4A, and FLAC files.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- IndexedDB through `idb`
- `jsmediatags`
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Data Storage

Imported audio files, metadata, and embedded artwork are stored in the browser's IndexedDB database. Playlists, liked songs, and recently played song IDs are stored in `localStorage`.

Clearing browser site data removes the saved library and preferences.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
