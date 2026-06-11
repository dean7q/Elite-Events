const mongoose = require("mongoose");
const { Schema } = mongoose;

const categorySchema = new Schema({
  
  name: {
    type: String,
    required: true,
    unique: true
  },
  desp: {
    type: String
  },
  img_url: {
    type: String
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  }
});

module.exports = mongoose.model("EventCategory", categorySchema);
