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