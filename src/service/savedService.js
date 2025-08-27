const savedRepo = require("../repository/savedRepo");

const savedService = {
  getUserSaved: async (userId) => {
    let savedIssues = await savedRepo.getSavedByUser(userId);
    savedIssues = savedIssues.map((issue) => {
      return {
        _id: issue._id,
        issue: {
          _id: issue.issueId._id,
          mediaUrls: issue.issueId.mediaUrls,
          title: issue.issueId.title,
          shortDescription: issue.issueId.shortDescription,
        },
      };
    });
    return savedIssues;
  },

  saveIssue: async (userId, issueId) => {
    try {
      return await savedRepo.saveIssue(userId, issueId);
    } catch (err) {
      if (err.code === 11000) {
        throw new Error("Already saved");
      }
      throw err;
    }
  },

  unsaveIssue: async (userId, issueId) => {
    return await savedRepo.unsaveIssue(userId, issueId);
  },
};

module.exports = savedService;
