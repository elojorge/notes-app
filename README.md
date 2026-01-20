# Notes App

A simple and elegant note-taking application built with TypeScript and Express.

## Features

- Create, edit, delete notes
- Organize notes with tags
- Search functionality
- Rich text editing
- Export notes
- Dark mode
- Offline support
- Cloud sync

## Installation

```bash
git clone git@github.com:elojorge/notes-app.git
cd notes-app
npm install
```

## Running

```bash
npm run dev
```

## API Endpoints

- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create note
- `GET /api/notes/:id` - Get note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/tags` - Get all tags
- `POST /api/search` - Search notes

## Tech Stack

- TypeScript
- Express.js
- SQLite
- Vue.js (frontend)

## License

MIT License
