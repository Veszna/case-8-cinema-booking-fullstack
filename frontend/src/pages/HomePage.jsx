import { useState, useEffect } from "react";
import MovieList from "../components/MovieList.jsx";

export default function HomePage() {

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");


  useEffect(() => {
    const url = "http://localhost:3000/api/movies";

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong.");
        }

        return response.json();
      })
      .then((result) => {
        setMovies(result);
      })
      .catch((error) => {
        console.error(error);
        setErrorMessage("Could not retrieve movies.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center">
        <p className="text-lg text-stone-300">Loading movies...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center">
        <p className="text-lg text-stone-300">{errorMessage}</p>
      </main>
    );
  }

  return (
    <div className="bg-stone-950 text-stone-100 p-8 max-w-7xl mx-auto">
      <div className="relative">
        <div className="relative">
          <h1 className="!font-limelight text-center text-6xl text-amber-400 tracking-wide md:text-left">
            The Cinema
          </h1>

          <img
            src="/images/cinema-logo-yellow.svg"
            alt=""
            className="hidden md:block absolute left-[calc(50%+13rem)] top-1/2 h-12 w-auto -translate-y-1/2 md:left-[calc(0%+26rem)]"
          />
        </div>

        <p className="mt-2 text-center text-lg text-stone-300 md:text-left">
          Discover our movies and book your seat.
        </p>

        <a
          href="/staff/login"
          className="absolute right-0 top-0 text-xs text-stone-500 transition hover:text-amber-200"
        >
          Personal
        </a>
      </div>

      <MovieList movies={movies} />
    </div>
  );
}