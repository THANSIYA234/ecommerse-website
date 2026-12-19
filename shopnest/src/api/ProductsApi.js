import { httpClient } from "./ApiClient";

/** The API stores Mongo ids — keep the storefront's `id` field pointing at them. */
function normalizeProduct(product) {
  if (!product) return null;

  return {
    ...product,
    id: product._id ?? product.id,
    stock: product.stock ?? 0,
    compareAtPrice: product.compareAtPrice ?? null,
    position: product.position ?? 0,
  };
}

export async function fetchProducts(options = {}) {
  const { data } = await httpClient.get("/products", options);

  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.products)
      ? data.products
      : Array.isArray(data?.data)
        ? data.data
        : [];

  return list.map(normalizeProduct);
}

export async function fetchProductById(id, options = {}) {
  const { data } = await httpClient.get(
    `/products/${encodeURIComponent(id)}`,
    options,
  );

  return normalizeProduct(data?.product ?? data?.data ?? data);
}

export async function submitContactMessage(payload) {
  const { data } = await httpClient.post("/contact", payload);
  return data;
}
