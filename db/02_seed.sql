INSERT INTO users (name, email, country) VALUES
('Ana García', 'ana@test.com', 'Mexico'),
('Carlos Lopez', 'carlos@test.com', 'Spain'),
('Sarah Smith', 'sarah@test.com', 'USA'),
('Jorge Perez', 'jorge@test.com', 'Mexico'),
('Emily Chen', 'emily@test.com', 'Canada');

INSERT INTO products (name, category, price, stock) VALUES
('Laptop Gamer', 'Electronics', 1200.00, 10),
('Mouse Inalámbrico', 'Electronics', 25.50, 50),
('Monitor 4K', 'Electronics', 300.00, 20),
('Silla Ergonómica', 'Furniture', 150.00, 15),
('Escritorio de Pie', 'Furniture', 250.00, 5);

INSERT INTO orders (user_id, status, created_at) VALUES
(1, 'completed', NOW() - INTERVAL '2 months'),
(1, 'completed', NOW() - INTERVAL '1 month'),
(2, 'completed', NOW() - INTERVAL '1 month'),
(3, 'cancelled', NOW() - INTERVAL '5 days'),
(4, 'completed', NOW() - INTERVAL '2 days'),
(1, 'completed', NOW() - INTERVAL '1 day'),
(2, 'refunded', NOW());

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 1200.00),
(1, 2, 2, 25.50),
(2, 4, 1, 150.00),
(3, 3, 2, 300.00),
(5, 2, 1, 25.50),
(6, 5, 1, 250.00);