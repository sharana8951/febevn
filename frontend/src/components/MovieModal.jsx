import './MovieModal.css';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <div className="modal-body">
          <div className="modal-poster">
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={movie.Title} />
            ) : (
              <div className="no-poster-large">No Image Available</div>
            )}
          </div>
          <div className="modal-details">
            <h1 className="modal-title">{movie.Title}</h1>
            <div className="modal-meta">
              {movie.Year && <span className="meta-item">Year: {movie.Year}</span>}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="meta-item">Runtime: {movie.Runtime}</span>
              )}
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="meta-item">Rated: {movie.Rated}</span>
              )}
            </div>
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="rating">
                <span className="rating-label">IMDB Rating:</span>
                <span className="rating-value">{movie.imdbRating}/10</span>
              </div>
            )}
            {movie.Genre && movie.Genre !== 'N/A' && (
              <div className="genre">
                <strong>Genre:</strong> {movie.Genre}
              </div>
            )}
            {movie.Director && movie.Director !== 'N/A' && (
              <div className="director">
                <strong>Director:</strong> {movie.Director}
              </div>
            )}
            {movie.Actors && movie.Actors !== 'N/A' && (
              <div className="actors">
                <strong>Actors:</strong> {movie.Actors}
              </div>
            )}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className="plot">
                <strong>Plot:</strong>
                <p>{movie.Plot}</p>
              </div>
            )}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className="awards">
                <strong>Awards:</strong> {movie.Awards}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
