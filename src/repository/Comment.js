const Comment = require("../models/Comment");

class CommentRepo {
  async createComment(body) {
    try {
      const newComment = new Comment(body);
      const savedComment = await newComment.save();
      if (parentId) {
        await Comment.findByIdAndUpdate(parentId, {
          $push: { replies: savedComment._id },
        });
      }
      return savedComment;
    } catch (error) {
      throw new Error(error);
    }
  }

  async getCommentsByMessage(messageId) {
    try {
      const comments = await Comment.find({ messageId })
        .sort({ createdAt: -1 })
        .populate("userId", "name") // Optional: populate user info
        .populate("replies");

      return comments;
    } catch (err) {
      throw new Error(err);
    }
  }

  async updateComment(commentId, text) {
    const updated = await Comment.findByIdAndUpdate(
      commentId,
      { text, updatedAt: Date.now() },
      { new: true }
    );

    if (!updated) {
      throw Error("Comment not found");
    }
    return updated;
  }

  async deleteComment(commentId) {
    const comment = await Comment.findByIdAndDelete(commentId);
    if (!comment) {
      throw Error("Comment not found");
    }

    // Remove reference from parent replies array if it's a reply
    if (comment.parentId) {
      await Comment.findByIdAndUpdate(comment.parentId, {
        $pull: { replies: comment._id },
      });
    }

    return "Comment deleted";
  }
}

module.exports = CommentRepo;
