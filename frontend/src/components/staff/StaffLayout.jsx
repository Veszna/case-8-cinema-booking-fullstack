
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function StaffLayout({ children }) {
    const { user, setUser } = useAuth();

    function handleLogout() {
        setUser(null);
    }

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 md:flex">

            {/* Sidebar – desktop */}
            <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-stone-800 md:flex md:flex-col">
                <div className="border-b border-stone-800 px-6 py-6">
                    <h1 className="font-serif text-2xl text-amber-200">
                        Cinema Staff
                    </h1>
                    <p className="mt-2 text-sm text-stone-400">
                        {user.username} · {user.role}
                    </p>
                </div>

                <nav className="flex-1 space-y-2 px-4 py-6">
                    <Link to="/staff" className="block px-3 py-2 text-sm text-stone-300 hover:text-amber-200">
                        Dashboard
                    </Link>

                    <Link to="/staff/bookings" className="block px-3 py-2 text-sm text-stone-300 hover:text-amber-200">
                        Bookings
                    </Link>

                    {user.role === 'admin' && (
                        <>
                            <Link to="/staff/movies" className="block px-3 py-2 text-sm text-stone-300 hover:text-amber-200">
                                Movies
                            </Link>

                            <Link to="/staff/shows" className="block px-3 py-2 text-sm text-stone-300 hover:text-amber-200">
                                Shows
                            </Link>

                            <Link to="/staff/users" className="block px-3 py-2 text-sm text-stone-300 hover:text-amber-200">
                                Staff
                            </Link>
                        </>
                    )}
                </nav>

                <div className="mt-auto border-t border-stone-800 p-4 space-y-3">
                    <Link
                        to="/"
                        className="block px-3 py-2 text-sm text-stone-400 hover:text-amber-200"
                    >
                        ← Till biografen
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="w-full border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-200 hover:text-amber-200"
                    >
                        Log out
                    </button>
                </div>
            </aside>

            {/* Mobil navigering */}
            <div className="border-b border-stone-800 px-6 py-4 md:hidden">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-serif text-xl text-amber-200">
                            Cinema Staff
                        </h1>
                        <p className="mt-1 text-xs text-stone-400">
                            {user.username} · {user.role}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="border border-stone-700 px-3 py-2 text-sm text-stone-300"
                    >
                        Log out
                    </button>
                </div>

                <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <Link to="/staff" className="text-sm text-stone-300 hover:text-amber-200">
                        Dashboard
                    </Link>

                    <Link to="/staff/bookings" className="text-sm text-stone-300 hover:text-amber-200">
                        Bookings
                    </Link>

                    {user.role === 'admin' && (
                        <>
                            <Link to="/staff/movies" className="text-sm text-stone-300 hover:text-amber-200">
                                Movies
                            </Link>
                            <Link to="/staff/shows" className="text-sm text-stone-300 hover:text-amber-200">
                                Shows
                            </Link>
                            <Link to="/staff/users" className="text-sm text-stone-300 hover:text-amber-200">
                                Staff
                            </Link>
                        </>
                    )}
                </nav>
            </div>

            {/* Main content */}
            <main className="min-w-0 flex-1 px-6 py-8 md:px-10 md:py-10">
                {children}
            </main>
        </div>
    );
}

export default StaffLayout;