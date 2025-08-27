const mongoose = require("mongoose");

const SavedSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate saves
SavedSchema.index({ userId: 1, issueId: 1 }, { unique: true });

module.exports = mongoose.model("Saved", SavedSchema);
