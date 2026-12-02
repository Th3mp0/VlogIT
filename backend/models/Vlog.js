const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  authorName: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: [true, "Comentariul nu poate fi gol"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const vlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Titlul vlogului este obligatoriu"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Descrierea este obligatorie"],
      trim: true,
    },
    videoUrl: {
      type: String,
      default: "",
      trim: true,
    },
    thumbnail: {
      type: String,
      default: "",
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: {
      type: [commentSchema],
      default: [],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    authorName: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vlog", vlogSchema);