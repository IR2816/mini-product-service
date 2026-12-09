export interface Product {
  id: number;
  name: string;
  price: number;
}

export function createFetchHandler(getProducts: () => Promise<Product[]>) {
  return async (req: Request): Promise<Response> => {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return Response.json({ service: "mini-product-service", version: "2.0.0" });
    }

    if (url.pathname === "/products") {
      try {
        return Response.json(await getProducts());
      } catch (error) {
        console.error("Gagal mengambil data produk:", error);
        return Response.json(
          { error: "Tidak dapat terhubung ke database" },
          { status: 500 },
        );
      }
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  };
}
