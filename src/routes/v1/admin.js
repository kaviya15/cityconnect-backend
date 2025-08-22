// routes/adminRoutes.js

const express = require("express");
const AdminController = require("../../controller/AdminController.js");

const router = express.Router();

router.post("/", AdminController.create); // Create admin
router.get("/", AdminController.list); // Get all admins
router.get("/:county", AdminController.listByCounty); // Get admins by county
router.put("/:id", AdminController.update); // Update admin
router.delete("/:id", AdminController.remove); // Delete admin

module.exports = router;
