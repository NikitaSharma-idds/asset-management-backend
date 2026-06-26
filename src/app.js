require("dotenv").config();
const express = require("express");
const cors = require("cors");

const routes = require("./routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Railway Water Monitoring API Running 🚀",
  });
});

// API Routes
app.use("/api", routes);

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

module.exports = app;