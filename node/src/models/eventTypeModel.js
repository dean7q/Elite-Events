const mongoose = require("mongoose");
const { Schema } = mongoose;

const eventTypeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "EventCategory",
      required: true
    },

    description: {
      type: String
    },

    // ✅ ADDED: basePrice as a number field for real-time budget checking
    basePrice: {
      type: Number,
      default: 0
    },

    priceRange: {
      type: String
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("EventType", eventTypeSchema);