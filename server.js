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
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));
server.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.PORT || 8000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});