import Booking from '../models/Booking.js';
import Show from '../models/Show.js';


export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('show');
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('show');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found.' });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const createBooking = async (req, res) => {
    try {
        const { show, customerEmail, selectedSeats } = req.body;

        if (!Array.isArray(selectedSeats)) {
            return res.status(400).json({
                message: 'Selected seats must be an array.',
            });
        }

        if (!customerEmail || !customerEmail.trim()) {
            return res.status(400).json({
                message: 'Customer email is required.',
            });
        }

        if (selectedSeats.length === 0) {
            return res.status(400).json({
                message: 'Please select at least one seat.',
            });
        }

        const uniqueSeats = new Set(selectedSeats);

        if (uniqueSeats.size !== selectedSeats.length) {
            return res.status(400).json({
                message: 'Duplicate seats are not allowed.',
            });
        }

        const updatedShow = await Show.findOneAndUpdate(
            {
                _id: show,
                availableSeats: { $all: selectedSeats },
            },
            {
                $pull: { availableSeats: { $in: selectedSeats } },
                $addToSet: { bookedSeats: { $each: selectedSeats } },
            },
            { new: true }
        );

        if (!updatedShow) {
            return res.status(400).json({
                message: 'One or more selected seats are not available.',
            });
        }

        const totalPrice = selectedSeats.length * updatedShow.pricePerSeat;

        let booking;

        try {
            booking = await Booking.create({
                show,
                customerEmail,
                selectedSeats,
                totalPrice,
            });
        } catch (error) {
            await Show.findByIdAndUpdate(show, {
                $pull: { bookedSeats: { $in: selectedSeats } },
                $addToSet: { availableSeats: { $each: selectedSeats } },
            });

            throw error;
        }

        res.status(201).json({
            message: 'Booking created successfully.',
            booking,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};