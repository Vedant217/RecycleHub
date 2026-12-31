const mongoose = require("mongoose");

const pickupSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    center: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    wasteCategory: {
      type: String,
      enum: ["paper", "plastic", "ewaste", "metal", "glass"],
      required: true,
    },
    estimatedWeight: {
      type: Number,
      required: true,
      min: 0.5,
    },
    actualWeight: {
      type: Number,
      default: 0,
    },
    pickupDate: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "completed", "cancelled"],
      default: "pending",
    },
    cashEarned: {
      type: Number,
      default: 0,
    },
    pointsEarned: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pickup", pickupSchema);