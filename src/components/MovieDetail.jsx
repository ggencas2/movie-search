import { useState, useEffect } from 'react';
import { fetchMovieDetail } from '../hooks/useMovies.js';

export default function MovieDetail({ imdbID, onClose, onFavourite, isFavourite }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchMovieDetail(imdbID);
      setMovie(data);
      setLoading(false);
    }
    load();
  }, [imdbID]); // re-fetch when imdbID changes

  if (loading) return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-card">
        <p className="loading-text">Loading...</p>
      </div>
    </div>
  );

  if (!movie) return null;

  const poster = movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x445?text=No+Poster';

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-card" onClick={e => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose}>✕</button>

        <div className="detail-content">
          <img src={poster} alt={movie.Title} className="detail-poster" />

          <div className="detail-info">
            <div className="detail-header">
              <h2>{movie.Title}</h2>
              <button
                className={`fav-btn large ${isFavourite ? 'active' : ''}`}
                onClick={() => onFavourite(movie)}
              >
                {isFavourite ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="detail-meta">
              <span className="badge">{movie.Year}</span>
              <span className="badge">{movie.Runtime}</span>
              <span className="badge">{movie.Rated}</span>
              <span className="badge rating">⭐ {movie.imdbRating}</span>
            </div>

            <p className="detail-genre">{movie.Genre}</p>
            <p className="detail-plot">{movie.Plot}</p>

            <div className="detail-credits">
              <p><strong>Director:</strong> {movie.Director}</p>
              <p><strong>Cast:</strong> {movie.Actors}</p>
              <p><strong>Awards:</strong> {movie.Awards}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}