import { httpClient } from "./ApiClient";

export async function registerUser(payload) {
  const { data } = await httpClient.post("/auth/register", payload);
  return data;
}

export async function loginUser(payload) {
  const { data } = await httpClient.post("/auth/login", payload);
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await httpClient.get("/auth/getme");
  return data?.data ?? data;
}
