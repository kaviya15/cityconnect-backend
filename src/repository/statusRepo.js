// repositories/statusRepo.js
import Status from "../models/Status.js";

export const StatusRepo = {
  async createStatus(data) {
    const status = new Status(data);
    return await status.save();
  },

  async getStatusesByIssue(issueId) {
    return await Status.find({ issueId }).populate(
      "adminId",
      "name email role"
    );
  },

  async getStatusById(id) {
    return await Status.findById(id).populate("adminId", "name email role");
  },

  async deleteStatus(id) {
    return await Status.findByIdAndDelete(id);
  },
};
