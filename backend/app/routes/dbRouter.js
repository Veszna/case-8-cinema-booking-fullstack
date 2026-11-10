import { Router } from 'express';
import { dbStatus } from '../controllers/dbStatusController.js';

const dbRouter = Router();

dbRouter.get('/', dbStatus);

export default dbRouter;