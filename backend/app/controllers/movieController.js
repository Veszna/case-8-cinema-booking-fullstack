import Movie from '../models/Movie.js';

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