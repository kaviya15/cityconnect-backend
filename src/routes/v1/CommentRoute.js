const express = require("express");
const router = express.Router();
const CommentController = require("../../controller/CommentController");

// POST /api/comments
router.post("/", CommentController.createComment);

// GET /api/comments/:messageId
router.get("/:messageId", CommentController.getCommentsByMessage);

// PUT /api/comments/:commentId
router.put("/:commentId", CommentController.updateComment);

// DELETE /api/comments/:commentId
router.delete("/:commentId", CommentController.deleteComment);

module.exports = router;
