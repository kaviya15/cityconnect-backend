const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    location_id: {
      type: Number, // Reference to PostGIS location's ID
      required: true,
    },
    fullDescription: {
      type: String,
      required: true,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    mediaUrls: {
      type: [String], // array of S3 URLs
      default: [],
    },
    location_name: {
      type: String,
      required: true,
    },
    lat: {
      type: Number,
      required: true,
    },
    lng: {
      type: Number,
      required: true,
    },

    // 🚨 Emergency Alert fields
    emergency: {
      type: Boolean,
      default: false, // users cannot set, only admin flips this
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    alertNote: {
      type: String,
      trim: true,
      default: "",
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Issue", IssueSchema);
