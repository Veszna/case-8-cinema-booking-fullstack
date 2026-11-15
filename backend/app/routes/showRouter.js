
import express from 'express';
import { getAllShows, getShowById, createShow, updateShow, deleteShow, getShowsByMovie } from '../controllers/showController.js';

const router = express.Router();

router.get('/', getAllShows);
router.get('/movie/:movieId', getShowsByMovie);
router.get('/:id', getShowById);
router.post('/', createShow);
router.put('/:id', updateShow);
router.delete('/:id', deleteShow);

export default router;
