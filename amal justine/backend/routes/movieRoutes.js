const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");

// POST - Add movie
router.post("/movies", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET - All movies
router.get("/movies", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// PUT - Update movie
router.put("/movies/:id", async (req, res) => {
  const updatedMovie = await Movie.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedMovie);
});

// DELETE - Delete movie
router.delete("/movies/:id", async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie deleted" });
});

module.exports = router;
