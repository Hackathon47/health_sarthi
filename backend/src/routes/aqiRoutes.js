const express = require("express");
const router = express.Router();
const { getAqiForCity } = require("../controllers/aqiController");

router.get("/:city", getAqiForCity);

module.exports = router;
