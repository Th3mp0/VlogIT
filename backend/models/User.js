const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nume: {
      type: String,
      required: [true, "Numele este obligatoriu"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "E-mailul este obligatoriu"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    telefon: {
      type: String,
      required: [true, "Numărul de telefon este obligatoriu"],
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Parola este obligatorie"],
      minlength: 6,
    },
    subscribers: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);