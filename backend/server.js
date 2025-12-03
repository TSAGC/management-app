const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

app.use(express.json()); // Parse JSON bodies

// Initialize SQLite database
const db = new sqlite3.Database('./management.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    db.run(`
      CREATE TABLE IF NOT EXISTS taskAreas (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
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
  }
});

app.get('/', (req, res) => res.send('Finance API Running'));

app.listen(port, () => console.log(`Server running on port ${port}`));