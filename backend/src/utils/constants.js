const MAJOR_CITIES = [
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

// backend/src/utils/constants.js
const DEFAULT_AQI_THRESHOLD = Number(process.env.AQI_THRESHOLD || 150);

module.exports = {
  DEFAULT_AQI_THRESHOLD,
};
