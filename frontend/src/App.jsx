import { Routes, Route } from 'react-router-dom';

// Public pages
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';

import CinemaLayout from './components/CinemaLayout';
import StaffLoginPage from './pages/staff/StaffLoginPage';
import StaffDashboardPage from './pages/staff/StaffDashboardPage';
import ProtectedRoute from './components/staff/ProtectedRoute';
import StaffBookingsPage from './pages/staff/StaffBookingsPage';
import StaffMoviesPage from './pages/staff/StaffMoviesPage';
import StaffShowsPage from './pages/staff/StaffShowsPage';
import StaffUsersPage from './pages/staff/StaffUsersPage';

function App() {
  return (
    <Routes>
      {/* Public cinema pages */}
      <Route path="/" element={
        <CinemaLayout>
          <HomePage />
        </CinemaLayout>
      }
      />
      <Route path="/movies/:movieId" element={
        <CinemaLayout>
          <MovieDetailPage />
        </CinemaLayout>
      } />
      {/* Staff pages */}
      <Route path="/staff/login" element={<StaffLoginPage />}
      />
      <Route path="/staff" element={
        <ProtectedRoute>
          <StaffDashboardPage />
        </ProtectedRoute>
      } />
      <Route path="/staff/bookings" element={
        <ProtectedRoute>
          <StaffBookingsPage />
        </ProtectedRoute>
      } />
      <Route path="/staff/movies" element={
        <ProtectedRoute>
          <StaffMoviesPage />
        </ProtectedRoute>
      } />
      <Route path="/staff/shows" element={
        <ProtectedRoute>
          <StaffShowsPage />
        </ProtectedRoute>
      } />
      <Route path="/staff/users" element={
        <ProtectedRoute>
          <StaffUsersPage />
        </ProtectedRoute>
      } />
    </Routes>

  );
}

export default App;