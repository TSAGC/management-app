const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const { randomUUID } = require('node:crypto');
const app = express();
const port = 3000;

app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Allow requests from frontend during development

// Initialize SQLite database
const db = new sqlite3.Database('./management.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    db.run(`
      CREATE TABLE IF NOT EXISTS taskAreas (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL
      )
    `);
    db.run(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        accountId TEXT,
        name TEXT NOT NULL,
        goal REAL DEFAULT 0,
        current REAL DEFAULT 0,
        FOREIGN KEY (accountId) REFERENCES taskAreas(id)
      )
    `);

    // Seed defaults if empty
    db.get('SELECT COUNT(1) as count FROM taskAreas', (e, row) => {
      if (!e && row && row.count === 0) {
        const stmt = db.prepare('INSERT INTO taskAreas (id, name) VALUES (?, ?)');
        ['Work', 'Personal', 'Today'].forEach((name) => stmt.run(randomUUID(), name));
        stmt.finalize();
      }
    });
  }
});

app.get('/', (req, res) => res.send('Management API Running'));

// List focus areas
app.get('/areas', (req, res) => {
  db.all('SELECT id, name FROM taskAreas ORDER BY name COLLATE NOCASE', (err, rows) => {
    if (err) return res.status(500).json({ error: 'failed_to_list_areas' });
    res.json(rows);
  });
});

// Create a new focus area
app.post('/areas', (req, res) => {
  const name = (req.body?.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });

  const id = randomUUID();
  db.run('INSERT INTO taskAreas (id, name) VALUES (?, ?)', [id, name], function (err) {
    if (err) return res.status(500).json({ error: 'failed_to_create_area' });
    res.status(201).json({ id, name });
  });
});

app.listen(port, () => console.log(`Server running on port ${port}`));