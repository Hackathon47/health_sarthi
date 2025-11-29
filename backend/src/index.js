const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// DB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

// --- Routes ---
// Make sure these 4 files actually exist in your "routes" folder!
const aqiRoutes = require("./routes/aqiRoutes");
const alertRoutes = require("./routes/alertRoutes");
const reportRoutes = require("./routes/reportRoutes");
const userRoutes = require("./routes/userRoutes"); // <--- ADDED THIS IMPORT

app.use("/api/aqi", aqiRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/users", userRoutes); // <--- Fixed variable name to "userRoutes"

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});