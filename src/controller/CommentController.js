const CommentService = require("../repository/Comment");

class CommentController {
  async createComment(req, res) {
    try {
      const comment = await CommentService.createComment(req.body);
      res.status(201).json(comment);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getCommentsByMessage(req, res) {
    try {
      const comments = await CommentService.getCommentsByMessage(
        req.params.messageId
      );
      res.status(200).json(comments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateComment(req, res) {
    try {
      const updated = await CommentService.updateComment(
        req.params.commentId,
        req.body.text
      );
      res.status(200).json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteComment(req, res) {
    try {
      const result = await CommentService.deleteComment(req.params.commentId);
      res.status(200).json({ message: result });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new CommentController();
