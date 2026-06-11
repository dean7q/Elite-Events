const express = require("express");
const app = express();
const path = require("path");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const cors = require("cors");

// -------------------- MIDDLEWARES --------------------
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],
  credentials: true
}));
app.use(cookieParser());

// -------------------- ROUTES (Step 1: Import) --------------------
const userRoutes = require("./src/routes/userRoutes");
const eventCategoryRoutes = require("./src/routes/eventCategoryRoutes");
const eventTypeRoutes = require("./src/routes/eventTypeRoutes");
const bookingRoutes = require("./src/routes/bookingRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const inquiryRoutes = require("./src/routes/inquiryRoutes"); // ✅ ADD THIS LINE

// -------------------- ENV & DB --------------------
require("./src/config/db");

const port = process.env.PORT || 5000;

// -------------------- MIDDLEWARES --------------------
app.use(express.json());

// -------------------- ROUTES (Step 2: Use) --------------------

app.use("/api", userRoutes);
app.use("/api", eventCategoryRoutes);
app.use("/api", eventTypeRoutes);
app.use("/api", bookingRoutes);
app.use("/api", adminRoutes);
app.use("/api/inquiries", inquiryRoutes); // ✅ ADD THIS LINE (Matches your Form.js URL)

// -------------------- SERVER --------------------
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});