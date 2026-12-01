import mongoose from "mongoose";

const tourSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    distance: {
      type: Number,
      required: true,
    },

    photo: {
      type: String,
      required: true,
    },

    desc: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    maxGroupSize: {
      type: Number,
      required: true,
    },

    // New Tourism Features
    bestTime: {
      type: String,
      required: true,
      trim: true,
    },

    budget: {
      type: String,
      required: true,
      trim: true,
    },

    crowd: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    weather: {
      type: String,
      enum: ["Cold", "Hot", "Beach", "Rainy", "Moderate"],
      default: "Moderate",
    },

    category: {
      type: String,
      enum: [
        "Hill Station",
        "Beach",
        "Historical",
        "Adventure",
        "Religious",
        "Nature",
        "Desert",
      ],
      default: "Nature",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    reviews: [
      {
        type: mongoose.Types.ObjectId,
        ref: "Review",
      },
    ],

    avgRating: {
      type: Number,
      default: 0,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Tour", tourSchema);