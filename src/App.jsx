import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar.jsx';
import MovieCard from './components/MovieCard.jsx';
import MovieDetail from './components/MovieDetail.jsx';
import FavouritesList from './components/FavouritesList.jsx';
import { useMovies } from './hooks/useMovies.js';
import './index.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedID, setSelectedID] = useState(null);
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('movie-favourites');
    return saved ? JSON.parse(saved) : [];
  });

  const { movies, loading, error } = useMovies(query);

  // save favourites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('movie-favourites', JSON.stringify(favourites));
  }, [favourites]);

  function handleFavourite(movie) {
    setFavourites(prev => {
      const exists = prev.find(f => f.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter(f => f.imdbID !== movie.imdbID);
      }
      return [...prev, movie];
    });
  }

  function isFavourite(imdbID) {
    return favourites.some(f => f.imdbID === imdbID);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Search</h1>
        <p className="app-subtitle">Search over 500,000 movies</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={setQuery} />

        <FavouritesList
          favourites={favourites}
          onSelect={setSelectedID}
          onRemove={id => setFavourites(prev =>
            prev.filter(f => f.imdbID !== id)
          )}
        />

        {/* results section */}
        {loading && (
          <div className="status-message">
            <div className="spinner" />
            <p>Searching...</p>
          </div>
        )}

        {error && !loading && (
          <div className="status-message error">
            <p>🎬 {error}</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <>
            <p className="results-count">
              {movies.length} result{movies.length !== 1 ? 's' : ''} for
              <strong> "{query}"</strong>
            </p>
            <div className="movies-grid">
              {movies.map(movie => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onSelect={setSelectedID}
                  onFavourite={handleFavourite}
                  isFavourite={isFavourite(movie.imdbID)}
                />
              ))}
            </div>
          </>
        )}

        {!loading && !error && query && movies.length === 0 && (
          <div className="status-message">
            <p>No movies found for "{query}"</p>
          </div>
        )}

        {!query && !loading && (
          <div className="status-message">
            <p>🎬 Search for a movie to get started</p>
          </div>
        )}
      </main>

      {selectedID && (
        <MovieDetail
          imdbID={selectedID}
          onClose={() => setSelectedID(null)}
          onFavourite={handleFavourite}
          isFavourite={isFavourite(selectedID)}
        />
      )}
    </div>
  )
}