const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, required: true }, // user/admin id
  senderType: { type: String, enum: ["user", "admin"], required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const conversationSchema = new mongoose.Schema(
  {
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true,
    },
    participants: [
      {
        id: { type: mongoose.Schema.Types.ObjectId, required: true },
        type: { type: String, enum: ["user", "admin"], required: true },
      },
    ],
    messages: [messageSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversation", conversationSchema);
