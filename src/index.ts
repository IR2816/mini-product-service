import { SQL } from "bun";
import { createFetchHandler, type Product } from "./app";

const db = new SQL({
  adapter: "mysql",
  hostname: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: true,
});

const fetch = createFetchHandler(
  async () => await db<Product[]>`
    SELECT id, name, price
    FROM products
    ORDER BY id
  `,
);

const server = Bun.serve({
  port: 3000,
  fetch,
});

console.log(`Server berjalan di port ${server.port}`);