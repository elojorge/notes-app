import express, { Request, Response } from 'express';
import Database from 'better-sqlite3';
import cors from 'cors';

const app = express();
const db = new Database('notes.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT,
    tags TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(cors());
app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy' });
});

app.get('/api/notes', (req: Request, res: Response) => {
  const notes = db.prepare('SELECT * FROM notes ORDER BY updated_at DESC').all();
  res.json(notes);
});

app.post('/api/notes', (req: Request, res: Response) => {
  const { title, content, tags } = req.body;
  const stmt = db.prepare('INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)');
  const info = stmt.run(title, content, tags);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.get('/api/notes/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(id);
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

app.put('/api/notes/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content, tags } = req.body;
  db.prepare('UPDATE notes SET title = ?, content = ?, tags = ? WHERE id = ?').run(title, content, tags, id);
  res.json({ message: 'Updated' });
});

app.delete('/api/notes/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM notes WHERE id = ?').run(id);
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
  console.log('Notes app running on port 3000');
});
