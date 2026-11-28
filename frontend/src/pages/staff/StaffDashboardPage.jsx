import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StaffLayout from '../../components/staff/StaffLayout';

function StaffDashboardPage() {
  const { user } = useAuth();

  const [movieCount, setMovieCount] = useState(0);
  const [showCount, setShowCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch('http://localhost:3000/api/movies');

        if (!response.ok) {
          throw new Error('Could not retrieve movies.');
        }

        const data = await response.json();
        setMovieCount(data.length);
      } catch (error) {
        console.error(error);
      }
    }

    fetchMovies();
  }, []);

  useEffect(() => {
    async function fetchShows() {
      try {
        const response = await fetch('http://localhost:3000/api/shows');

        if (!response.ok) {
          throw new Error('Could not retrieve shows.');
        }

        const data = await response.json();
        setShowCount(data.length);
      } catch (error) {
        console.error(error);
      }
    }

    fetchShows();
  }, []);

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
        setBookingCount(data.length);
      } catch (error) {
        console.error(error);
      }
    }

    fetchBookings();
  }, []);

  return (
    <StaffLayout>
      <div>
        <h2 className="mb-2 font-serif text-3xl text-amber-200 text-center md:text-left">
          Dashboard
        </h2>

        <p className="mb-8 text-stone-400 text-center md:text-left">
          Overview of your cinema.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-0 xl:border xl:border-stone-800 xl:divide-x xl:divide-stone-800">

          <div className="border border-stone-800 bg-stone-900 p-6 xl:border-0">
            <p className="text-sm text-stone-400 text-center">Movies</p>
            <p className="mt-3 text-4xl font-serif text-amber-200 text-center">{movieCount}</p>
            <p className="mt-2 text-sm text-stone-500 text-center">
              Movies in the cinema
            </p>
          </div>

          <div className="border border-stone-800 bg-stone-900 p-6 xl:border-0">
            <p className="text-sm text-stone-400 text-center">Shows</p>
            <p className="mt-3 text-4xl font-serif text-amber-200 text-center">{showCount}</p>
            <p className="mt-2 text-sm text-stone-500 text-center">
              Scheduled shows
            </p>
          </div>

          <div className="border border-stone-800 bg-stone-900 p-6 xl:border-0">
            <p className="text-sm text-stone-400 text-center">Bookings</p>
            <p className="mt-3 text-4xl font-serif text-amber-200 text-center">{bookingCount}</p>
            <p className="mt-2 text-sm text-stone-500 text-center">
              Total bookings
            </p>
          </div>

        </div>

        <div className="mt-12">
          <h3 className="mb-5 font-serif text-2xl text-amber-200 text-center md:text-left">
            Quick access
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {user.role === 'admin' && (
              <>
                <Link
                  to="/staff/movies"
                  className="border border-stone-800 bg-stone-900 p-5 text-stone-300 transition hover:border-amber-200 hover:text-amber-200"
                >
                  Manage Movies →
                </Link>

                <Link
                  to="/staff/shows"
                  className="border border-stone-800 bg-stone-900 p-5 text-stone-300 transition hover:border-amber-200 hover:text-amber-200"
                >
                  Manage Shows →
                </Link>
              </>
            )}

            <Link
              to="/staff/bookings"
              className="border border-stone-800 bg-stone-900 p-5 text-stone-300 transition hover:border-amber-200 hover:text-amber-200"
            >
              View Bookings →
            </Link>
          </div>
        </div>
      </div>
    </StaffLayout >
  );
}

export default StaffDashboardPage;