const { runCitizenAlertAgent, runHospitalAdviceAgent } = require("../services/alertService");

exports.runCitizenAgent = async (req, res) => {
  try {
    const { city } = req.body;
    if (!city) return res.status(400).json({ error: "City is required" });

    const result = await runCitizenAlertAgent(city);
    res.json(result);
  } catch (err) {
    console.error("Citizen agent error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.runHospitalAgent = async (req, res) => {
  try {
    const { city, context } = req.body; // context = festival / event
    if (!city) return res.status(400).json({ error: "City is required" });

    const result = await runHospitalAdviceAgent(city, context);
    res.json(result);
  } catch (err) {
    console.error("Hospital agent error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
