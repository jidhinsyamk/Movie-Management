import express from "express";
import axios from "axios";
import Movie from "../model/movieModel.js";
import { protect } from "../middileware/authMiddileware.js";

 ;
const router = express.Router();

 
router.get("/search",protect, async (req, res) => {
  const { title } = req.query;
  if (!title) return res.status(400).json({ message: "Title query required" });

  try {
    const response = await axios.get(`http://www.omdbapi.com/?i=tt3896198&apikey=b3fc1c39&s=${title}`);
    if (response.data.Response === "False") return res.status(404).json({ message: "No movies found" });

    const filtered = response.data.Search.map(movie => ({
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
      imdbID: movie.imdbID,
    }));

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data", error: error.message });
  }
});

 
router.post("/save", protect, async (req, res) => {
  try {
    const { title, year, poster, imdbID } = req.body;

    if (!title || !imdbID) {
      return res.status(400).json({ message: "Missing required movie details" });
    }

    const movieExists = await Movie.findOne({ imdbID, user: req.user._id });
    if (movieExists) {
      return res.status(400).json({ message: "Movie already saved" });
    }

    const movie = new Movie({ title, year, poster, imdbID, user: req.user._id });
    await movie.save();

    res.status(201).json({ message: "Movie saved successfully", movie });
  } catch (error) {
    res.status(500).json({ message: "Error saving movie", error: error.message });
  }
});

 
router.get("/list", protect, async (req, res) => {
  try {
    const movies = await Movie.find({ user: req.user._id });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error fetching saved movies", error: error.message });
  }
});

router.delete("/delete/:imdbID", protect, async (req, res) => {
  try {
    const { imdbID } = req.params;


    const movie = await Movie.findOne({ imdbID, user: req.user._id });
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    await movie.deleteOne();

    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting movie", error: error.message });
  }
});

export default router;