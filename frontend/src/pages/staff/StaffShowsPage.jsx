import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import StaffLayout from '../../components/staff/StaffLayout';

function StaffShowsPage() {
    const { user } = useAuth();

    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [movies, setMovies] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        movie: '',
        startTime: '',
        endTime: '',
        roomNumber: '',
        pricePerSeat: '',
    });

    useEffect(() => {
        async function fetchShows() {
            try {
                const response = await fetch('http://localhost:3000/api/shows');

                if (!response.ok) {
                    throw new Error('Could not retrieve shows.');
                }

                const data = await response.json();

                const sortedShows = data.sort(
                    (a, b) => new Date(a.startTime) - new Date(b.startTime)
                );

                setShows(sortedShows);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchShows();
    }, []);

    useEffect(() => {
        async function fetchMovies() {
            try {
                const response = await fetch('http://localhost:3000/api/movies');

                if (!response.ok) {
                    throw new Error('Could not retrieve movies.');
                }

                const data = await response.json();
                setMovies(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchMovies();
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    function createSeats() {
        return [
            ...Array.from({ length: 9 }, (_, i) => `A${i + 1}`),
            ...Array.from({ length: 9 }, (_, i) => `B${i + 1}`),
        ];
    }

    async function handleSubmit(event) {
        event.preventDefault();

        console.log('Starttid:', formData.startTime);
        console.log('Sluttid:', formData.endTime);

        const newShow = {
            ...formData,
            startTime: new Date(formData.startTime).toISOString(),
            endTime: new Date(formData.endTime).toISOString(),
            roomNumber: Number(formData.roomNumber),
            pricePerSeat: Number(formData.pricePerSeat),
            availableSeats: createSeats(),
            bookedSeats: [],
        };

        try {
            const response = await fetch('http://localhost:3000/api/shows', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify(newShow),
            });

            if (!response.ok) {
                throw new Error('Could not create show.');
            }

            const data = await response.json();

            setShows((prevShows) =>
                [...prevShows, data].sort(
                    (a, b) => new Date(a.startTime) - new Date(b.startTime)
                )
            );

            setFormData({
                movie: '',
                startTime: '',
                endTime: '',
                roomNumber: '',
                pricePerSeat: '',
            });

            setShowForm(false);

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <StaffLayout>
            <h2 className="mb-6 font-serif text-3xl text-amber-200">
                Manage Shows
            </h2>

            {user.role === 'admin' && (
                <>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="mb-6 border border-amber-200 px-4 py-2 text-sm text-amber-200 hover:bg-amber-200 hover:text-stone-950"
                    >
                        {showForm ? 'Cancel' : 'Add Show'}
                    </button>

                    {showForm && (
                        <form onSubmit={handleSubmit} className="mb-8 border border-stone-800 bg-stone-900 p-6">
                            <label className="mb-2 block text-sm text-stone-300">
                                Movie
                            </label>

                            <select
                                name="movie"
                                value={formData.movie}
                                onChange={handleChange}
                                className="w-full border border-stone-700 bg-stone-950 p-3 text-stone-100"
                            >
                                <option value="">Select a movie</option>

                                {movies.map((movie) => (
                                    <option key={movie._id} value={movie._id}>
                                        {movie.title}
                                    </option>
                                ))}
                            </select>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-stone-300">
                                    Start time
                                </label>

                                <input
                                    type="datetime-local"
                                    name="startTime"
                                    value={formData.startTime}
                                    onChange={handleChange}
                                    className="w-full border border-stone-700 bg-stone-950 p-3 text-stone-100"
                                />
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-stone-300">
                                    End time
                                </label>

                                <input
                                    type="datetime-local"
                                    name="endTime"
                                    value={formData.endTime}
                                    onChange={handleChange}
                                    className="w-full border border-stone-700 bg-stone-950 p-3 text-stone-100"
                                />
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-stone-300">
                                    Room number
                                </label>

                                <input
                                    type="number"
                                    name="roomNumber"
                                    value={formData.roomNumber}
                                    onChange={handleChange}
                                    min="1"
                                    className="w-full border border-stone-700 bg-stone-950 p-3 text-stone-100"
                                />
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm text-stone-300">
                                    Price per seat (kr)
                                </label>

                                <input
                                    type="number"
                                    name="pricePerSeat"
                                    value={formData.pricePerSeat}
                                    onChange={handleChange}
                                    min="1"
                                    className="w-full border border-stone-700 bg-stone-950 p-3 text-stone-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="mt-6 bg-amber-200 px-5 py-2 text-stone-950 hover:bg-amber-100"
                            >
                                Save Show
                            </button>

                        </form>
                    )}
                </>
            )}

            {loading && (
                <p className="text-stone-400">Loading shows...</p>
            )}

            {error && (
                <p className="text-red-400">{error}</p>
            )}

            {!loading && !error && (
                <div className="space-y-4">
                    {shows.map((show) => (
                        <article
                            key={show._id}
                            className="border border-stone-800 bg-stone-900 p-5"
                        >
                            <h3 className="font-serif text-xl text-amber-200">
                                {show.movie.title}
                            </h3>

                            <p className="mt-2 text-sm text-stone-300">
                                Start: {new Date(show.startTime).toLocaleString('sv-SE')}
                            </p>

                            <p className="text-sm text-stone-300">
                                End: {new Date(show.endTime).toLocaleString('sv-SE')}
                            </p>

                            <p className="mt-2 text-sm text-stone-400">
                                Room: {show.roomNumber}
                            </p>

                            <p className="text-sm text-stone-400">
                                Price per seat: {show.pricePerSeat} kr
                            </p>

                            <p className="mt-2 text-sm text-stone-400">
                                Available seats: {show.availableSeats.length}
                            </p>

                            <p className="text-sm text-stone-400">
                                Booked seats: {show.bookedSeats.length}
                            </p>
                        </article>
                    ))}
                </div>
            )}
        </StaffLayout>
    );
}

export default StaffShowsPage;