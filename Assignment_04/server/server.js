const express = require("express");
const mongoose = require("mongoose");
const config = require("config");
const path = require("path");
const cors = require("cors");

// Middlewares
const logger = require("./middlewares/logger");

// API Routes
const productRoutes = require("./routes/api/products");
const authRoutes = require("./routes/api/auth");
const orderRoutes = require("./routes/api/orders");

const app = express();

// Configuration (config/default.json, can be changed with environment variables)
const PORT = config.has("port") ? config.get("port") : 5000;
const MONGO_URI = config.get("mongoURI");

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Built-in Middlewares
app.use(cors());
app.use(express.json()); // reads JSON bodies into req.body

// Serve the frontend (../frontend) so the site and the API run on the same address
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Custom Middleware
app.use(logger);

// API Route Registration
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// 404 Handler for API addresses that do not exist
app.use("/api", (req, res) => {
  res.status(404).json({ msg: "API route not found" });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
