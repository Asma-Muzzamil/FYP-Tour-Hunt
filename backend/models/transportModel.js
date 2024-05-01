const mongoose = require("mongoose");
// Create Schema
const transportDataSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: true, // Ensure that the company name is required
    },
    price: {
      type: Number,
      required: true, // Ensure that the price is required
    },
    amenities: {
      type: String,
      required: true, // Ensure that the amenities are required
    },
    departureLocation: {
      type: String,
      required: true, // Ensure that the departure location is required
    },
    destinationLocation: {
      type: String,
      required: true, // Ensure that the destination location is required
    },
    contact: {
      type: Number,
      required: true, // Ensure that the contact is required
    },
    transportations: {
      type: [String],
      required: true,
    },
    capacity: {
      type: String,
      required: true, // Ensure that the capacity is required
    },
    imageUrls: {
      type: [String],
      required: true, // Ensure that the capacity is required
    },
  },
  { timestamps: true }
);

// Create Model
const Transport = mongoose.model("Transport", transportDataSchema);
module.exports = Transport;
