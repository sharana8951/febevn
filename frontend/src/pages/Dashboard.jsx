import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { removeToken } from '../utils/auth';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';

const Dashboard = ({ setIsAuthenticated }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setError('Please enter a movie title');
      return;
    }

    setLoading(true);
    setError('');
    setMovies([]);

    try {
      const response = await api.get(`/movies/search?title=${encodeURIComponent(searchQuery)}`);
      setMovies(response.data.data || []);
      if (response.data.data.length === 0) {
        setError('No movies found. Try a different search term.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to search movies');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      removeToken();
      setIsAuthenticated(false);
      navigate('/login');
    }
  };

  const handleMovieClick = async (imdbID) => {
    try {
      const response = await api.get(`/movies/${imdbID}`);
      setSelectedMovie(response.data.data);
    } catch (err) {
      setError('Failed to load movie details');
    }
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-logo">NETFLIX</h1>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <LoadingSpinner />
        ) : movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={() => handleMovieClick(movie.imdbID)}
              />
            ))}
          </div>
        ) : !loading && searchQuery ? (
          <div className="empty-state">
            <p>No movies found. Try searching for a movie title.</p>
          </div>
        ) : (
          <div className="empty-state">
            <h2>Welcome to Netflix Clone</h2>
            <p>Search for your favorite movies using the search bar above.</p>
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
};

export default Dashboard;
