const { Schema, model } = require("mongoose");

const commentSchema = new Schema({
  text: {
    trim: true,
    required: [true, "Comentariul nu poate fi gol"],
    type: String,
  },
  author: {
    ref: "User",
    required: true,
    type: Schema.Types.ObjectId,
  },
  authorName: {
    required: true,
    type: String,
  },
  createdAt: {
    default: Date.now,
    type: Date,
  },
});

const vlogSchema = new Schema(
  {
    author: {
      ref: "User",
      required: true,
      type: Schema.Types.ObjectId,
    },
    authorName: {
      required: true,
      type: String,
    },
    title: {
      trim: true,
      required: [true, "Titlul vlogului este obligatoriu"],
      type: String,
    },
    description: {
      trim: true,
      required: [true, "Descrierea este obligatorie"],
      type: String,
    },
    tags: {
      default: [],
      type: [String],
    },
    videoUrl: {
      trim: true,
      default: "",
      type: String,
    },
    thumbnail: {
      trim: true,
      default: "",
      type: String,
    },
    views: {
      default: 0,
      type: Number,
    },
    likes: [
      {
        ref: "User",
        type: Schema.Types.ObjectId,
      },
    ],
    comments: {
      default: [],
      type: [commentSchema],
    },
  },
  { timestamps: true }
);

const Vlog = model("Vlog", vlogSchema);
module.exports = Vlog;


/*
Please dont ask why. I just got mine 


                         .sssssssss.
                   .sssssssssssssssssss
                 sssssssssssssssssssssssss
                ssssssssssssssssssssssssssss
                 @@sssssssssssssssssssssss@ss
                 |s@@@@sssssssssssssss@@@@s|s
          _______|sssss@@@@@sssss@@@@@sssss|s
        /         sssssssss@sssss@sssssssss|s
       /  .------+.ssssssss@sssss@ssssssss.|
      /  /       |...sssssss@sss@sssssss...|
     |  |        |.......sss@sss@ssss......|
     |  |        |..........s@ss@sss.......|
     |  |        |...........@ss@..........|
      \  \       |............ss@..........|
       \  '------+...........ss@...........|
        \________ .........................|
                 |.........................|
                /...........................\
               |.............................|
                  |.......................|
                      |...............|
*/