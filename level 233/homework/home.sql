
-- 1. Products ცხრილის შექმნა და 8 პროდუქტის დამატება

CREATE TABLE products (
    id INT,
    title VARCHAR(100),
    price DECIMAL(10, 2)
);

INSERT INTO products (id, title, price)
VALUES
    (1, 'Apple', 3.50),
    (2, 'Samsung Phone', 800),
    (3, 'Computer', 1500),
    (4, 'AirPods', 250),
    (5, 'Speaker', 120),
    (6, 'iPhone', 1000),
    (7, 'Charger', 40),
    (8, 'Asus Laptop', 2200);

-- 1. პროდუქტები, რომელთა title იწყება A-თი
SELECT * FROM products
WHERE title LIKE 'A%';

-- 2. პროდუქტები, რომელთა title მთავრდება r-ზე
SELECT * FROM products
WHERE title LIKE '%r';

-- 3. პროდუქტები, რომელთა title-ში გვხვდება phone
SELECT * FROM products
WHERE title LIKE '%phone%';


-- 4. Users ცხრილის შექმნა და 8 მომხმარებლის დამატება

CREATE TABLE users (
    id INT,
    name VARCHAR(100),
    email VARCHAR(100)
);

INSERT INTO users (id, name, email)
VALUES
    (1, 'Nika', 'nika@gmail.com'),
    (2, 'Giorgi', 'giorgi@gmail.com'),
    (3, 'Ana', 'ana@yahoo.com'),
    (4, 'Giga', 'giga@gmail.com'),
    (5, 'Mariam', 'mariam@hotmail.com'),
    (6, 'Luka', 'luka@gmail.com'),
    (7, 'Gabrieli', 'gabrieli@gmail.com'),
    (8, 'Saba', 'saba@yahoo.com');

-- 4. მომხმარებლები, რომელთა email მთავრდება @gmail.com-ზე
SELECT * FROM users
WHERE email LIKE '%@gmail.com';

-- 5. მომხმარებლები, რომელთა name იწყება G-თი
SELECT * FROM users
WHERE name LIKE 'G%';


-- 6. Movies ცხრილის შექმნა და 10 ფილმის დამატება

CREATE TABLE movies (
    id INT,
    title VARCHAR(100),
    genre VARCHAR(50)
);

INSERT INTO movies (id, title, genre)
VALUES
    (1, 'Love Story', 'Romance'),
    (2, 'Crazy Love', 'Comedy'),
    (3, 'Interstellar', 'Sci-Fi'),
    (4, 'Action Hero', 'Action'),
    (5, 'Love Actually', 'Romance'),
    (6, 'The Dark Knight', 'Action'),
    (7, 'Love Again', 'Romance'),
    (8, 'The Notebook', 'Drama'),
    (9, 'Action Point', 'Action Comedy'),
    (10, 'Titanic', 'Romance');

-- 6. ფილმები, რომელთა title-ში გვხვდება Love
SELECT * FROM movies
WHERE title LIKE '%Love%';

-- 7. ფილმები, რომელთა genre იწყება Action-ით
SELECT * FROM movies
WHERE genre LIKE 'Action%';


-- 8. Employees ცხრილის შექმნა და 8 თანამშრომლის დამატება

CREATE TABLE employees (
    id INT,
    name VARCHAR(100),
    position VARCHAR(100)
);

INSERT INTO employees (id, name, position)
VALUES
    (1, 'Nika', 'Manager'),
    (2, 'Giorgi', 'Developer'),
    (3, 'Ana', 'HR Manager'),
    (4, 'Mariam', 'Designer'),
    (5, 'Luka', 'Project Manager'),
    (6, 'Saba', 'Accountant'),
    (7, 'Giga', 'Sales Manager'),
    (8, 'Data', 'Support Specialist');

-- 8. თანამშრომლები, რომელთა position-ში გვხვდება Manager
SELECT * FROM employees
WHERE position LIKE '%Manager%';
