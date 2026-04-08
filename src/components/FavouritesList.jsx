export default function FavouritesList({ favourites, onSelect, onRemove }) {
  if (favourites.length === 0) return null;

  return (
    <div className="favourites-section">
      <h2 className="section-title">
        ❤️ Favourites
        <span className="fav-count">{favourites.length}</span>
      </h2>
      <div className="favourites-list">
        {favourites.map(movie => (
          <div
            key={movie.imdbID}
            className="fav-item"
            onClick={() => onSelect(movie.imdbID)}
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : ''}
              alt={movie.Title}
              className="fav-poster"
            />
            <div className="fav-info">
              <p className="fav-title">{movie.Title}</p>
              <p className="fav-year">{movie.Year}</p>
            </div>
            <button
              className="fav-remove"
              onClick={e => { e.stopPropagation(); onRemove(movie.imdbID); }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}