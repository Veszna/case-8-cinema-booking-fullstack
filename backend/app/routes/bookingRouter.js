
import { Router } from 'express';
import { getAllBookings, getBookingById, createBooking, updateBooking, deleteBooking } from '../controllers/bookingController.js';

const bookingRouter = Router();

bookingRouter.get('/', getAllBookings);
bookingRouter.get('/:id', getBookingById);
bookingRouter.post('/', createBooking);
bookingRouter.put('/:id', updateBooking);
bookingRouter.delete('/:id', deleteBooking);

export default bookingRouter;
