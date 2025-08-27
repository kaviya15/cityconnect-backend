const Saved = require("../models/Saved");

const savedRepo = {
  getSavedByUser: async (userId) => {
    return await Saved.find({ userId }).populate("issueId").lean();
  },

  saveIssue: async (userId, issueId) => {
    return await Saved.create({ userId, issueId });
  },

  unsaveIssue: async (userId, issueId) => {
    return await Saved.findOneAndDelete({ userId, issueId });
  },
};

module.exports = savedRepo;
