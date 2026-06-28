const express = require("express");
const axios = require("axios");

const router = express.Router();

const API_KEY = process.env.TMDB_API_KEY;

const client = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 30000,
});

async function tmdb(url, params = {}) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await client.get(url, {
        params: {
          api_key: API_KEY,
          ...params,
        },
      });

      return res.data;
    } catch (err) {
      if (i === 2) throw err;

      console.log("Retrying TMDB...");
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
}

router.get("/popular", async (req, res) => {
  try {
    const data = await tmdb("/movie/popular");
    res.json(data.results);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get("/trending", async (req, res) => {
  try {
    const data = await tmdb("/trending/movie/day");
    res.json(data.results);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const data = await tmdb("/search/movie", {
      query: req.query.query,
    });

    res.json(data.results);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const data = await tmdb(`/movie/${req.params.id}`);
    res.json(data);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;