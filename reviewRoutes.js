const express = require("express");
const router = express.Router();
const Review = require("../models/review");
const User = require("../models/user");

// ----------------------
// Create Review
// ----------------------

  router.post("/", async (req, res) => {
  try {
    console.log("🔥 REVIEW BODY RECEIVED:", req.body);

    const review = new Review(req.body);
    const saved = await review.save();

    // 🔥 ADD THIS AFTER SAVE
    await User.findByIdAndUpdate(req.body.user, {
      $inc: { reviewCount: 1 }
    });

    console.log("✅ SAVED REVIEW:", saved);

    res.status(201).json(saved);
  } catch (err) {
    console.log("❌ REVIEW ERROR FULL:", err);
    res.status(500).json({
      message: err.message,
      error: err,
    });
  }
});

// ----------------------
// Get All Reviews
// ----------------------
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().populate("user");

    res.json(reviews);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ----------------------
// Get Reviews By Movie
// ----------------------
router.get("/movie/:tmdbId", async (req, res) => {
  try {
    const reviews = await Review.find({
      tmdbId: req.params.tmdbId,
    }).populate("user");

    res.json(reviews);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ----------------------
// Update Review
// ----------------------
router.put("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(review);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ----------------------
// Delete Review
// ----------------------
router.delete("/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);

    res.json({
      message: "Review deleted successfully",
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;