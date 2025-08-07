const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./blogs.db');

db.run(`CREATE TABLE IF NOT EXISTS blogs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  content TEXT,
  cover TEXT
)`);

app.get('/blogs', (req, res) => {
  db.all('SELECT * FROM blogs', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/blogs/:id', (req, res) => {
  db.get('SELECT * FROM blogs WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
});

app.post('/blogs', (req, res) => {
  const { content, cover } = req.body;
  db.run('INSERT INTO blogs (content, cover) VALUES (?, ?)', [content, cover], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, content, cover });
  });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(Server running on port ${port});
});
