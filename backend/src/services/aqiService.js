// backend/src/services/aqiService.js
const axios = require("axios");
const cityGeo = require("../constants/cityGeo");

async function getCityAqi(city) {
  const baseUrl = process.env.AQI_API_BASE_URL;
  const apiKey = process.env.AQI_API_KEY;

  if (!baseUrl || !apiKey) {
    throw new Error("AQI API config missing in .env");
  }

  const coords = cityGeo[city];
  if (!coords) {
    throw new Error(`Coordinates missing for city: ${city}`);
  }

  const { lat, lon } = coords;

  try {
    const { data } = await axios.get(baseUrl, {
      params: {
        lat,
        lon,
        appid: apiKey,
      },
    });

    const idx = data?.list?.[0]?.main?.aqi; // 1–5 scale

    if (typeof idx !== "number") {
      throw new Error("Invalid AQI index from OpenWeather");
    }

    const realAqi = idx * 50; // 1->50, 3->150, 5->250

    console.log(
      `OpenWeather AQI for ${city}: index=${idx}, scaled=${realAqi}`
    );

    return {
      city,
      aqi: realAqi,
      index: idx,
      raw: data,
    };
  } catch (err) {
    console.error("OpenWeather AQI error:", err.message);
    throw new Error("Failed to fetch AQI from OpenWeather");
  }
}

module.exports = { getCityAqi };
