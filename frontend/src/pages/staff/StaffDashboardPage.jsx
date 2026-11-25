import { useState, useEffect } from 'react';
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
        <h2 className="mb-2 font-serif text-3xl text-amber-200">
          Dashboard
        </h2>

        <p className="mb-8 text-stone-400">
          Overview of your cinema.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <div className="border border-stone-800 bg-stone-900 p-6">
            <p className="text-sm text-stone-400">Movies</p>
            <p className="mt-3 text-4xl font-serif text-amber-200">{movieCount}</p>
            <p className="mt-2 text-sm text-stone-500">
              Movies in the cinema
            </p>
          </div>

          <div className="border border-stone-800 bg-stone-900 p-6">
            <p className="text-sm text-stone-400">Shows</p>
            <p className="mt-3 text-4xl font-serif text-amber-200">{showCount}</p>
            <p className="mt-2 text-sm text-stone-500">
              Scheduled shows
            </p>
          </div>

          <div className="border border-stone-800 bg-stone-900 p-6">
            <p className="text-sm text-stone-400">Bookings</p>
            <p className="mt-3 text-4xl font-serif text-amber-200">{bookingCount}</p>
            <p className="mt-2 text-sm text-stone-500">
              Total bookings
            </p>
          </div>

        </div>
      </div>
    </StaffLayout >
  );
}

export default StaffDashboardPage;