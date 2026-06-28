const axios = require("axios");
const https = require("https");

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const agent = new https.Agent({
  family: 4, // Force IPv4
});

const request = async (url, params = {}) => {
  const res = await axios.get(url, {
    params: {
      api_key: API_KEY,
      ...params,
    },
    httpsAgent: agent,
    timeout: 20000,
  });

  return res.data;
};

const getPopularMovies = async () => {
  const data = await request(`${BASE_URL}/movie/popular`);
  return data.results;
};

const getTrendingMovies = async () => {
  const data = await request(`${BASE_URL}/trending/movie/day`);
  return data.results;
};

const searchMovies = async (query) => {
  const data = await request(`${BASE_URL}/search/movie`, { query });
  return data.results;
};

const getMovieDetails = async (id) => {
  return await request(`${BASE_URL}/movie/${id}`);
};

module.exports = {
  getPopularMovies,
  getTrendingMovies,
  searchMovies,
  getMovieDetails,
};