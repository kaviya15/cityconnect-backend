// services/statusService.js
const StatusRepo = require("../../repository/Issues/StatusRepo");

const StatusService = {
  async addStatus(body) {
    const { issueId, stage, infoText, adminId } = body;
    // const adminId = req.admin?.id || req.body.adminId;
    return await StatusRepo.createStatus({ issueId, adminId, stage, infoText });
  },

  async getIssueStatuses(issueId) {
    return await StatusRepo.getStatusesByIssue(issueId);
  },

  async getStatus(id) {
    return await StatusRepo.getStatusById(id);
  },

  async removeStatus(id) {
    return await StatusRepo.deleteStatus(id);
  },
};

module.exports = StatusService;
