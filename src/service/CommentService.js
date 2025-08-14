const CommentRepo = require("../repositories/CommentRepo");

class CommentService {
  async createComment(data) {
    return await CommentRepo.createComment(data);
  }

  async getCommentsByMessage(messageId) {
    return await CommentRepo.getCommentsByMessage(messageId);
  }

  async updateComment(commentId, text) {
    return await CommentRepo.updateComment(commentId, text);
  }

  async deleteComment(commentId) {
    return await CommentRepo.deleteComment(commentId);
  }
}

module.exports = new CommentService();
