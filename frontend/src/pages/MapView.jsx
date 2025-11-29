// frontend/src/pages/MapView.jsx
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import axios from "axios";

const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

// Fixed coordinates for major Indian cities
const INDIAN_CITIES = [
  { name: "Delhi", lat: 28.6139, lon: 77.209 },
  { name: "Mumbai", lat: 19.076, lon: 72.8777 },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946 },
  { name: "Hyderabad", lat: 17.385, lon: 78.4867 },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
  { name: "Pune", lat: 18.5204, lon: 73.8567 },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873 },
  { name: "Lucknow", lat: 26.8467, lon: 80.9462 },
];

export default function MapView() {
  const [cityAqi, setCityAqi] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAqiForCities = async () => {
      setLoading(true);
      try {
        const results = {};
        // Fetch AQI for all cities in parallel
        await Promise.all(
          INDIAN_CITIES.map(async (city) => {
            try {
              const res = await axios.get(`${API_BASE}/api/aqi/${city.name}`);
              // Expecting res.data.aqi from backend
              results[city.name] = res.data.aqi ?? null;
            } catch (err) {
              console.error(`AQI fetch failed for ${city.name}:`, err.message);
              results[city.name] = null;
            }
          })
        );
        setCityAqi(results);
      } finally {
        setLoading(false);
      }
    };

    fetchAqiForCities();
  }, []);

  const getColorForAqi = (aqi) => {
    if (aqi == null) return "#94a3b8"; // slate-400
    if (aqi >= 200) return "#ef4444"; // red-500
    if (aqi >= 150) return "#f97316"; // orange-500
    if (aqi >= 100) return "#eab308"; // yellow-500
    if (aqi >= 50) return "#22c55e"; // green-500
    return "#22c55e";
  };

  const getRadiusForAqi = (aqi) => {
    if (aqi == null) return 8;
    if (aqi >= 250) return 22;
    if (aqi >= 200) return 18;
    if (aqi >= 150) return 14;
    if (aqi >= 100) return 10;
    return 8;
  };

  return (
    <div className="rounded-3xl border border-slate-200/70 dark:border-slate-700/80 bg-white/90 dark:bg-slate-950/80 backdrop-blur shadow-xl shadow-slate-900/20 p-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">
            India AQI Radar
          </div>
          <h1 className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-50">
            Live AQI Heatwave Map
          </h1>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-md">
            Circles show real-time AQI for major Indian cities. Colour and size
            indicate severity — red & bigger means hazardous air quality.
          </p>
          {loading && (
            <p className="mt-1 text-[11px] text-emerald-500">
              Fetching live AQI for cities...
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900">
        <MapContainer
          center={[22.5, 79]} // centre of India
          zoom={5}
          minZoom={4}
          maxZoom={7}
          style={{ height: "480px", width: "100%" }}
        >
          {/* Base map */}
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* AQI bubbles for each city */}
          {INDIAN_CITIES.map((city) => {
            const aqi = cityAqi[city.name];
            const color = getColorForAqi(aqi);
            const radius = getRadiusForAqi(aqi);

            return (
              <CircleMarker
                key={city.name}
                center={[city.lat, city.lon]}
                radius={radius}
                pathOptions={{
                  color,
                  fillColor: color,
                  fillOpacity: 0.7,
                }}
              >
                <Tooltip direction="top" offset={[0, -4]} permanent={false}>
                  <div className="text-[11px]">
                    <div className="font-semibold">{city.name}</div>
                    <div>AQI: {aqi != null ? aqi : "N/A"}</div>
                  </div>
                </Tooltip>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
