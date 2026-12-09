import { afterEach, describe, expect, mock, spyOn, test } from "bun:test";
import { createFetchHandler } from "../src/app";

afterEach(() => {
  mock.restore();
});

describe("HTTP routes", () => {
  test("GET / returns the service information", async () => {
    const handler = createFetchHandler(async () => []);
    const response = await handler(new Request("http://localhost/"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      service: "mini-product-service",
      version: "2.0.0",
    });
  });

  test("GET /products returns products from the loader", async () => {
    const products = [{ id: 1, name: "keyboard", price: 15000 }];
    const getProducts = mock(async () => products);
    const handler = createFetchHandler(getProducts);
    const response = await handler(new Request("http://localhost/products"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(products);
    expect(getProducts).toHaveBeenCalledTimes(1);
  });

  test("GET /products returns 500 when loading products fails", async () => {
    spyOn(console, "error").mockImplementation(() => {});
    const handler = createFetchHandler(async () => {
      throw new Error("Database unavailable");
    });
    const response = await handler(new Request("http://localhost/products"));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Tidak dapat terhubung ke database",
    });
  });

  test("unknown routes return 404", async () => {
    const handler = createFetchHandler(async () => []);
    const response = await handler(new Request("http://localhost/missing"));

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "Not found" });
  });
});
