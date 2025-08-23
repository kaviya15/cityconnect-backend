const conversationRepo = require("../repository/conversationRepository");

const startConversation = async (issueId, starter) => {
  console.log("conversation init");
  let conv = await conversationRepo.findByIssueId(issueId);
  if (conv) return conv;

  return conversationRepo.createConversation(issueId, [starter]);
};

const sendMessage = async (
  conversationId,
  senderId,
  senderType,
  messageText
) => {
  const message = { senderId, senderType, message: messageText };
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
};
