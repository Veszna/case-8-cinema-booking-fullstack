import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

import StaffLayout from '../../components/staff/StaffLayout';

function StaffBookingsPage() {
    const { user } = useAuth();

    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [editingBookingId, setEditingBookingId] = useState(null);
    const [editedEmail, setEditedEmail] = useState('');

    useEffect(() => {
        async function fetchBookings() {
            try {
                const response = await fetch('http://localhost:3000/api/bookings', {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Could not retrieve bookings.');
                }

                const data = await response.json();
                setBookings(data);
                console.log('Bookings:', JSON.stringify(data, null, 2));
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchBookings();
    }, [user.token]);

    async function handleDeleteBooking(bookingId) {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/bookings/${bookingId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error('Could not delete booking.');
            }

            setBookings((previousBookings) =>
                previousBookings.filter((booking) => booking._id !== bookingId)
            );
        } catch (error) {
            setError(error.message);
        }
    }

    function handleEditBooking(booking) {
        setEditingBookingId(booking._id);
        setEditedEmail(booking.customerEmail);
    }


    async function handleSaveBooking(bookingId) {
        try {
            const response = await fetch(
                `http://localhost:3000/api/bookings/${bookingId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${user.token}`,
                    },
                    body: JSON.stringify({
                        customerEmail: editedEmail,
                    }),
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Could not update booking.');
            }

            const data = await response.json();

            setBookings((previousBookings) =>
                previousBookings.map((booking) =>
                    booking._id === bookingId ? data.booking : booking
                )
            );

            setEditingBookingId(null);
            setEditedEmail('');
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <StaffLayout>
            <h2 className="mb-4 font-serif text-3xl text-amber-200 text-center md:text-left">
                Manage Bookings
            </h2>

            {loading && <p className="text-stone-400">Loading bookings...</p>}

            {error && <p className="text-red-400">{error}</p>}

            {!loading && !error && bookings.length === 0 && (
                <p className="text-stone-400">No bookings found.</p>
            )}


            {!loading && !error && bookings.length > 0 && (
                <div className="space-y-5">
                    <p className="text-stone-400">
                        Number of bookings: {bookings.length}
                    </p>

                    <div className="hidden xl:grid xl:grid-cols-[1.5fr_2fr_1.7fr_0.6fr_1.2fr_0.9fr_1.5fr] xl:gap-4 xl:border-b xl:border-stone-700 xl:px-5 xl:py-3">
                        <span className="text-sm font-medium text-stone-400">Movie</span>
                        <span className="text-sm font-medium text-stone-400">Customer</span>
                        <span className="text-sm font-medium text-stone-400">Date & time</span>
                        <span className="text-sm font-medium text-stone-400">Room</span>
                        <span className="text-sm font-medium text-stone-400">Seats</span>
                        <span className="text-sm font-medium text-stone-400">Total</span>
                        <span className="text-sm font-medium text-stone-400">Actions</span>
                    </div>

                    {[...bookings]
                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                        .map((booking) => (
                            <div key={booking._id}>
                                <article
                                    className="border border-stone-800 bg-stone-900 p-6 xl:hidden"
                                >
                                    <h3 className="mb-3 font-serif text-xl text-amber-200">
                                        {booking.show.movie.title}
                                    </h3>

                                    {editingBookingId === booking._id ? (
                                        <div className="mt-4">
                                            <label className="mb-2 block text-sm text-stone-400">
                                                Customer email
                                            </label>

                                            <input
                                                type="email"
                                                value={editedEmail}
                                                onChange={(e) => setEditedEmail(e.target.value)}
                                                className="w-full max-w-md border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                                            />

                                            <div className="mt-4 flex gap-3">
                                                <button
                                                    onClick={() => handleSaveBooking(booking._id)}
                                                    className="border border-[#b6172c]/40 bg-[#b6172c]/20 px-4 py-2 text-sm text-stone-200 transition hover:border-[#b6172c]/60 hover:bg-[#b6172c]/30"
                                                >
                                                    Save changes
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setEditingBookingId(null);
                                                        setEditedEmail('');
                                                    }}
                                                    className="border border-stone-700 bg-stone-900 px-4 py-2 text-sm text-stone-300 transition hover:bg-stone-800 hover:text-stone-100"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-stone-300">
                                            Customer: {booking.customerEmail}
                                        </p>
                                    )}

                                    <p className="mt-2 text-stone-300">
                                        Date: {new Date(booking.show.startTime).toLocaleString('sv-SE', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>

                                    <p className="mt-2 text-stone-300">
                                        Room: {booking.show.roomNumber}
                                    </p>

                                    <p className="mt-2 text-stone-300">
                                        Seats: {booking.selectedSeats.join(', ')}
                                    </p>

                                    <p className="mt-2 text-stone-300">
                                        Total price: {booking.totalPrice} kr
                                    </p>
                                    <button
                                        onClick={() => handleEditBooking(booking)}
                                        className="mr-3 mt-5 border border-amber-800 px-4 py-2 text-sm text-amber-200 hover:border-amber-400"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteBooking(booking._id)}
                                        className="mt-5 border border-red-900 px-4 py-2 text-sm text-red-300 hover:border-red-400 hover:text-red-200"
                                    >
                                        Cancel booking
                                    </button>
                                </article>

                                <div className="hidden xl:grid xl:grid-cols-[1.5fr_2fr_1.7fr_0.6fr_1.2fr_0.9fr_1.5fr] xl:items-center xl:gap-4 xl:border-b xl:border-stone-800 xl:bg-stone-900 xl:px-5 xl:py-4">
                                    <span className="font-serif text-lg text-amber-200">
                                        {booking.show.movie.title}
                                    </span>

                                    {editingBookingId === booking._id ? (
                                        <input
                                            type="email"
                                            value={editedEmail}
                                            onChange={(e) => setEditedEmail(e.target.value)}
                                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
                                        />
                                    ) : (
                                        <span className="text-sm text-stone-300">
                                            {booking.customerEmail}
                                        </span>
                                    )}

                                    <span className="text-sm text-stone-300">
                                        {new Date(booking.show.startTime).toLocaleString('sv-SE', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </span>

                                    <span className="text-sm text-stone-400">
                                        {booking.show.roomNumber}
                                    </span>

                                    <span className="text-sm text-stone-300">
                                        {booking.selectedSeats.join(', ')}
                                    </span>

                                    <span className="text-sm text-stone-300">
                                        {booking.totalPrice} kr
                                    </span>

                                    <div className="flex flex-wrap gap-2">
                                        {editingBookingId === booking._id ? (
                                            <>
                                                <button
                                                    onClick={() => handleSaveBooking(booking._id)}
                                                    className="border border-[#b6172c]/40 bg-[#b6172c]/20 px-3 py-2 text-sm text-stone-200 transition hover:border-[#b6172c]/60 hover:bg-[#b6172c]/30"
                                                >
                                                    Save
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setEditingBookingId(null);
                                                        setEditedEmail('');
                                                    }}
                                                    className="border border-stone-700 bg-stone-900 px-3 py-2 text-sm text-stone-300 transition hover:bg-stone-800"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                onClick={() => handleEditBooking(booking)}
                                                className="border border-amber-800 px-3 py-2 text-sm text-amber-200 hover:border-amber-400"
                                            >
                                                Edit
                                            </button>
                                        )}

                                        <button
                                            onClick={() => handleDeleteBooking(booking._id)}
                                            className="border border-red-900 px-3 py-2 text-sm text-red-300 hover:border-red-400 hover:text-red-200"
                                        >
                                            Cancel booking
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            )}
        </StaffLayout>
    );
}

export default StaffBookingsPage;