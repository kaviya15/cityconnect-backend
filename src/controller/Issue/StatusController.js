// controllers/statusController.js
const StatusService = require("../../service/Issues/StatusService");

const StatusController = {
  async createStatus(req, res) {
    try {
      // const adminId = req.admin?.id || req.body.adminId; // fallback if no auth middleware

      const newStatus = await StatusService.addStatus(req.body);
      res.status(201).json(newStatus);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getStatuses(req, res) {
    try {
      const { issueId } = req.params;
      const statuses = await StatusService.getIssueStatuses(issueId);
      res.json(statuses);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getStatus(req, res) {
    try {
      const { id } = req.params;
      const status = await StatusService.getStatus(id);
      if (!status) return res.status(404).json({ error: "Status not found" });
      res.json(status);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteStatus(req, res) {
    try {
      const { id } = req.params;
      const deleted = await StatusService.removeStatus(id);
      if (!deleted) return res.status(404).json({ error: "Status not found" });
      res.json({ message: "Status deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = StatusController;
