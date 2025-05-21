const mongoose = require("mongoose");

const notificationsSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    type: { type: String, required: true },
    data: { type:Object, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notifications", notificationsSchema);
