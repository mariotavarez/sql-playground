export interface SampleQuery {
  label: string
  sql: string
}

export interface Sample {
  id: string
  label: string
  description: string
  schema: string
  queries: SampleQuery[]
}

export const SAMPLES: Sample[] = [
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    description: 'Products, orders, customers',
    schema: `-- E-Commerce Schema
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  city TEXT,
  joined_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  total REAL NOT NULL DEFAULT 0
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price REAL NOT NULL
);

INSERT INTO customers (id, name, email, city) VALUES
  (1, 'Alice Johnson', 'alice@example.com', 'New York'),
  (2, 'Bob Smith', 'bob@example.com', 'Los Angeles'),
  (3, 'Carol White', 'carol@example.com', 'Chicago'),
  (4, 'David Brown', 'david@example.com', 'Houston'),
  (5, 'Eve Davis', 'eve@example.com', 'Phoenix'),
  (6, 'Frank Miller', 'frank@example.com', 'Philadelphia'),
  (7, 'Grace Wilson', 'grace@example.com', 'San Antonio'),
  (8, 'Henry Moore', 'henry@example.com', 'San Diego'),
  (9, 'Ivy Taylor', 'ivy@example.com', 'Dallas'),
  (10, 'Jack Anderson', 'jack@example.com', 'San Jose');

INSERT INTO products (id, name, category, price, stock) VALUES
  (1, 'Wireless Headphones', 'Electronics', 79.99, 142),
  (2, 'Mechanical Keyboard', 'Electronics', 129.99, 67),
  (3, 'USB-C Hub', 'Electronics', 49.99, 203),
  (4, 'Desk Lamp', 'Office', 39.99, 88),
  (5, 'Notebook Set', 'Stationery', 12.99, 500),
  (6, 'Coffee Mug', 'Kitchen', 14.99, 320),
  (7, 'Monitor Stand', 'Office', 59.99, 54),
  (8, 'Cable Organizer', 'Office', 9.99, 412),
  (9, 'Webcam HD', 'Electronics', 89.99, 31),
  (10, 'Mouse Pad XL', 'Electronics', 24.99, 175),
  (11, 'Standing Desk Mat', 'Office', 44.99, 63),
  (12, 'Portable Charger', 'Electronics', 34.99, 98);

INSERT INTO orders (id, customer_id, status, created_at, total) VALUES
  (1, 1, 'delivered', '2024-01-05', 209.97),
  (2, 2, 'delivered', '2024-01-12', 49.99),
  (3, 3, 'shipped', '2024-02-01', 154.97),
  (4, 1, 'delivered', '2024-02-14', 39.99),
  (5, 4, 'pending', '2024-03-01', 89.99),
  (6, 5, 'delivered', '2024-03-10', 44.98),
  (7, 6, 'cancelled', '2024-03-15', 129.99),
  (8, 7, 'delivered', '2024-03-20', 84.97),
  (9, 8, 'shipped', '2024-04-01', 174.97),
  (10, 9, 'delivered', '2024-04-05', 59.99),
  (11, 10, 'pending', '2024-04-10', 34.99),
  (12, 2, 'delivered', '2024-04-15', 109.98);

INSERT INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
  (1, 1, 1, 1, 79.99),
  (2, 1, 2, 1, 129.99),
  (3, 2, 3, 1, 49.99),
  (4, 3, 2, 1, 129.99),
  (5, 3, 4, 1, 39.99),
  (6, 4, 4, 1, 39.99),
  (7, 5, 9, 1, 89.99),
  (8, 6, 6, 3, 14.99),
  (9, 7, 2, 1, 129.99),
  (10, 8, 1, 1, 79.99),
  (11, 8, 5, 1, 12.99),
  (12, 9, 2, 1, 129.99),
  (13, 9, 3, 1, 49.99),
  (14, 10, 7, 1, 59.99),
  (15, 11, 12, 1, 34.99),
  (16, 12, 10, 2, 24.99),
  (17, 12, 8, 6, 9.99);`,
    queries: [
      {
        label: 'Top products by revenue',
        sql: `SELECT
  p.name,
  p.category,
  p.price,
  SUM(oi.quantity) AS units_sold,
  ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue
FROM products p
JOIN order_items oi ON oi.product_id = p.id
JOIN orders o ON o.id = oi.order_id
WHERE o.status != 'cancelled'
GROUP BY p.id, p.name, p.category, p.price
ORDER BY revenue DESC;`,
      },
      {
        label: 'Customer order summary',
        sql: `SELECT
  c.name,
  c.city,
  COUNT(o.id) AS order_count,
  ROUND(SUM(o.total), 2) AS total_spent,
  MAX(o.created_at) AS last_order
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name, c.city
ORDER BY total_spent DESC NULLS LAST;`,
      },
      {
        label: 'Low stock electronics',
        sql: `SELECT
  id,
  name,
  price,
  stock,
  CASE
    WHEN stock < 40 THEN 'Critical'
    WHEN stock < 80 THEN 'Low'
    ELSE 'OK'
  END AS stock_status
FROM products
WHERE category = 'Electronics'
ORDER BY stock ASC;`,
      },
    ],
  },
  {
    id: 'blog',
    label: 'Blog',
    description: 'Posts, users, comments, tags',
    schema: `-- Blog Schema
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'author',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TEXT,
  views INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE tags (
  id INTEGER PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  color TEXT NOT NULL DEFAULT '#58a6ff'
);

CREATE TABLE post_tags (
  post_id INTEGER NOT NULL REFERENCES posts(id),
  tag_id INTEGER NOT NULL REFERENCES tags(id),
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE comments (
  id INTEGER PRIMARY KEY,
  post_id INTEGER NOT NULL REFERENCES posts(id),
  author_id INTEGER REFERENCES users(id),
  body TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  likes INTEGER NOT NULL DEFAULT 0
);

INSERT INTO users (id, username, email, role) VALUES
  (1, 'alice_dev', 'alice@blog.com', 'admin'),
  (2, 'bob_writes', 'bob@blog.com', 'author'),
  (3, 'carol_codes', 'carol@blog.com', 'author'),
  (4, 'dave_reads', 'dave@blog.com', 'reader'),
  (5, 'eve_hacks', 'eve@blog.com', 'author');

INSERT INTO tags (id, name, color) VALUES
  (1, 'javascript', '#f7df1e'),
  (2, 'typescript', '#3178c6'),
  (3, 'react', '#61dafb'),
  (4, 'sql', '#ff7b72'),
  (5, 'css', '#264de4'),
  (6, 'performance', '#3fb950'),
  (7, 'beginners', '#d29922');

INSERT INTO posts (id, author_id, title, slug, body, status, published_at, views) VALUES
  (1, 1, 'Getting Started with TypeScript', 'getting-started-typescript', 'TypeScript adds static typing to JavaScript...', 'published', '2024-01-10', 4821),
  (2, 2, 'React 19 New Features', 'react-19-features', 'React 19 brings exciting new capabilities...', 'published', '2024-01-20', 8302),
  (3, 3, 'Writing Efficient SQL Queries', 'efficient-sql-queries', 'SQL optimization is crucial for performance...', 'published', '2024-02-01', 3140),
  (4, 1, 'CSS Grid vs Flexbox', 'css-grid-vs-flexbox', 'Choosing the right layout system matters...', 'published', '2024-02-15', 5677),
  (5, 5, 'JavaScript Performance Tips', 'js-performance-tips', 'Make your JavaScript faster with these tricks...', 'published', '2024-03-01', 6923),
  (6, 2, 'Understanding SQL Joins', 'understanding-sql-joins', 'Joins are fundamental to relational databases...', 'draft', NULL, 0),
  (7, 3, 'Building with Vite', 'building-with-vite', 'Vite makes frontend development blazing fast...', 'published', '2024-03-20', 2891),
  (8, 4, 'Beginner Guide to Git', 'beginner-git-guide', 'Version control is essential for developers...', 'published', '2024-04-01', 7450);

INSERT INTO post_tags (post_id, tag_id) VALUES
  (1, 2), (1, 7),
  (2, 3), (2, 1),
  (3, 4), (3, 6),
  (4, 5), (4, 6),
  (5, 1), (5, 6),
  (6, 4), (6, 7),
  (7, 1), (7, 6),
  (8, 7);

INSERT INTO comments (id, post_id, author_id, body, created_at, likes) VALUES
  (1, 1, 4, 'Great intro! Finally understand generics.', '2024-01-11', 12),
  (2, 1, 5, 'TypeScript saved my project many times.', '2024-01-12', 8),
  (3, 2, 1, 'The new use() hook is a game changer!', '2024-01-21', 24),
  (4, 2, 3, 'Excited to try React 19 in production.', '2024-01-22', 6),
  (5, 3, 2, 'EXPLAIN ANALYZE is your best friend.', '2024-02-03', 18),
  (6, 4, 5, 'I always reach for Grid now.', '2024-02-16', 9),
  (7, 5, 4, 'requestIdleCallback tip was new to me!', '2024-03-02', 15),
  (8, 7, 1, 'Vite HMR is insanely fast.', '2024-03-22', 11),
  (9, 8, 2, 'Best git guide for beginners I have read.', '2024-04-02', 22),
  (10, 8, 3, 'Wish I had this when I started.', '2024-04-03', 17);`,
    queries: [
      {
        label: 'Posts with tag counts and views',
        sql: `SELECT
  p.title,
  u.username AS author,
  p.views,
  COUNT(pt.tag_id) AS tag_count,
  GROUP_CONCAT(t.name, ', ') AS tags
FROM posts p
JOIN users u ON u.id = p.author_id
LEFT JOIN post_tags pt ON pt.post_id = p.id
LEFT JOIN tags t ON t.id = pt.tag_id
WHERE p.status = 'published'
GROUP BY p.id, p.title, u.username, p.views
ORDER BY p.views DESC;`,
      },
      {
        label: 'Most active commenters',
        sql: `SELECT
  u.username,
  u.role,
  COUNT(c.id) AS comment_count,
  SUM(c.likes) AS total_likes,
  ROUND(AVG(c.likes), 1) AS avg_likes
FROM users u
JOIN comments c ON c.author_id = u.id
GROUP BY u.id, u.username, u.role
ORDER BY comment_count DESC;`,
      },
      {
        label: 'Posts per tag',
        sql: `SELECT
  t.name AS tag,
  t.color,
  COUNT(pt.post_id) AS post_count,
  SUM(p.views) AS total_views
FROM tags t
LEFT JOIN post_tags pt ON pt.tag_id = t.id
LEFT JOIN posts p ON p.id = pt.post_id AND p.status = 'published'
GROUP BY t.id, t.name, t.color
ORDER BY post_count DESC;`,
      },
    ],
  },
  {
    id: 'hr',
    label: 'HR Database',
    description: 'Employees, departments, salaries',
    schema: `-- HR Schema
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  budget REAL NOT NULL,
  location TEXT NOT NULL,
  manager_id INTEGER
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  department_id INTEGER REFERENCES departments(id),
  title TEXT NOT NULL,
  hire_date TEXT NOT NULL,
  manager_id INTEGER REFERENCES employees(id)
);

CREATE TABLE salaries (
  id INTEGER PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id),
  amount REAL NOT NULL,
  effective_date TEXT NOT NULL,
  end_date TEXT
);

CREATE TABLE performance_reviews (
  id INTEGER PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id),
  reviewer_id INTEGER NOT NULL REFERENCES employees(id),
  year INTEGER NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  notes TEXT
);

INSERT INTO departments (id, name, budget, location, manager_id) VALUES
  (1, 'Engineering', 2500000, 'San Francisco', 1),
  (2, 'Product', 1200000, 'San Francisco', 4),
  (3, 'Design', 800000, 'New York', 7),
  (4, 'Marketing', 1000000, 'Austin', 9),
  (5, 'Sales', 1500000, 'Chicago', 11);

INSERT INTO employees (id, name, email, department_id, title, hire_date, manager_id) VALUES
  (1, 'Sarah Chen', 'sarah@corp.com', 1, 'VP Engineering', '2019-03-15', NULL),
  (2, 'James Park', 'james@corp.com', 1, 'Senior Engineer', '2020-06-01', 1),
  (3, 'Maria Garcia', 'maria@corp.com', 1, 'Engineer', '2021-09-20', 2),
  (4, 'Tom Wells', 'tom@corp.com', 2, 'VP Product', '2019-07-10', NULL),
  (5, 'Lisa Zhang', 'lisa@corp.com', 2, 'Product Manager', '2020-11-15', 4),
  (6, 'Kevin Brown', 'kevin@corp.com', 2, 'Product Analyst', '2022-01-10', 5),
  (7, 'Nina Patel', 'nina@corp.com', 3, 'Design Lead', '2020-04-05', NULL),
  (8, 'Alex Kim', 'alex@corp.com', 3, 'UX Designer', '2021-07-12', 7),
  (9, 'Rachel Moore', 'rachel@corp.com', 4, 'Marketing Director', '2018-09-01', NULL),
  (10, 'Chris Taylor', 'chris@corp.com', 4, 'Marketing Manager', '2021-03-22', 9),
  (11, 'Diana Scott', 'diana@corp.com', 5, 'Sales Director', '2019-01-14', NULL),
  (12, 'Ethan Lee', 'ethan@corp.com', 5, 'Account Executive', '2020-08-30', 11),
  (13, 'Fiona Adams', 'fiona@corp.com', 5, 'Account Executive', '2021-11-03', 11),
  (14, 'George Hill', 'george@corp.com', 1, 'Senior Engineer', '2020-02-18', 1),
  (15, 'Helen Cruz', 'helen@corp.com', 1, 'Engineer', '2023-01-09', 14);

INSERT INTO salaries (id, employee_id, amount, effective_date, end_date) VALUES
  (1, 1, 180000, '2023-01-01', NULL),
  (2, 2, 145000, '2023-01-01', NULL),
  (3, 3, 115000, '2023-01-01', NULL),
  (4, 4, 175000, '2023-01-01', NULL),
  (5, 5, 135000, '2023-01-01', NULL),
  (6, 6, 105000, '2023-01-01', NULL),
  (7, 7, 140000, '2023-01-01', NULL),
  (8, 8, 110000, '2023-01-01', NULL),
  (9, 9, 155000, '2023-01-01', NULL),
  (10, 10, 115000, '2023-01-01', NULL),
  (11, 11, 160000, '2023-01-01', NULL),
  (12, 12, 95000, '2023-01-01', NULL),
  (13, 13, 98000, '2023-01-01', NULL),
  (14, 14, 148000, '2023-01-01', NULL),
  (15, 15, 118000, '2023-01-01', NULL);

INSERT INTO performance_reviews (id, employee_id, reviewer_id, year, rating, notes) VALUES
  (1, 2, 1, 2023, 5, 'Exceptional contributions to platform reliability'),
  (2, 3, 2, 2023, 4, 'Solid engineer, growing fast'),
  (3, 5, 4, 2023, 5, 'Outstanding product instincts'),
  (4, 6, 5, 2023, 3, 'Meeting expectations, room for growth'),
  (5, 8, 7, 2023, 4, 'Great design sensibility'),
  (6, 10, 9, 2023, 4, 'Excellent campaign results'),
  (7, 12, 11, 2023, 5, 'Top sales performer'),
  (8, 13, 11, 2023, 4, 'Strong pipeline management'),
  (9, 14, 1, 2023, 4, 'Reliable senior engineer'),
  (10, 15, 14, 2023, 3, 'Early career, on track');`,
    queries: [
      {
        label: 'Salary by department',
        sql: `SELECT
  d.name AS department,
  d.location,
  COUNT(e.id) AS headcount,
  ROUND(AVG(s.amount), 0) AS avg_salary,
  MIN(s.amount) AS min_salary,
  MAX(s.amount) AS max_salary,
  SUM(s.amount) AS total_payroll
FROM departments d
JOIN employees e ON e.department_id = d.id
JOIN salaries s ON s.employee_id = e.id AND s.end_date IS NULL
GROUP BY d.id, d.name, d.location
ORDER BY total_payroll DESC;`,
      },
      {
        label: 'Top rated employees',
        sql: `SELECT
  e.name,
  e.title,
  d.name AS department,
  pr.rating,
  s.amount AS salary,
  pr.notes
FROM employees e
JOIN performance_reviews pr ON pr.employee_id = e.id AND pr.year = 2023
JOIN departments d ON d.id = e.department_id
JOIN salaries s ON s.employee_id = e.id AND s.end_date IS NULL
WHERE pr.rating >= 4
ORDER BY pr.rating DESC, s.amount DESC;`,
      },
      {
        label: 'Management hierarchy',
        sql: `SELECT
  e.name AS employee,
  e.title,
  m.name AS manager,
  d.name AS department
FROM employees e
JOIN departments d ON d.id = e.department_id
LEFT JOIN employees m ON m.id = e.manager_id
ORDER BY d.name, m.name NULLS FIRST, e.name;`,
      },
    ],
  },
]
