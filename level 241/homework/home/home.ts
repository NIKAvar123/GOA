

// sql
// -- დავალება 1
// CREATE TABLE students1 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     age INTEGER,
//     city VARCHAR(50)
// );

// INSERT INTO students1 VALUES
// (1, 'Giorgi', 18, 'Tbilisi'),
// (2, 'Nika', 19, 'Batumi'),
// (3, 'Luka', 17, 'Kutaisi'),
// (4, 'Ana', 18, 'Tbilisi'),
// (5, 'Mariam', 20, 'Batumi'),
// (6, 'Saba', 19, 'Tbilisi'),
// (7, 'Data', 18, 'Kutaisi'),
// (8, 'Elene', 17, 'Rustavi'),
// (9, 'Giga', 20, 'Batumi'),
// (10, 'Nino', 19, 'Tbilisi');

// SELECT city, COUNT(*) AS students_count
// FROM students1
// GROUP BY city;


// -- დავალება 2
// CREATE TABLE products1 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     category VARCHAR(50),
//     price DECIMAL(10, 2)
// );

// INSERT INTO products1 VALUES
// (1, 'iPhone', 'Electronics', 1200),
// (2, 'Samsung', 'Electronics', 900),
// (3, 'Laptop', 'Electronics', 2000),
// (4, 'T-shirt', 'Clothes', 50),
// (5, 'Jeans', 'Clothes', 100),
// (6, 'Jacket', 'Clothes', 180),
// (7, 'Book', 'Books', 25),
// (8, 'Novel', 'Books', 30),
// (9, 'History Book', 'Books', 40),
// (10, 'Headphones', 'Electronics', 150);

// SELECT category, COUNT(*) AS products_count
// FROM products1
// GROUP BY category;


// -- დავალება 3
// CREATE TABLE employees1 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     department VARCHAR(50),
//     salary DECIMAL(10, 2)
// );

// INSERT INTO employees1 VALUES
// (1, 'Giorgi', 'IT', 5000),
// (2, 'Nika', 'IT', 6000),
// (3, 'Luka', 'HR', 3000),
// (4, 'Ana', 'HR', 4000),
// (5, 'Mariam', 'Finance', 5500),
// (6, 'Saba', 'Finance', 6500),
// (7, 'Data', 'IT', 4500),
// (8, 'Nino', 'HR', 3500),
// (9, 'Elene', 'Finance', 7000),
// (10, 'Giga', 'IT', 5500);

// SELECT department, AVG(salary) AS average_salary
// FROM employees1
// GROUP BY department;


// -- დავალება 4
// CREATE TABLE orders1 (
//     id INTEGER PRIMARY KEY,
//     customer_name VARCHAR(50),
//     product_name VARCHAR(50),
//     price DECIMAL(10, 2)
// );

// INSERT INTO orders1 VALUES
// (1, 'Giorgi', 'Laptop', 2000),
// (2, 'Nika', 'Phone', 1200),
// (3, 'Giorgi', 'Mouse', 50),
// (4, 'Ana', 'Keyboard', 100),
// (5, 'Nika', 'Headphones', 150),
// (6, 'Luka', 'Monitor', 500),
// (7, 'Ana', 'Mouse', 50),
// (8, 'Giorgi', 'Keyboard', 100),
// (9, 'Luka', 'Laptop', 1800),
// (10, 'Nika', 'Monitor', 400);

// SELECT customer_name, SUM(price) AS total_spent
// FROM orders1
// GROUP BY customer_name;


// -- დავალება 5
// CREATE TABLE students2 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     class_name VARCHAR(50),
//     grade INTEGER
// );

// INSERT INTO students2 VALUES
// (1, 'Giorgi', 'Class A', 90),
// (2, 'Nika', 'Class A', 85),
// (3, 'Luka', 'Class A', 95),
// (4, 'Ana', 'Class A', 88),
// (5, 'Mariam', 'Class B', 80),
// (6, 'Saba', 'Class B', 75),
// (7, 'Data', 'Class B', 90),
// (8, 'Nino', 'Class C', 85),
// (9, 'Elene', 'Class C', 92),
// (10, 'Giga', 'Class C', 78),
// (11, 'Davit', 'Class C', 89),
// (12, 'Tako', 'Class C', 95);

// SELECT class_name, COUNT(*) AS students_count
// FROM students2
// GROUP BY class_name
// HAVING COUNT(*) > 3;


// -- დავალება 6
// CREATE TABLE products2 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     category VARCHAR(50),
//     price DECIMAL(10, 2)
// );

// INSERT INTO products2 VALUES
// (1, 'iPhone', 'Electronics', 1200),
// (2, 'Samsung', 'Electronics', 900),
// (3, 'Laptop', 'Electronics', 2000),
// (4, 'Mouse', 'Electronics', 50),
// (5, 'T-shirt', 'Clothes', 40),
// (6, 'Jeans', 'Clothes', 80),
// (7, 'Jacket', 'Clothes', 150),
// (8, 'Shoes', 'Clothes', 200),
// (9, 'Book', 'Books', 25),
// (10, 'Novel', 'Books', 30),
// (11, 'History Book', 'Books', 45),
// (12, 'Science Book', 'Books', 60);

// SELECT category, AVG(price) AS average_price
// FROM products2
// GROUP BY category
// HAVING AVG(price) > 100;


// -- დავალება 7
// CREATE TABLE employees2 (
//     id INTEGER PRIMARY KEY,
//     name VARCHAR(50),
//     department VARCHAR(50),
//     salary DECIMAL(10, 2)
// );

// INSERT INTO employees2 VALUES
// (1, 'Giorgi', 'IT', 5000),
// (2, 'Nika', 'IT', 6000),
// (3, 'Luka', 'HR', 3000),
// (4, 'Ana', 'HR', 4000),
// (5, 'Mariam', 'Finance', 5500),
// (6, 'Saba', 'Finance', 6500),
// (7, 'Data', 'IT', 4500),
// (8, 'Nino', 'HR', 3500),
// (9, 'Elene', 'Finance', 7000),
// (10, 'Giga', 'IT', 5500),
// (11, 'Davit', 'Marketing', 4000),
// (12, 'Tako', 'Marketing', 3000);

// SELECT department, SUM(salary) AS total_salary
// FROM employees2
// GROUP BY department
// HAVING SUM(salary) > 10000;


// -- დავალება 8
// CREATE TABLE orders2 (
//     id INTEGER PRIMARY KEY,
//     customer_name VARCHAR(50),
//     product_name VARCHAR(50),
//     category VARCHAR(50),
//     price DECIMAL(10, 2)
// );

// INSERT INTO orders2 VALUES
// (1, 'Giorgi', 'Laptop', 'Electronics', 1200),
// (2, 'Nika', 'Phone', 'Electronics', 900),
// (3, 'Ana', 'Mouse', 'Electronics', 100),
// (4, 'Luka', 'Keyboard', 'Electronics', 150),
// (5, 'Giorgi', 'T-shirt', 'Clothes', 80),
// (6, 'Nika', 'Jeans', 'Clothes', 120),
// (7, 'Ana', 'Jacket', 'Clothes', 200),
// (8, 'Luka', 'Shoes', 'Clothes', 180),
// (9, 'Giorgi', 'Book', 'Books', 30),
// (10, 'Nika', 'Novel', 'Books', 40),
// (11, 'Ana', 'History Book', 'Books', 60),
// (12, 'Luka', 'Science Book', 'Books', 80),
// (13, 'Giga', 'Monitor', 'Electronics', 500),
// (14, 'Mariam', 'Hoodie', 'Clothes', 150),
// (15, 'Saba', 'Notebook', 'Books', 20);

// SELECT
//     category,
//     COUNT(*) AS orders_count,
//     AVG(price) AS average_price
// FROM orders2
// GROUP BY category
// HAVING COUNT(*) > 3 AND AVG(price) > 50;
