const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;

app.use(express.json());

const db = new Database("project.db");

// Table-ის შექმნა
db.prepare(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        quantity INTEGER NOT NULL
    )
`).run();


// GET - ყველა პროდუქტის წამოღება
app.get("/products", (req, res) => {
    const data = db.prepare("SELECT * FROM products").all();

    console.log(data);

    res.json(data);
});


// POST - ახალი პროდუქტის დამატება
app.post("/products", (req, res) => {
    const { name, price, quantity } = req.body;

    const stmt = db.prepare(`
        INSERT INTO products (name, price, quantity)
        VALUES (?, ?, ?)
    `);

    const info = stmt.run(name, price, quantity);

    res.json({
        id: info.lastInsertRowid,
        name,
        price,
        quantity
    });
});


// GET - კონკრეტული პროდუქტის მოძებნა ID-ით
app.get("/products/:id", (req, res) => {
    const { id } = req.params;

    const stmt = db.prepare(`
        SELECT * FROM products
        WHERE id = ?
    `);

    const product = stmt.get(id);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({
            error: "Product not found"
        });
    }
});


// DELETE - პროდუქტის წაშლა
app.delete("/products/:id", (req, res) => {
    const { id } = req.params;

    const stmt = db.prepare(`
        DELETE FROM products
        WHERE id = ?
    `);

    const info = stmt.run(id);

    if (info.changes > 0) {
        res.json({
            message: "Product deleted"
        });
    } else {
        res.status(404).json({
            error: "Product not found"
        });
    }
});


// Server-ის გაშვება
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});