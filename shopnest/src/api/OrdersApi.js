import { httpClient } from "./ApiClient";

export async function placeOrder(items) {
  const { data } = await httpClient.post("/orders", { items });
  return data?.order ?? data;
}

export async function fetchMyOrders() {
  const { data } = await httpClient.get("/orders/my");
  return Array.isArray(data?.orders) ? data.orders : [];
}
