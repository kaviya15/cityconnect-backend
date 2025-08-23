// controllers/adminController.js
const AdminService = require("../service/AdminService");

const AdminController = {
  create: async (req, res) => {
    try {
      const admin = await AdminService.createAdmin(req.body);
      res.status(201).json(admin);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  list: async (req, res) => {
    try {
      const admins = await AdminService.getAllAdmins();
      res.json(admins);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  listByCounty: async (req, res) => {
    try {
      const admins = await AdminService.getAdminsByCounty(req.params.county);
      res.json(admins);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const admin = await AdminService.updateAdmin(req.params.id, req.body);
      res.json(admin);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  remove: async (req, res) => {
    try {
      await AdminService.deleteAdmin(req.params.id);
      res.json({ message: "Admin deleted successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};

module.exports = AdminController;
