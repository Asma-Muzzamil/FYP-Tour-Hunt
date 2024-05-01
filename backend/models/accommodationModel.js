const mongoose = require("mongoose");

//Create Schema
const accommodationDataScehma = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    city: {
      type: String,
    },
    province: {
      type: String,
    },
    country: {
      type: String,
    },
    hotelRoomExpensePerPerson: {
      type: String,
    },
  },
  { timestamps: true }
);

//Create Model
const Accommodation = mongoose.model("Accommodation", accommodationDataScehma);

module.exports = Accommodation;
