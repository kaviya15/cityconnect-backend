const Conversation = require("../models/conversationModel");

const findByIssueId = async (issueId) => {
  return Conversation.findOne({ issueId });
};

const createConversation = async (issueId, participants) => {
  const conv = new Conversation({ issueId, participants, messages: [] });
  return conv.save();
};

const addMessage = async (conversationId, message) => {
  return Conversation.findByIdAndUpdate(
    conversationId,
    { $push: { messages: message } },
    { new: true }
  );
};

const getConversation = async (conversationId) => {
  return Conversation.findById(conversationId).populate("issueId");
};

const getAllConversations = async () => {
  return Conversation.find().populate("issueId");
};

module.exports = {
  findByIssueId,
  createConversation,
  addMessage,
  getConversation,
  getAllConversations,
};
