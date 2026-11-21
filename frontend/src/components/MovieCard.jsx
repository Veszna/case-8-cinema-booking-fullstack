import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {

  return (

    <article className="mt-5 flex h-full flex-col rounded-lg bg-[#b6172c]/20 p-4 hover:scale-[1.02] transition-transform duration-200">
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="w-full h-130 sm:h-90 lg:h-72 object-contain" />
      <h2 className="mt-3 text-2xl font-semibold text-stone-100">{movie.title}</h2>
      <p className="mt-3 text-stone-300 text-sm leading-relaxed">
        {movie.description}</p>
      <p className="mt-4 mb-1 text-sm text-stone-400">
        {movie.genres.join(", ")} · {movie.year} · {movie.director} · {movie.durationMinutes} min
      </p>
      <Link
        to={`/movies/${movie._id}`}
        className="mt-auto inline-block rounded-md bg-amber-500 px-4 py-2 text-center text-sm font-semibold text-stone-950 hover:bg-amber-400"
      >
        View showtimes
      </Link>

    </article>

  );
}