const savedService = require("../service/savedService");

const savedController = {
  getSaved: async (req, res) => {
    try {
      const { userId } = req.params;
      const saved = await savedService.getUserSaved(userId);
      res.json({ saved });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  save: async (req, res) => {
    try {
      const { userId, issueId } = req.body;
      const saved = await savedService.saveIssue(userId, issueId);
      res.json({ message: "Issue saved", saved });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  unsave: async (req, res) => {
    try {
      const { userId, issueId } = req.body;
      await savedService.unsaveIssue(userId, issueId);
      res.json({ message: "Issue unsaved" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = savedController;
