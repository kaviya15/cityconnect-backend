const conversationService = require("../service/conversationService");

const startConversation = async (req, res) => {
  try {
    const { issueId, starterId, starterType } = req.body;
    const conv = await conversationService.startConversation(issueId, {
      id: starterId,
      type: starterType,
    });
    res.status(201).json(conv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const CheckConversation = async (req, res) => {
  try {
    const  issueId= req.params.issue_id;
    console.log("issueid" ,issueId)
    const conv = await conversationService.checkConversationExists(issueId);
    res.status(200).json(conv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const sendMessage = async (req, res) => {
  try {
    const { id } = req.params; // conversationId
    const { senderId, senderType, message } = req.body;
    const conv = await conversationService.sendMessage(
      id,
      senderId,
      senderType,
      message
    );
    res.json(conv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getConversation = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("id" , id)
    const conv = await conversationService.getConversation(id);
    if (!conv) return res.status(404).json({ error: "Conversation not found" });
    res.json(conv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const listConversations = async (req, res) => {
  try {
    const convs = await conversationService.listConversations();
    res.json(convs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  startConversation,
  sendMessage,
  getConversation,
  listConversations,
  CheckConversation,
};
