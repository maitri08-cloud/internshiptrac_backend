const express = require("express");
const router = express.Router();

const {
  createInternship,
  getInternships,
  updateInternship,
  deleteInternship,
  getInternshipStats,
} = require("../controllers/internshipController");

const { protect } = require("../middleware/authMiddleware");

// ===============================
// CREATE & GET ALL
// ===============================
router.post("/", protect, createInternship);
router.get("/", protect, getInternships);

// ===============================
// STATS ROUTE (IMPORTANT: ABOVE :id)
// ===============================
router.get("/stats", protect, getInternshipStats);

// ===============================
// UPDATE & DELETE by ID
// ===============================
router.put("/:id", protect, updateInternship);
router.delete("/:id", protect, deleteInternship);

module.exports = router;
