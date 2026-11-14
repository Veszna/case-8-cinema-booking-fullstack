import { Router } from 'express';
import { getAllMovies, getMovieById, createMovie } from '../controllers/movieController.js';

const movieRouter = Router();

movieRouter.get('/', getAllMovies);
movieRouter.get('/:id', getMovieById);
movieRouter.post('/', createMovie);

export default movieRouter;