import Movie from '../models/Movie.js';
import Show from '../models/Show.js';

export async function getAllMovies(req, res) {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve movies.',
    });
  }
}

export async function getMovieById(req, res) {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: 'Movie not found.',
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve movie.',
    });
  }
}

export async function createMovie(req, res) {
  try {
    const newMovie = await Movie.create(req.body);

    res.status(201).json(newMovie);
  } catch (error) {
    res.status(500).json({
      message: 'Could not create movie.',
    });
  }
}

export async function updateMovie(req, res) {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({
        message: 'Movie not found.',
      });
    }

    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(500).json({
      message: 'Could not update movie.',
    });
  }
}

export async function deleteMovie(req, res) {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: 'Movie not found.',
      });
    }

    const existingShow = await Show.findOne({ movie: req.params.id });
    
    if (existingShow) {
      return res.status(400).json({
        message: 'Cannot delete movie because shows exist.',
      });
    }

    await Movie.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Movie deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Could not delete movie.',
    });
  }
}