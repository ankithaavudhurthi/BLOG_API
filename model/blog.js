const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  userId: { type: String, required: true },
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  CategoryTitle: { type: String, required: true },
  CategoryId: { type: String, required: true },
  blogDetail: { type: String, required: true },
  userName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now() }
});

module.exports = mongoose.model("Blog", blogSchema);
