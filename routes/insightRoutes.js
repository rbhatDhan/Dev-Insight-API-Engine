const express = require("express");
const router = express.Router();

// ✅ Combine imports
const { getInsights, getHistory } = require("../controllers/insightController");

// ✅ IMPORTANT: import middleware
const { protect } = require("../middleware/authMiddleware");

// Routes
router.get("/insights", protect, getInsights);
router.get("/history", protect, getHistory);

module.exports = router;