import { Router } from 'express';
import { getAllMovies, getMovieById } from '../controllers/movieController.js';

const movieRouter = Router();

movieRouter.get('/', getAllMovies);
movieRouter.get('/:id', getMovieById);

export default movieRouter;