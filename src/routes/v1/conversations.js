const express = require("express");
const router = express.Router();
const conversationController = require("../../controller/conversationController");

// Start conversation for an issue
router.post("/start", conversationController.startConversation);

// Send message in conversation
router.post("/:id/messages", conversationController.sendMessage);

router.get("/check_convo/:issue_id", conversationController.CheckConversation);

// Get a conversation with messages
router.get("/:id", conversationController.getConversation);

// List all conversations
router.get("/", conversationController.listConversations);

module.exports = router;
