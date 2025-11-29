const Report = require("../models/Report");

exports.getAllReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).limit(100);
    res.json(reports);
  } catch (err) {
    console.error("Report fetch error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
