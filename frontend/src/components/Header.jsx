import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="flex items-center justify-between border-b border-stone-800 bg-stone-950 px-6 py-4">
            <div className="flex items-center gap-3">
                <p className="font-limelight text-3xl tracking-wide text-stone-200">
                    The Cinema
                </p>

                <img
                    src="/images/cinema-logo-white.svg"
                    alt=""
                    className="hidden sm:block h-8 w-auto"
                />
            </div>

            <Link to="/" className="text-sm text-stone-400 transition hover:text-stone-200">
                To the movies
            </Link>
        </header>
    );
}