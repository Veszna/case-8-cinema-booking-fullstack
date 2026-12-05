import Booking from '../models/Booking.js';
import Show from '../models/Show.js';

const isValidEmail = (email) => {
    return typeof email === 'string' &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
};

// Hämta alla bokningar med deras visningar
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate({
            path: 'show',
            populate: {
                path: 'movie',
            },
        });

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Hämta en bokning med dess visning
export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate({
            path: 'show',
            populate: {
                path: 'movie',
            },
        });

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found.' });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Uppdatera bokningen och återställ de bokade platserna i visningen
export const updateBooking = async (req, res) => {
    try {
        // Hitta den befintliga bokningen
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found.',
            });
        }

        // Hitta bokningens visning
        const show = await Show.findById(booking.show);

        if (!show) {
            return res.status(404).json({
                message: 'Show not found.',
            });
        }

        // Kontrollera att visningen inte redan har börjat
        if (show.startTime <= new Date()) {
            return res.status(400).json({
                message: 'Cannot update booking because the show has already started.',
            });
        }

        // Hämta de nya uppgifterna
        const { customerEmail, selectedSeats } = req.body;

        if (selectedSeats !== undefined && !Array.isArray(selectedSeats)) {
            return res.status(400).json({
                message: 'Selected seats must be an array.',
            });
        }

        if (!isValidEmail(customerEmail)) {
            return res.status(400).json({
                message: 'A valid customer email is required.',
            });
        }

        if (selectedSeats !== undefined) {
            // Platskontroller och uppdateringar

            // Kontrollera att minst en plats är vald
            if (selectedSeats.length === 0) {
                return res.status(400).json({
                    message: 'Please select at least one seat.',
                });
            }

            // Kontrollera dubbletter
            const uniqueSeats = new Set(selectedSeats);

            if (uniqueSeats.size !== selectedSeats.length) {
                return res.status(400).json({
                    message: 'Duplicate seats are not allowed.',
                });
            }

            // Jämför gamla och nya platser
            const oldSeats = booking.selectedSeats;

            const seatsToAdd = selectedSeats.filter(
                seat => !oldSeats.includes(seat)
            );

            const seatsToRelease = oldSeats.filter(
                seat => !selectedSeats.includes(seat)
            );

            // Kontrollera att de nya platserna är lediga
            const allNewSeatsAvailable = seatsToAdd.every(
                seat => show.availableSeats.includes(seat)
            );

            if (!allNewSeatsAvailable) {
                return res.status(400).json({
                    message: 'One or more selected seats are not available.',
                });
            }

            // Reservera de nya platserna
            if (seatsToAdd.length > 0) {
                const updatedShow = await Show.findOneAndUpdate(
                    {
                        _id: booking.show,
                        availableSeats: { $all: seatsToAdd },
                    },
                    {
                        $pull: {
                            availableSeats: { $in: seatsToAdd },
                        },
                        $addToSet: {
                            bookedSeats: { $each: seatsToAdd },
                        },
                    },
                    { new: true }
                );

                if (!updatedShow) {
                    return res.status(400).json({
                        message: 'One or more selected seats are not available.',
                    });
                }
            }

            // Frigör de gamla platserna
            if (seatsToRelease.length > 0) {
                await Show.findByIdAndUpdate(booking.show, {
                    $pull: {
                        bookedSeats: { $in: seatsToRelease },
                    },
                    $addToSet: {
                        availableSeats: { $each: seatsToRelease },
                    },
                });
            }
        }

        // Uppdatera bokningen
        booking.customerEmail = customerEmail;

        if (selectedSeats !== undefined) {
            booking.selectedSeats = selectedSeats;
            booking.totalPrice = selectedSeats.length * show.pricePerSeat;
        }

        await booking.save();

        const populatedBooking = await Booking.findById(booking._id).populate({
            path: 'show',
            populate: {
                path: 'movie',
            },
        });

        res.status(200).json({
            message: 'Booking updated successfully.',
            booking: populatedBooking,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Ta bort en bokning och återställ platserna i visningen
export const deleteBooking = async (req, res) => {
    try {
        // Hitta bokningen
        const booking = await Booking.findById(req.params.id);
        // Kontrollera att bokningen finns
        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found.',
            });
        }
        // Hitta visningen
        const show = await Show.findById(booking.show);
        // Kontrollera att visningen finns
        if (!show) {
            return res.status(404).json({
                message: 'Show not found.',
            });
        }
        // Återställ platserna
        await Show.findByIdAndUpdate(booking.show, {
            $pull: {
                bookedSeats: { $in: booking.selectedSeats },
            },
            $addToSet: {
                availableSeats: { $each: booking.selectedSeats },
            },
        });
        // Ta bort bokningen
        await Booking.findByIdAndDelete(req.params.id);
        // Skicka bekräftelse
        res.status(200).json({
            message: 'Booking deleted successfully.',
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Lägg tillbaka de bokade platserna i visningen
export const createBooking = async (req, res) => {
    try {
        const { show, customerEmail, selectedSeats } = req.body;

        if (!Array.isArray(selectedSeats)) {
            return res.status(400).json({
                message: 'Selected seats must be an array.',
            });
        }

        if (!isValidEmail(customerEmail)) {
            return res.status(400).json({
                message: 'A valid customer email is required.',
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

        const populatedBooking = await Booking.findById(booking._id).populate({
            path: 'show',
            populate: {
                path: 'movie',
            },
        });

        res.status(201).json({
            message: 'Booking created successfully.',
            booking: populatedBooking,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};