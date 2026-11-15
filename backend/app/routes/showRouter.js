
import express from 'express';
import { getAllShows, getShowById, createShow } from '../controllers/showController.js';

const router = express.Router();

router.get('/', getAllShows);
router.get('/:id', getShowById);
router.post('/', createShow);

export default router;
