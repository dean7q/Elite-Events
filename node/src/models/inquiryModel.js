const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    // ✅ NEW RELATIONSHIP: Links directly to the Event Categories collection (e.g., Wedding Events)
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EventCategory",
      required: true
    },
    // ✅ NEW RELATIONSHIP: Links directly to the Event Types collection (e.g., Destination Wedding)
    eventType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EventType",
      required: true
    },
    eventDate: {
      type: Date,
      required: true
    },
    // ✅ NEW LOGISTICAL DATA POINTS REQUIRED BY YOUR TEACHER
    timeOfDay: {
      type: String,
      enum: ["Morning", "Evening", "Night"],
      required: true
    },
    district: {
      type: String,
      required: true // Tracking which district in Kerala (e.g., Ernakulam, Kozhikode)
    },
    guestCount: {
      type: String,
      required: true
    },
    maxBudget: {
      type: Number,
      required: true
    },
    message: {
      type: String,
      required: false // Changed to false so users don't have to type a long essay if they don't want to
    },
    status: {
      type: String,
      default: "New" // Managed from your admin dashboard
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);