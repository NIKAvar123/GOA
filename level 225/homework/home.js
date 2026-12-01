// SQLite-ს რა ტიპები აქვს?
// SQLite-ს აქვს 5 ძირითადი Storage Class:
// NULL — ცარიელი მნიშვნელობა.
// INTEGER — მთელი რიცხვები, მაგალითად 10, 25, -5.
// REAL — ათწილადი რიცხვები, მაგალითად 10.5, 3.14.
// TEXT — ტექსტი, მაგალითად "Giorgi".
// BLOB — ბინარული მონაცემები, მაგალითად ფაილის ან სურათის მონაცემები.

// CREATE TABLE users (
//     id INTEGER,
//     name TEXT,
//     age INTEGER,
//     height REAL,
//     photo BLOB,
//     email TEXT
// );








// SQLite-ში ტიპების სისტემა შედარებით მოქნილია. სხვა მონაცემთა ბაზებისგან განსხვავებით, SQLite-ში სვეტს აქვს type affinity, ანუ SQLite ცდილობს მონაცემი სვეტის ტიპთან შესაბამისობაში შეინახოს, მაგრამ ძალიან მკაცრად არ ზღუდავს მას.


// CREATE TABLE users (
//     name TEXT,
//     age INTEGER
// );









// Migration (მიგრაცია) არის მონაცემთა ბაზის სტრუქტურის ცვლილების მართვის მეთოდი.

// CREATE TABLE users (
//     id INTEGER,
//     name TEXT
// );














// npm install better-sqlite3
