const Conversation = require("../models/conversationModel");
const User = require("../models/users")
const Admin = require("../models/adminModel")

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
  const conv = await Conversation.findById(conversationId).populate("issueId");
  // console.log("conversation----" , conv)
  if (!conv) return null;

  // Attach usernames to each message
  const messagesWithNames = await Promise.all(
    conv.messages.map(async (msg) => {
      let senderName = "Unknown";

      if (msg.senderType === "user") {
        // console.log("User.findById(msg.senderId)", User.findById(msg.senderId));
        const user = await User.findById(msg.senderId).select("name");
        senderName = user?.name || "User";
      } else if (msg.senderType === "admin") {
        const admin = await Admin.findById(msg.senderId).select("name");
        senderName = admin?.name || "Admin";
      }

      return {
        ...msg.toObject(),
        senderName,
      };
    })
  );

  return {
    ...conv.toObject(),
    messages: messagesWithNames,
  };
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
