const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./src/routes/authRoutes");
const internshipRoutes = require("./src/routes/internshipRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/internships", internshipRoutes);

// Root route (for testing)
app.get("/", (req, res) => {
  res.send("Internship Tracker API Running 🚀");
});

// PORT configuration (important for deployment)
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});