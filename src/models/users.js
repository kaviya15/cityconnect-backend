const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  followed_counties: {
    type: [
      {
        county_id: {
          type: Number,
          required: true,
        },
        county_name: {
          type: String,
          required: true,
        },
        followed_at: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    default: [],
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const user = mongoose.model("User", userSchema);
module.exports = user;
