const mongoose = require("mongoose");
const { Schema } = mongoose;

const adminSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      default: "admin"
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    lastLogin: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admin", adminSchema);
