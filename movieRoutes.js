const express = require("express");
const router = express.Router();
const Movie = require("../models/movie");
const Review = require("../models/review");

router.post("/", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).send("Movie added successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get("/popular", async (req, res) => {
  try {
    const result = await Review.aggregate([
      {
        $group: {
          _id: "$movie",
          avgRating: { $avg: "$rating" }
        }
      },
      { $sort: { avgRating: -1 } }
    ]);

    const ids = result.map(r => r._id);

    const movies = await Movie.find({ _id: { $in: ids } });

    const ordered = ids.map(id =>
      movies.find(m => m._id.toString() === id.toString())
    );

    res.send(ordered);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get("/trending", async (req, res) => {
  try {
    const result = await Review.aggregate([
      {
        $group: {
          _id: "$movie",
          reviewCount: { $sum: 1 }
        }
      },
      { $sort: { reviewCount: -1 } }
    ]);

    const ids = result.map(r => r._id);

    const movies = await Movie.find({ _id: { $in: ids } });

    const ordered = ids.map(id =>
      movies.find(m => m._id.toString() === id.toString())
    );

    res.send(ordered);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get("/top-rated", async (req, res) => {
  try {
    const movies = await Movie.find().sort({ rating: -1 });
    res.send(movies);
  } catch (err) {
    res.status(500).send(err.message);
  }
});




router.get("/name/:title", async (req, res) => {
  try {
    const movie = await Movie.findOne({
      title: { $regex: req.params.title, $options: "i" }
    });

    if (!movie) return res.status(404).send("Movie not found");

    res.send(movie);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.send(movies);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) return res.status(404).send("Movie not found");

    res.send(movie);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    res.send(updated);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.send("Movie deleted successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;