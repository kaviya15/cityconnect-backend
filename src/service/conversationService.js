const conversationRepo = require("../repository/conversationRepository");

const startConversation = async (issueId, starter) => {
  console.log("conversation init");
  let conv = await conversationRepo.findByIssueId(issueId);
  if (conv) return conv;

  return conversationRepo.createConversation(issueId, [starter]);
};

const checkConversationExists = async (issueId) => {
  const conv = await conversationRepo.findByIssueId(issueId);
  if (conv) {
    return await getConversation(conv._id);
  }
  return null;
};

const sendMessage = async (
  conversationId,
  senderId,
  senderType,
  messageText
) => {
  const message = { senderId, senderType, message: messageText };
  console.log("convo message", message);
  return conversationRepo.addMessage(conversationId, message);
};

const getConversation = async (conversationId) => {
  return conversationRepo.getConversation(conversationId);
};

const listConversations = async () => {
  return conversationRepo.getAllConversations();
};

module.exports = {
  startConversation,
  sendMessage,
  getConversation,
  listConversations,
  checkConversationExists,
};
