import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import StaffLayout from '../../components/staff/StaffLayout';

function StaffMoviesPage() {
    const { user } = useAuth();

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingMovieId, setEditingMovieId] = useState(null);

    const [formData, setFormData] = useState({
        id: '',
        title: '',
        originalTitle: '',
        year: '',
        director: '',
        durationMinutes: '',
        genres: '',
        country: '',
        ageLimit: '',
        description: '',
        posterUrl: '',
        featured: false,
    });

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
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, []);

    async function handleAddMovie(e) {
        e.preventDefault();

        const isEditing = editingMovieId !== null;

        const url = isEditing
            ? `http://localhost:3000/api/movies/${editingMovieId}`
            : 'http://localhost:3000/api/movies';

        const method = isEditing ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify({
                    ...formData,
                    id: Number(formData.id),
                    year: Number(formData.year),
                    durationMinutes: Number(formData.durationMinutes),
                    ageLimit: formData.ageLimit ? Number(formData.ageLimit) : undefined,
                    genres: formData.genres
                        .split(',')
                        .map((genre) => genre.trim())
                        .filter((genre) => genre !== ''),
                }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Could not create movie.');
            }

            const newMovie = await response.json();

            if (isEditing) {
                setMovies((previousMovies) =>
                    previousMovies.map((movie) =>
                        movie._id === editingMovieId ? newMovie : movie
                    )
                );
            } else {
                setMovies((previousMovies) => [...previousMovies, newMovie]);
            }
            setShowForm(false);
            setEditingMovieId(null);
            setFormData({
                id: '',
                title: '',
                originalTitle: '',
                year: '',
                director: '',
                durationMinutes: '',
                genres: '',
                country: '',
                ageLimit: '',
                description: '',
                posterUrl: '',
                featured: false,
            });
        } catch (error) {
            setError(error.message);
        }
    }


    async function handleDeleteMovie(movieId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this movie?'
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `http://localhost:3000/api/movies/${movieId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Could not delete movie.');
            }

            setMovies((previousMovies) =>
                previousMovies.filter((movie) => movie._id !== movieId)
            );
        } catch (error) {
            setError(error.message);
        }
    }


    function handleEditMovie(movie) {
        setEditingMovieId(movie._id);

        setFormData({
            id: movie.id,
            title: movie.title,
            originalTitle: movie.originalTitle || '',
            year: movie.year,
            director: movie.director || '',
            durationMinutes: movie.durationMinutes,
            genres: movie.genres.join(', '),
            country: movie.country || '',
            ageLimit: movie.ageLimit ?? '',
            description: movie.description || '',
            posterUrl: movie.posterUrl || '',
            featured: movie.featured || false,
        });

        setShowForm(true);
    }

    return (
        <StaffLayout>
            <h2 className="mb-6 font-serif text-3xl text-amber-200 text-center md:text-left">
                Manage Movies
            </h2>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mx-auto mb-6 block border border-[#b6172c]/40 bg-[#b6172c]/20 px-4 py-2 text-sm text-stone-200 transition hover:bg-[#b6172c]/30 md:mx-0"
            >
                {showForm ? 'Close form' : 'Add movie'}
            </button>

            {showForm && (
                <form
                    onSubmit={handleAddMovie}
                    className="mb-8 space-y-4 border border-stone-800 bg-stone-900 p-6"
                >
                    <h3 className="font-serif text-xl text-amber-100">
                        {editingMovieId ? 'Edit movie' : 'Add a new movie'}
                    </h3>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Movie ID</label>
                        <input
                            type="number"
                            value={formData.id}
                            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Original title</label>
                        <input
                            type="text"
                            value={formData.originalTitle}
                            onChange={(e) => setFormData({ ...formData, originalTitle: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Year</label>
                        <input
                            type="number"
                            value={formData.year}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Director</label>
                        <input
                            type="text"
                            value={formData.director}
                            onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Duration (minutes)</label>
                        <input
                            type="number"
                            value={formData.durationMinutes}
                            onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Genres (comma separated)</label>
                        <input
                            type="text"
                            value={formData.genres}
                            onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
                            placeholder="Drama, History"
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Country</label>
                        <input
                            type="text"
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Age limit</label>
                        <input
                            type="number"
                            value={formData.ageLimit}
                            onChange={(e) => setFormData({ ...formData, ageLimit: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows="3"
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-stone-400">Poster URL</label>
                        <input
                            type="url"
                            value={formData.posterUrl}
                            onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
                            className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-sm text-stone-300">
                        <input
                            type="checkbox"
                            checked={formData.featured}
                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        />
                        Featured movie
                    </label>

                    <button
                        type="submit"
                        className="border border-[#b6172c]/40 bg-[#b6172c]/20 px-4 py-2 text-sm text-stone-200 transition hover:bg-[#b6172c]/30"
                    >
                        {editingMovieId ? 'Save changes' : 'Save movie'}
                    </button>
                </form>
            )}

            {loading && <p className="text-stone-400">Loading movies...</p>}

            {error && <p className="text-red-400">{error}</p>}

            {!loading && !error && movies.length === 0 && (
                <p className="text-stone-400">No movies found.</p>
            )}

            {!loading && !error && movies.length > 0 && (
                <div className="space-y-4">
                    <p className="text-stone-400">
                        Number of movies: {movies.length}
                    </p>

                    <div className="hidden xl:grid xl:grid-cols-[2fr_0.7fr_1.5fr_1.5fr_1.2fr] xl:gap-4 xl:border-b xl:border-stone-700 xl:px-5 xl:py-3">
                        <span className="text-sm font-medium text-stone-400">Film</span>
                        <span className="text-sm font-medium text-stone-400">Year</span>
                        <span className="text-sm font-medium text-stone-400">Director</span>
                        <span className="text-sm font-medium text-stone-400">Genres</span>
                        <span className="text-sm font-medium text-stone-400">Actions</span>
                    </div>

                    {movies.map((movie) => (
                        <div key={movie._id}>
                            <article
                                className="border border-stone-800 bg-[#b6172c]/10 p-5 xl:hidden"
                            >
                                <h3 className="font-serif text-xl text-amber-100">
                                    {movie.title}
                                </h3>

                                <p className="mt-1 text-sm text-stone-400">
                                    {movie.year} · {movie.director}
                                </p>

                                <p className="mt-2 text-sm text-stone-300">
                                    {movie.genres.join(', ')}
                                </p>

                                <button
                                    onClick={() => handleEditMovie(movie)}
                                    className="mt-3 mr-2 border border-stone-700 bg-stone-900 px-3 py-1 text-sm text-stone-300 transition hover:border-amber-200/50 hover:bg-stone-800"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDeleteMovie(movie._id)}
                                    className="mt-3 border border-stone-700 bg-stone-900 px-3 py-1 text-sm text-stone-300 transition hover:border-[#b6172c]/50 hover:bg-[#b6172c]/20"
                                >
                                    Delete
                                </button>
                            </article>
                            <div className="hidden xl:grid xl:grid-cols-[2fr_0.7fr_1.5fr_1.5fr_1.2fr] xl:items-center xl:gap-4 xl:border-b xl:border-stone-800 bg-[#b6172c]/10 xl:px-5 xl:py-4">
                                <span className="font-serif text-lg text-amber-100">{movie.title}</span>
                                <span className="text-sm text-stone-400">{movie.year}</span>
                                <span className="text-sm text-stone-400">{movie.director}</span>
                                <span className="text-sm text-stone-300">{movie.genres.join(', ')}</span>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEditMovie(movie)}
                                        className="border border-stone-700 bg-stone-900 px-3 py-1 text-sm text-stone-300 transition hover:border-amber-200/50 hover:bg-stone-800"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDeleteMovie(movie._id)}
                                        className="border border-stone-700 bg-stone-900 px-3 py-1 text-sm text-stone-300 transition hover:border-[#b6172c]/50 hover:bg-[#b6172c]/20"
                                    >
                                        Delete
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

export default StaffMoviesPage;