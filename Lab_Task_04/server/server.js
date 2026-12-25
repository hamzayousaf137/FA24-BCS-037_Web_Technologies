const express = require("express");
const config = require("config");
const path = require("path");
const cors = require("cors");

// Middlewares
const logger = require("./middlewares/logger");

// API Routes
const productRoutes = require("./routes/api/products");

const app = express();

// Configuration (config/default.json, can be changed with environment variables)
const PORT = config.has("port") ? config.get("port") : 5000;

// Built-in Middlewares
app.use(cors());

// Serve the frontend (../frontend) so the page and the API run on the same address
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Custom Middleware
app.use(logger);

// API Route Registration (the only route of this lab)
app.use("/api/products", productRoutes);

// 404 Handler for API addresses that do not exist
app.use("/api", (req, res) => {
  res.status(404).json({ msg: "API route not found" });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
