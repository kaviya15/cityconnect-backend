const mongoose = require("mongoose");
const AdminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true, // store as hashed
    },
    role: {
      type: String,
      enum: ["superadmin", "council_member", "staff"],
      default: "staff",
    },
    county: {
      type: Number,
      required:true
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Admin", AdminSchema);
