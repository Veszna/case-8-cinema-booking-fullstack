import { Router } from 'express';
import { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie } from '../controllers/movieController.js';
import { authenticateToken, authorizeRoles } from '../controllers/userController.js';

const movieRouter = Router();

movieRouter.get('/', getAllMovies);
movieRouter.get('/:id', getMovieById);
movieRouter.post('/', authenticateToken, authorizeRoles('admin'), createMovie);
movieRouter.put('/:id', authenticateToken, authorizeRoles('admin'), updateMovie);
movieRouter.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteMovie);

export default movieRouter;