const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('app.db');

app.use(express.json());

db.prepare(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER,
    name TEXT,
    price REAL
  )
`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER,
    name TEXT,
    age INTEGER
  )
`).run();

app.get('/items', (req, res) => {
  const items = db.prepare('SELECT * FROM items').all();
  res.json(items);
});

app.get('/items/:id', (req, res) => {
  const id = req.params.id;
  const item = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
  res.json(item);
});

app.get('/users', (req, res) => {
  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  res.json(user);
});
