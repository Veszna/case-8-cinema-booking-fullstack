
import { Router } from 'express';
import { getAllBookings, getBookingById, createBooking } from '../controllers/bookingController.js';

const bookingRouter = Router();

bookingRouter.get('/', getAllBookings);
bookingRouter.get('/:id', getBookingById);
bookingRouter.post('/', createBooking);

export default bookingRouter;
