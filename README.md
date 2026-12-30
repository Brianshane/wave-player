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

## Code Entry Points

The application starts through the Vite document and React bootstrapping flow:

1. [index.html](index.html) provides the `<div id="root"></div>` mount element.
2. [src/main.jsx](src/main.jsx) creates the React root, imports the global styles, and renders `App` inside `StrictMode`.
3. [src/App.jsx](src/App.jsx) contains the application's state, browser-storage integration, import logic, and playback coordination.
4. [src/components/mainContent.jsx](src/components/mainContent.jsx) renders search, playlists, library views, and music import controls.
5. [src/components/player.jsx](src/components/player.jsx) renders the bottom playback controls.
6. [src/components/sidebar.jsx](src/components/sidebar.jsx) renders the desktop navigation sidebar.

When debugging a feature, start with `App` to trace shared state and callbacks, then follow the callback into `MainContent` or `Player`.

## Project Structure

```text
wave-player/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images and bundled assets
│   ├── components/         # Sidebar, library, and player UI
│   ├── database/           # IndexedDB access functions
│   ├── App.jsx             # Application state and playback coordination
│   ├── App.css             # App-specific styles
│   ├── index.css           # Global styles
│   └── main.jsx            # React entry point
├── index.html              # Vite HTML entry document
├── vite.config.js          # Vite plugins and devtools configuration
└── package.json            # Dependencies and npm scripts
```

## Execution Flow

### Application startup

1. `main.jsx` mounts `App` in `StrictMode`.
2. `App` restores playlists, liked songs, and recently played IDs from `localStorage`.
3. `App` calls `getAllSongs()` when it mounts.
4. [src/database/musicDB.js](src/database/musicDB.js) reads stored song records from the IndexedDB `WavePlayerDB` database.
5. Each restored record is converted back into a temporary audio URL and, when present, a temporary artwork URL.
6. `App` stores the restored song objects in React state and passes them to `MainContent` and `Player`.
7. Object URLs are revoked during component cleanup to release browser resources.

### Importing music

1. The file input in `MainContent` calls `handleImport(event)` in `App`.
2. `handleImport` filters the selected files for audio MIME types or supported filename extensions.
3. `getSongMetadata(file)` reads title, artist, album, and embedded artwork through `jsmediatags`.
4. The function creates temporary URLs with `URL.createObjectURL()` for playback and artwork display.
5. `saveSong()` removes temporary URLs, then stores the remaining file and metadata record in IndexedDB.
6. The imported songs are added to the React `songs` state so the library updates immediately.

### Playback

1. `playSong(index)` sets the selected index and play state, and records the song ID among recently played tracks.
2. `currentSong` is derived from the `songs` array and `currentIndex`.
3. An audio element is controlled by `App` and receives the selected song URL.
4. `togglePlay()`, `nextSong()`, and `previousSong()` update React state and invoke the browser audio API as needed.
5. `onTimeUpdate`, `onLoadedMetadata`, and `onEnded` on the audio element update the duration, progress, and next-track behavior.
6. `Player` displays playback state and sends seek, volume, shuffle, and repeat changes back to `App` through callbacks.

### Playlists and liked songs

1. `createPlaylist()` creates a named playlist with an empty `songIds` array.
2. `addSongToPlaylist()` appends a song ID unless it is already present.
3. `deletePLaylist()` removes a playlist from state.
4. `toggleLike()` adds or removes a song ID from liked-song state.
5. React effects serialize playlists, liked songs, and recently played IDs to `localStorage`.
6. `MainContent` derives the visible song list by filtering and sorting this state.

## Important Functions

| Function | Location | Responsibility | Main dependencies |
| --- | --- | --- | --- |
| `App` | [src/App.jsx](src/App.jsx) | Owns library, playback, playlist, liked-song, and recently played state | React hooks, `musicDB`, `jsmediatags` |
| `loadLibrary` | [src/App.jsx](src/App.jsx) | Loads saved songs and creates browser object URLs | `getAllSongs()`, `URL.createObjectURL()` |
| `getSavedData(key)` | [src/App.jsx](src/App.jsx) | Safely parses arrays from `localStorage` | `localStorage`, `JSON.parse()` |
| `getSongMetadata(file)` | [src/App.jsx](src/App.jsx) | Extracts title, artist, album, and artwork | `jsmediatags`, `Blob`, `File` |
| `handleImport(event)` | [src/App.jsx](src/App.jsx) | Filters, imports, and saves selected audio files | `getSongMetadata()`, `saveSong()`, `URL.createObjectURL()` |
| `playSong(index)` | [src/App.jsx](src/App.jsx) | Starts a selected song and updates recent history | `songs`, `recentlyPlayed` state |
| `togglePlay()` | [src/App.jsx](src/App.jsx) | Toggles the current play/pause state | `currentSong`, `isPlaying` state |
| `nextSong()` | [src/App.jsx](src/App.jsx) | Applies shuffle/repeat behavior and advances playback | `songs`, `isShuffle`, `repeatMode`, `currentIndex` |
| `previousSong()` | [src/App.jsx](src/App.jsx) | Restarts the song or moves to the previous track | `currentTime`, `audioRef`, `songs` |
| `createPlaylist()` | [src/App.jsx](src/App.jsx) | Creates a playlist with a browser-generated ID | `crypto.randomUUID()`, `prompt()` |
| `addSongToPlaylist()` | [src/App.jsx](src/App.jsx) | Adds a song ID to a playlist once | `playlists` state |
| `toggleLike()` | [src/App.jsx](src/App.jsx) | Adds or removes a liked song ID | `likedSongs` state |
| `saveSong(song)` | [src/database/musicDB.js](src/database/musicDB.js) | Writes a song record to IndexedDB | `idb`, `dbPromise` |
| `getAllSongs()` | [src/database/musicDB.js](src/database/musicDB.js) | Reads all saved records from IndexedDB | `idb`, `dbPromise` |
| `deleteSong(id)` | [src/database/musicDB.js](src/database/musicDB.js) | Deletes a saved song record | `idb`, `dbPromise` |
| `MainContent` | [src/components/mainContent.jsx](src/components/mainContent.jsx) | Derives filtered/sorted lists and renders library controls | React state, playlist IDs, liked IDs, callbacks |
| `Player` | [src/components/player.jsx](src/components/player.jsx) | Renders and controls the player footer | `currentSong`, playback state, callback props |
| `formatTime(time)` | [src/components/player.jsx](src/components/player.jsx) | Formats seconds as minutes and seconds | `Number.isFinite()` |

## Key Dependencies

- **React** supplies component state, effects, refs, and callback-based parent/child communication.
- **Vite** serves and builds the application. [vite.config.js](vite.config.js) enables React and Tailwind CSS plugins.
- **Tailwind CSS** provides utility classes used throughout the components.
- **Lucide React** supplies UI icons.
- **`jsmediatags`** reads metadata and embedded artwork from uploaded audio files.
- **`idb`** provides a Promise-based IndexedDB API for the persistent song library.
- **Browser APIs** supply `localStorage`, `Audio`, `Blob`, `File`, `crypto.randomUUID()`, and object URLs.

## Data Storage

Imported audio files, metadata, and embedded artwork are stored in the browser's IndexedDB database. Playlists, liked songs, and recently played song IDs are stored in `localStorage`.

Clearing browser site data removes the saved library and preferences.

## Browser Compatibility

Use a current desktop or mobile browser with support for IndexedDB, `localStorage`, the Web Audio HTML element, and the required audio codec. Private browsing modes, storage restrictions, disabled browser storage, or unavailable codecs may prevent the library from persisting or playing correctly. Audio codec support is browser-dependent; a format listed above may not play in every browser.

## Known Limitations

- The music library and preferences are local to the current browser and origin; they are not synchronized across devices or browsers.
- Clearing site data or using private browsing may remove imported songs or saved preferences.
- Storage quota limits can prevent large libraries or embedded artwork from being saved.
- There is no visible loading state or individual-song deletion control in the current UI.
- `deleteSong()` is implemented in [src/database/musicDB.js](src/database/musicDB.js), but it is not currently called by the interface.
- `isLibraryLoaded` is stored in `App` but is not currently used to render loading or empty-state behavior.
- The recent-history sort and title/artist search contain known code issues that should be corrected before they are treated as fully reliable.
- The sidebar is presentation-only in several places and is not yet connected to the library view controls.
- No automated test suite or test npm script is currently included. Vitest is installed, but test coverage for imports, metadata, storage, playlists, search, and playback has not been added.
- No screenshots or recorded demo are currently included in the README.
- No license file or license is currently specified for the project.

## Testing

Run linting and a production build as the available verification checks:

```bash
npm run lint
npm run build
```

Automated unit and integration tests have not yet been added. Suggested coverage should include file filtering, metadata fallback, IndexedDB restoration, object URL cleanup, playlist updates, liked songs, search, recently played songs, and playback controls.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
