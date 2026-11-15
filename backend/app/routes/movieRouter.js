import { Router } from 'express';
import { getAllMovies, getMovieById, createMovie, updateMovie } from '../controllers/movieController.js';

const movieRouter = Router();

movieRouter.get('/', getAllMovies);
movieRouter.get('/:id', getMovieById);
movieRouter.post('/', createMovie);
movieRouter.put('/:id', updateMovie);

export default movieRouter;