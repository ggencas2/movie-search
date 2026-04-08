export default function MovieCard({ movie, onSelect, onFavourite, isFavourite }) {
  const poster = movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x445?text=No+Poster';

  return (
    <div className="movie-card" onClick={() => onSelect(movie.imdbID)}>
      <div className="movie-poster-wrapper">
        <img
          src={poster}
          alt={`${movie.Title} poster`}
          className="movie-poster"
          loading="lazy"
        />
        <button
          className={`fav-btn ${isFavourite ? 'active' : ''}`}
          onClick={e => {
            e.stopPropagation(); // prevent card click
            onFavourite(movie);
          }}
          title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          {isFavourite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <span className="movie-year">{movie.Year}</span>
      </div>
    </div>
  )
}