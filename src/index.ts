import { SQL } from "bun";

const db = new SQL({
  adapter: "mysql",
  hostname: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: true,
});

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return Response.json({ service: "mini-product-service", version: "2.0.0" });
    }

    if (url.pathname === "/products") {
      try {
        const products = await db`
          SELECT id, name, price
          FROM products
          ORDER BY id
        `;
        return Response.json(products);
      } catch (error) {
        console.error("Gagal mengambil data produk:", error);
        return Response.json(
          { error: "Tidak dapat terhubung ke database" },
          { status: 500 },
        );
      }
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  },
});

console.log(`Server berjalan di port ${server.port}`);