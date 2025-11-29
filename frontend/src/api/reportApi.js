// frontend/src/api/reportApi.js
import { api } from "./client";

export async function fetchReports() {
  const { data } = await api.get("/api/reports");
  return data;
}
