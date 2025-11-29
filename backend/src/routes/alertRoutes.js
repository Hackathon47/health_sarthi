const express = require("express");
const router = express.Router();
const { runCitizenAgent, runHospitalAgent } = require("../controllers/alertController");

// POST /api/alerts/citizen   { city }
router.post("/citizen", runCitizenAgent);

// POST /api/alerts/hospital  { city, context? }
router.post("/hospital", runHospitalAgent);

module.exports = router;
