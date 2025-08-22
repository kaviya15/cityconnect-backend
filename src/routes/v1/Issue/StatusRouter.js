// routes/statusRoutes.js
const express = require("express");
const StatusController = require("../../../controller/Issue/StatusController");
// const { adminAuth } = require("../middleware/auth"); // optional

const router = express.Router();

// Create a new status update
router.post("/", /* adminAuth, */ StatusController.createStatus);

// Get all statuses for an issue
router.get("/issue/:issueId", StatusController.getStatuses);

// Get a single status by ID
router.get("/:id", StatusController.getStatus);

// Delete a status
router.delete("/:id", /* adminAuth, */ StatusController.deleteStatus);

module.exports = router;
