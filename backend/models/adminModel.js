const mongoose = require("mongoose");

//Create Schema
const adminDataSchema = new mongoose.Schema(
  {
    username: {
      type: String,
    },
    password: {
      type: String,
    },
  },
  { timestamps: true }
);

//Create Model
const Admin = mongoose.model("Admin", adminDataSchema);

module.exports = Admin;
