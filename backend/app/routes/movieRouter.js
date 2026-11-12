import { Router } from 'express';
import { getAllMovies } from '../controllers/movieController.js';

const movieRouter = Router();

movieRouter.get('/', getAllMovies);

export default movieRouter;