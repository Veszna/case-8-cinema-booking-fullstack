
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function StaffLayout({ children }) {
    const { user, setUser } = useAuth();

    function handleLogout() {
        setUser(null);
    }

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100">
            <header className="border-b border-stone-800 px-6 py-5">
                <div className="mx-auto flex max-w-6xl items-center justify-between">
                    <div>
                        <h1 className="font-serif text-2xl text-amber-200">
                            Cinema Staff
                        </h1>
                        <p className="mt-1 text-sm text-stone-400">
                            {user.username} · {user.role}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-200 hover:text-amber-200"
                    >
                        Log out
                    </button>
                </div>
            </header>


            <nav className="border-b border-stone-800 px-6">
                <div className="mx-auto flex max-w-6xl gap-8">
                    <Link
                        to="/staff/bookings"
                        className="py-4 text-sm text-stone-300 hover:text-amber-200"
                    >
                        Bookings
                    </Link>

                    {user.role === 'admin' && (
                        <>
                            <Link
                                to="/staff/movies"
                                className="py-4 text-sm text-stone-300 hover:text-amber-200"
                            >
                                Movies
                            </Link>

                            <Link
                                to="/staff/shows"
                                className="py-4 text-sm text-stone-300 hover:text-amber-200"
                            >
                                Shows
                            </Link>

                            <Link
                                to="/staff/users"
                                className="py-4 text-sm text-stone-300 hover:text-amber-200"
                            >
                                Staff
                            </Link>
                        </>
                    )}
                </div>
            </nav>


            <main className="mx-auto max-w-6xl px-6 py-10">
                {children}
            </main>
        </div>
    );
}

export default StaffLayout;