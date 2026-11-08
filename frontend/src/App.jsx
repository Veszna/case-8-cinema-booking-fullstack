import { Routes, Route } from 'react-router-dom';

// application pages
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import CinemaLayout from './components/CinemaLayout';

function App() {
  return (
    <>
      <CinemaLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies/:movieId" element={<MovieDetailPage />} />
        </Routes>
      </CinemaLayout>
    </>
  );

}

export default App;