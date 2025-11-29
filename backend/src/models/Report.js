const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  city: { type: String, required: true },
  aqiValue: { type: Number, required: true },
  alertType: { type: String, enum: ["citizen", "hospital"], required: true },
  message: { type: String, required: true },
  suggestedActions: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Report", ReportSchema);
