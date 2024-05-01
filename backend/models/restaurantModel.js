const mongoose = require("mongoose");

//Create Schema
const restaurantDataSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true, // Ensure that the name is required
    },
    cuisine: {
      type: String,
      required: true, // Ensure that the location is required
    },
    location: {
      type: String,
      required: true, // Ensure that the location is required
    },
    contact: {
      type: String,
      required: true, // Ensure that the contact is required
    },
    opening_hours: {
      type: String,
      required: true, // Ensure that the opening hours are required
    },
    reservation: {
      type: String,
      required: true, // Ensure that the reservation is required
    },
    imageUrls: {
      type: [String], // Define as an array of strings
      required: true,
    },
  },
  { timestamps: true }
);

//Create Model
const Restaurant = mongoose.model("Restaurant", restaurantDataSchema);

module.exports = Restaurant;
