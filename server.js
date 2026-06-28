require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const movieRoutes = require("./routes/movieRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const tmdbRoutes = require("./routes/tmdbRoutes");

const server = express();

server.use(cors());
server.use(express.json());

server.use("/tmdb", tmdbRoutes);
server.use("/users", userRoutes);
server.use("/movies", movieRoutes);
server.use("/reviews", reviewRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/movie-review-db")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

server.get("/", (req, res) => {
  res.send("Backend is running");
});

server.listen(8000, () => {
  console.log("Server running on port 8000");
});