
import { Router } from 'express';
import { getAllBookings, getBookingById, createBooking, updateBooking, deleteBooking } from '../controllers/bookingController.js';
import { authenticateToken, authorizeRoles } from '../controllers/userController.js';

const bookingRouter = Router();

// Endast inloggad personal (admin eller cashier)
bookingRouter.get('/', authenticateToken, authorizeRoles('admin', 'cashier'), getAllBookings);
bookingRouter.get('/:id', authenticateToken, authorizeRoles('admin', 'cashier'), getBookingById);

// Öppen för besökare och inloggad personal
bookingRouter.post('/', createBooking);

// Endast inloggad personal (admin eller cashier)
bookingRouter.put('/:id', authenticateToken, authorizeRoles('admin', 'cashier'), updateBooking);
bookingRouter.delete('/:id', authenticateToken, authorizeRoles('admin', 'cashier'), deleteBooking);

export default bookingRouter;