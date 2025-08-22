// models/Status.js
const mongoose = require("mongoose");

const StatusSchema = new mongoose.Schema(
  {
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue", // or "Message" if that's your main model
      required: true,
    },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin", // if you have separate Admin model, else "User"
      required: true,
    },
    stage: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      required: true,
      default: "Open",
    },
    infoText: {
      type: String,
      required: false,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Status", StatusSchema);
