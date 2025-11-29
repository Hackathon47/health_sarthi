const { getCityAqi } = require("../services/aqiService");

exports.getAqiForCity = async (req, res) => {
  try {
    const { city } = req.params;
    const result = await getCityAqi(city);
    res.json(result);
  } catch (err) {
    console.error("AQI error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
