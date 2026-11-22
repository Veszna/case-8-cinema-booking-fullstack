
import express from 'express';
import { getAllShows, getShowById, createShow, updateShow, deleteShow, getShowsByMovie } from '../controllers/showController.js';
import { authenticateToken, authorizeRoles } from '../controllers/userController.js';

const router = express.Router();

router.get('/', getAllShows);
router.get('/movie/:movieId', getShowsByMovie);
router.get('/:id', getShowById);
router.post('/', authenticateToken, authorizeRoles('admin'), createShow);
router.put('/:id', authenticateToken, authorizeRoles('admin'), updateShow);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteShow);

export default router;