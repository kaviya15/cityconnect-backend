const express = require("express");
const router = express.Router();
const savedController = require("../../controller/savedController");

// GET all saved issues for a user
router.get("/:userId", savedController.getSaved);

// Save an issue
router.post("/save", savedController.save);

// Unsave an issue
router.post("/unsave", savedController.unsave);

module.exports = router;
