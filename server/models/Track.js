const mongoose = require("mongoose");

const trackSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    artist: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["lofi", "electronic", "acoustic", "ambient", "rock", "pop", "jazz"],
      default: "lofi",
    },
    src: { type: String, default: "" }, // URL or path to audio file
    cover: { type: String, default: "" }, // optional cover image URL
    duration: { type: Number, default: 0 }, // seconds
  },
  { timestamps: true }
);

module.exports = mongoose.model("Track", trackSchema);
