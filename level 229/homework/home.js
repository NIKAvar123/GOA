
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('database.db');

app.use(express.json());

// ცხრილების შექმნა
db.exec(`
    CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL
    );
`);

// საწყისი მონაცემები
const itemCount = db.prepare(
    'SELECT COUNT(*) AS count FROM items'
).get().count;

if (itemCount === 0) {
    const insertItem = db.prepare(
        'INSERT INTO items (name, price) VALUES (?, ?)'
    );

    insertItem.run('Laptop', 1500);
    insertItem.run('Mouse', 50);
    insertItem.run('Keyboard', 100);
}

const userCount = db.prepare(
    'SELECT COUNT(*) AS count FROM users'
).get().count;

if (userCount === 0) {
    const insertUser = db.prepare(
        'INSERT INTO users (name, age) VALUES (?, ?)'
    );

    insertUser.run('Nika', 20);
    insertUser.run('Giorgi', 25);
    insertUser.run('Ana', 22);
}

// 1. GET /items — ყველა ნივთი
app.get('/items', (req, res) => {
    const items = db.prepare(
        'SELECT * FROM items'
    ).all();

    res.json(items);
});

// 2. GET /item/:id — კონკრეტული ნივთი
app.get('/item/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid item ID'
        });
    }

    const item = db.prepare(
        'SELECT * FROM items WHERE id = ?'
    ).get(id);

    if (!item) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.json(item);
});

// 3. GET /users — ყველა მომხმარებელი
app.get('/users', (req, res) => {
    const users = db.prepare(
        'SELECT * FROM users'
    ).all();

    res.json(users);
});

// 4. GET /user/:id — კონკრეტული მომხმარებელი
app.get('/user/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    const user = db.prepare(
        'SELECT * FROM users WHERE id = ?'
    ).get(id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.json(user);
});

// სერვერის გაშვება
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
