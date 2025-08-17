// models/Status.js
import mongoose from "mongoose";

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
      enum: ["open", "inprogress", "closed"],
      required: true,
      default: "open",
    },
    infoText: {
      type: String,
      required: false,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Status", StatusSchema);
