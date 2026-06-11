const mongoose = require("mongoose");
const { Schema } = mongoose;

const bookingSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    category: {
      type: String, // CAT001, CAT002...
      required: true
    },

    eventType: {
      type: Schema.Types.ObjectId, // "Luxury Wedding", "DJ Night"
      ref: "EventType",
      required: true
    },

    eventDate: {
      type: Date,
      required: true
    },

    eventLocation: {
      type: String,
      required: true
    },

    basePrice: {
      type: Number,
      required: true
    },

    finalPrice: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
