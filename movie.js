const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    genre: {
      type: String,
      required: true,
    },

    language: {
      type: String,
    },

    releaseYear: {
      type: Number,
    },

    description: {
      type: String,
    },

    rating: {
      type: Number,
      default: 0,
    },

    // ⭐ ADD THIS
    isFavorite: {
      type: Boolean,
      default: false,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Movie", movieSchema);