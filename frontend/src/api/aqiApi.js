// frontend/src/api/aqiApi.js
import { api } from "./client";

export const CITIES = [
  "Delhi",
  "Mumbai",
  "Kolkata",
  "Chennai",
  "Bengaluru",
  "Hyderabad",
  "Ahmedabad",
  "Pune",
  "Jaipur",
  "Lucknow",
];

export async function runCitizenAgent(city) {
  const { data } = await api.post("/api/alerts/citizen", { city });
  return data;
}

export async function runHospitalAgent(city, context) {
  const { data } = await api.post("/api/alerts/hospital", { city, context });
  return data;
}

export async function getCityAqi(city) {
  const { data } = await api.get(`/api/aqi/${encodeURIComponent(city)}`);
  return data;
}
