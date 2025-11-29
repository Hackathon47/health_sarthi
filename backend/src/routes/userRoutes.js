const express = require("express");
const router = express.Router();

const Citizen = require("../models/Citizen");
const Hospital = require("../models/Hospital");

/**
 * POST /api/users/citizen
 * body: { name, email, phone, city }
 */
router.post("/citizen", async (req, res) => {
  try {
    const { name, email, phone, city } = req.body;

    if (!name || !email || !phone || !city) {
      return res.status(400).json({ error: "name, email, phone, city are required" });
    }

    const citizen = await Citizen.create({ name, email, phone, city });
    res.status(201).json(citizen);
  } catch (err) {
    console.error("Create citizen error:", err.message);
    res.status(500).json({ error: "Failed to create citizen" });
  }
});

/**
 * POST /api/users/hospital
 * body: { name, city, contactEmail?, contactPhone? }
 */
router.post("/hospital", async (req, res) => {
  try {
    const { name, city, contactEmail, contactPhone } = req.body;

    if (!name || !city) {
      return res.status(400).json({ error: "name and city are required" });
    }

    const hospital = await Hospital.create({
      name,
      city,
      contactEmail,
      contactPhone,
    });

    res.status(201).json(hospital);
  } catch (err) {
    console.error("Create hospital error:", err.message);
    res.status(500).json({ error: "Failed to create hospital" });
  }
});

/**
 * GET /api/users/citizens?city=Delhi
 */
router.get("/citizens", async (req, res) => {
  try {
    const { city } = req.query;
    const filter = city ? { city } : {};
    const citizens = await Citizen.find(filter).sort({ createdAt: -1 });
    res.json(citizens);
  } catch (err) {
    console.error("List citizens error:", err.message);
    res.status(500).json({ error: "Failed to fetch citizens" });
  }
});

/**
 * GET /api/users/hospitals?city=Delhi
 */
router.get("/hospitals", async (req, res) => {
  try {
    const { city } = req.query;
    const filter = city ? { city } : {};
    const hospitals = await Hospital.find(filter).sort({ createdAt: -1 });
    res.json(hospitals);
  } catch (err) {
    console.error("List hospitals error:", err.message);
    res.status(500).json({ error: "Failed to fetch hospitals" });
  }
});

module.exports = router;
