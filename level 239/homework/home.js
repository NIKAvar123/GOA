// -- 1. Students ცხრილის შექმნა
// CREATE TABLE students (
//     id INTEGER PRIMARY KEY,
//     name TEXT,
//     age INTEGER,
//     grade INTEGER
// );

// -- მოსწავლეების დამატება
// INSERT INTO students (id, name, age, grade) VALUES
// (1, 'Giorgi', 18, 90),
// (2, 'Nika', 19, 85),
// (3, 'Luka', 17, 95),
// (4, 'Ana', 18, 88),
// (5, 'Mari', 20, 92),
// (6, 'Saba', 19, 80);

// -- მოსწავლეების რაოდენობის დათვლა
// SELECT COUNT(*) AS total_students
// FROM students;


// -- 2. Products ცხრილის შექმნა
// CREATE TABLE products (
//     id INTEGER PRIMARY KEY,
//     name TEXT,
//     price REAL
// );

// -- პროდუქტების დამატება
// INSERT INTO products (id, name, price) VALUES
// (1, 'Laptop', 2500),
// (2, 'Phone', 1200),
// (3, 'Mouse', 50),
// (4, 'Keyboard', 100),
// (5, 'Monitor', 800),
// (6, 'Headphones', 200),
// (7, 'Tablet', 900);

// -- პროდუქტების საშუალო ფასის გამოთვლა
// SELECT AVG(price) AS average_price
// FROM products;


// -- 3. ყველაზე ძვირი და იაფი პროდუქტის ფასის პოვნა
// SELECT
//     MAX(price) AS highest_price,
//     MIN(price) AS lowest_price
// FROM products;


// -- 4. Employees ცხრილის შექმნა
// CREATE TABLE employees (
//     id INTEGER PRIMARY KEY,
//     name TEXT,
//     salary REAL,
//     department TEXT
// );

// -- თანამშრომლების დამატება
// INSERT INTO employees (id, name, salary, department) VALUES
// (1, 'Giorgi', 3000, 'IT'),
// (2, 'Nika', 2500, 'HR'),
// (3, 'Luka', 3500, 'IT'),
// (4, 'Ana', 2800, 'Finance'),
// (5, 'Mari', 3200, 'HR'),
// (6, 'Saba', 4000, 'IT'),
// (7, 'Dato', 2700, 'Finance'),
// (8, 'Tako', 2900, 'Marketing');

// -- ყველა თანამშრომლის ხელფასის ჯამი
// SELECT SUM(salary) AS total_salary
// FROM employees;


// -- 5. Orders ცხრილის შექმნა
// CREATE TABLE orders (
//     id INTEGER PRIMARY KEY,
//     customer_name TEXT,
//     total_price REAL
// );

// -- შეკვეთების დამატება
// INSERT INTO orders (id, customer_name, total_price) VALUES
// (1, 'Giorgi', 150),
// (2, 'Nika', 300),
// (3, 'Luka', 250),
// (4, 'Ana', 500),
// (5, 'Mari', 100),
// (6, 'Saba', 400),
// (7, 'Dato', 200),
// (8, 'Tako', 350),
// (9, 'David', 600),
// (10, 'Elene', 150);

// -- ყველა აგრეგატული ფუნქციის გამოყენება ერთ მოთხოვნაში
// SELECT
//     COUNT(*) AS total_orders,
//     SUM(total_price) AS total_revenue,
//     AVG(total_price) AS average_order,
//     MAX(total_price) AS most_expensive_order,
//     MIN(total_price) AS cheapest_order
// FROM orders;