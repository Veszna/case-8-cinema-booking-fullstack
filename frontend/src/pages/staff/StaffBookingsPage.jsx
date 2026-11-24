import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

import StaffLayout from '../../components/staff/StaffLayout';

function StaffBookingsPage() {
    const { user } = useAuth();

    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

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

    return (
        <StaffLayout>
            <h2 className="mb-4 font-serif text-3xl text-amber-200">
                Staff Bookings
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

                    {bookings.map((booking) => (
                        <article
                            key={booking._id}
                            className="border border-stone-800 bg-stone-900 p-6"
                        >
                            <h3 className="mb-3 font-serif text-xl text-amber-200">
                                {booking.show.movie.title}
                            </h3>

                            <p className="text-stone-300">
                                Customer: {booking.customerEmail}
                            </p>

                            <p className="mt-2 text-stone-300">
                                Date: {new Date(booking.show.startTime).toLocaleString('sv-SE')}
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
                        </article>
                    ))}
                </div>
            )}
        </StaffLayout>
    );
}

export default StaffBookingsPage;