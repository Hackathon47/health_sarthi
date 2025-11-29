const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  contactEmail: { type: String },
  contactPhone: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Hospital", HospitalSchema);
