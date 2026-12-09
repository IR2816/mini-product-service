USE toko;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price INT NOT NULL
);

INSERT INTO products (id, name, price) VALUES
  (1, 'keyboard', 15000),
  (2, 'mouse', 75000),
  (3, 'monitor', 250000),
  (4, 'headset', 100000),
  (5, 'webcam', 50000);