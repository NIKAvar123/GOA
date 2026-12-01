

--null
CREATE TABLE users (
    id INT,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

INSERT INTO users (id, username, email)
VALUES
    (1, 'nika', 'nika@gmail.com'),
    (2, 'giorgi', 'giorgi@gmail.com'),
    (3, 'ana', 'ana@gmail.com');

SELECT * FROM users;


--check


CREATE TABLE products (
    id INT,
    name VARCHAR(100),
    price DECIMAL(10, 2) CHECK (price > 0)
);

INSERT INTO products (id, name, price)
VALUES
    (1, 'Laptop', 1500),
    (2, 'Mouse', 50),
    (3, 'Keyboard', 120);

SELECT * FROM products;




--unique

CREATE TABLE employees (
    id INT,
    name VARCHAR(50),
    email VARCHAR(100) UNIQUE
);

INSERT INTO employees (id, name, email)
VALUES
    (1, 'Nika', 'nika@gmail.com'),
    (2, 'Giorgi', 'giorgi@gmail.com'),
    (3, 'Ana', 'ana@gmail.com');

SELECT * FROM employees;







--default
CREATE TABLE orders (
    id INT,
    customer_name VARCHAR(50),
    status VARCHAR(20) DEFAULT 'pending'
);

INSERT INTO orders (id, customer_name, status)
VALUES (1, 'Nika', 'completed');

INSERT INTO orders (id, customer_name)
VALUES (2, 'Giorgi');

INSERT INTO orders (id, customer_name, status)
VALUES (3, 'Ana', 'cancelled');

SELECT * FROM orders;














--key
CREATE TABLE cars (
    id INT PRIMARY KEY,
    brand VARCHAR(50),
    year INT
);

INSERT INTO cars (id, brand, year)
VALUES
    (1, 'BMW', 2022),
    (2, 'Mercedes', 2023),
    (3, 'Toyota', 2021);

SELECT * FROM cars;












--union
CREATE TABLE school_students (
    name VARCHAR(50)
);

CREATE TABLE course_students (
    name VARCHAR(50)
);

INSERT INTO school_students (name)
VALUES
    ('Nika'),
    ('Giorgi'),
    ('Ana');

INSERT INTO course_students (name)
VALUES
    ('Nika'),
    ('Luka'),
    ('Ana');

SELECT name FROM school_students
UNION
SELECT name FROM course_students;