import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ShowCard from "../components/ShowCard.jsx";
import Header from "../components/Header";

const BASE_URL = "https://cinema-api.henrybergstrom.com/api/v1";

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

function fetchMovie(movieId) {
  return request(`/movies/${movieId}`);
}

function fetchShows(movieId) {
  return request(`/shows/movie/${movieId}`);
}

export default function MovieDetailPage() {

  const { movieId } = useParams();

  const [shows, setShows] = useState([]);
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  function refreshShows() {
  return fetchShows(movieId)
    .then(setShows)
    .catch((error) => {
      console.error(error);
      setErrorMessage("Could not retrieve shows.");
    });
}

  useEffect(() => {
  Promise.all([fetchMovie(movieId), fetchShows(movieId)])
    .then(([movieResult, showsResult]) => {
      setMovie(movieResult);
      setShows(showsResult);
    })
    .catch((error) => {
      console.error(error);
      setErrorMessage("Could not retrieve movie or shows.");
    })
    .finally(() => {
      setIsLoading(false);
    });
}, [movieId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex  items-center justify-center">
        <p className="text-lg text-stone-300">Loading shows...</p>
      </div>
    );
  }

  if (errorMessage) {

    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col items-center justify-center">
        <p className="text-lg text-stone-300">{errorMessage}</p>

        <Link
          to="/"
          className="mt-4 text-amber-400 hover:text-amber-300"
        >
          Back to movies
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto bg-stone-950 text-stone-100 p-6">
      <Header />
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="mx-auto mt-4 w-full max-w-xs object-contain md:mx-0"
          />
        </div>

        <div>
          <h1 className="mt-4 text-4xl font-semibold text-amber-400">
            {movie.title}
          </h1>

          <p className="mt-4 text-stone-300 leading-relaxed">
            {movie.description}
          </p>

          <p className="mt-4 text-sm text-stone-400">
            {movie.genre} · {movie.releaseDate.slice(0, 4)} · {movie.director} · {movie.duration} min
          </p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-3xl font-semibold text-amber-400">Showtimes</h2>

        {shows.map((show) => (
          <ShowCard
            key={show._id}
            show={show}
            onBookingSuccess={refreshShows}
          />
        ))}
      </section>
    </article>
  );
}