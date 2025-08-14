const Comment = require("../models/Comment");

class CommentRepo {
  async createComment(commentData) {
    const savedComment = await new Comment(commentData).save();

    if (commentData.parentId) {
      await Comment.findByIdAndUpdate(commentData.parentId, {
        $push: { replies: savedComment._id },
      });
    }

    return savedComment.populate("userId", "name");
  }

  async getCommentsByMessage(messageId, skip, limit) {
    return Comment.find({ messageId })
      .sort({ createdAt: -1 })
      .populate("userId", "name")
      .populate("replies");
  }

  async updateComment(commentId, text) {
    const updated = await Comment.findByIdAndUpdate(
      commentId,
      { text, updatedAt: Date.now() },
      { new: true }
    );
    if (!updated) throw new Error("Comment not found");
    return updated;
  }

  async deleteComment(commentId) {
    const comment = await Comment.findByIdAndDelete(commentId);
    if (!comment) throw new Error("Comment not found");

    if (comment.parentId) {
      await Comment.findByIdAndUpdate(comment.parentId, {
        $pull: { replies: comment._id },
      });
    }

    return "Comment deleted";
  }
}

module.exports = new CommentRepo();
