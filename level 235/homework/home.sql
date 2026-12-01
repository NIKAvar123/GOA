
-- 1. Students ცხრილის შექმნა და მონაცემების დამატება

CREATE TABLE students (
    id INT,
    name VARCHAR(50),
    age INT,
    grade INT
);

INSERT INTO students (id, name, age, grade)
VALUES
    (1, 'Nika', 20, 85),
    (2, 'Giorgi', 18, 72),
    (3, 'Ana', 22, 95),
    (4, 'Mariam', 19, 68),
    (5, 'Luka', 21, 90),
    (6, 'Saba', 18, 80);

-- 1. სტუდენტები ასაკის ზრდადობით
SELECT * FROM students
ORDER BY age ASC;

-- 2. სტუდენტები ასაკის კლებადობით
SELECT * FROM students
ORDER BY age DESC;

-- 3. სტუდენტები ქულების ზრდადობით
SELECT * FROM students
ORDER BY grade ASC;

-- 4. სტუდენტები ქულების კლებადობით
SELECT * FROM students
ORDER BY grade DESC;


-- 5. Products ცხრილის შექმნა და მონაცემების დამატება

CREATE TABLE products (
    id INT,
    name VARCHAR(50),
    price DECIMAL(10, 2),
    quantity INT
);

INSERT INTO products (id, name, price, quantity)
VALUES
    (1, 'Keyboard', 80, 15),
    (2, 'Mouse', 30, 40),
    (3, 'Monitor', 250, 8),
    (4, 'Headphones', 60, 25),
    (5, 'Laptop', 1200, 5),
    (6, 'USB Cable', 10, 100),
    (7, 'Webcam', 80, 12);

-- 5. პროდუქტები ფასის ზრდადობით
SELECT * FROM products
ORDER BY price ASC;

-- 6. პროდუქტები ფასის კლებადობით
SELECT * FROM products
ORDER BY price DESC;

-- 7. პროდუქტები რაოდენობის კლებადობით
SELECT * FROM products
ORDER BY quantity DESC;


-- 8. Employees ცხრილის შექმნა და მონაცემების დამატება

CREATE TABLE employees (
    id INT,
    name VARCHAR(50),
    salary DECIMAL(10, 2),
    department VARCHAR(50)
);

INSERT INTO employees (id, name, salary, department)
VALUES
    (1, 'Nika', 2500, 'IT'),
    (2, 'Ana', 3000, 'HR'),
    (3, 'Giorgi', 2200, 'IT'),
    (4, 'Mariam', 3500, 'Finance'),
    (5, 'Luka', 2800, 'HR'),
    (6, 'Saba', 2000, 'Finance');

-- 8. თანამშრომლები ხელფასის კლებადობით
SELECT * FROM employees
ORDER BY salary DESC;

-- 9. თანამშრომლები სახელების ანბანური თანმიმდევრობით
SELECT * FROM employees
ORDER BY name ASC;

-- 10. თანამშრომლები სახელების უკუღმა ანბანური თანმიმდევრობით
SELECT * FROM employees
ORDER BY name DESC;


-- 11. სტუდენტები ასაკის ზრდადობით,
-- ხოლო ასაკის დამთხვევისას ქულის კლებადობით
SELECT * FROM students
ORDER BY age ASC, grade DESC;

-- 12. პროდუქტები ფასის ზრდადობით,
-- ხოლო ფასის დამთხვევისას რაოდენობის კლებადობით
SELECT * FROM products
ORDER BY price ASC, quantity DESC;

-- 13. თანამშრომლები განყოფილების ანბანური თანმიმდევრობით,
-- ხოლო ერთ განყოფილებაში ხელფასის კლებადობით
SELECT * FROM employees
ORDER BY department ASC, salary DESC;


-- 14. სტუდენტები, რომელთა ქულა 80-ზე მეტია,
-- დალაგებული ქულის კლებადობით
SELECT * FROM students
WHERE grade > 80
ORDER BY grade DESC;

-- 15. პროდუქტები, რომელთა ფასი 100-ზე ნაკლებია,
-- დალაგებული ფასის ზრდადობით
SELECT * FROM products
WHERE price < 100
ORDER BY price ASC;
