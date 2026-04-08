import { useState, useEffect } from 'react';

const API_KEY = 'd1448730';

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // don't fetch if query is empty or too short
    if (!query || query.trim().length < 2) {
      setMovies([]);
      return;
    }

    const controller = new AbortController();

    async function fetchMovies() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`,
          { signal: controller.signal }
        );
        const data = await res.json();

        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to fetch movies.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();

    // cleanup — cancel previous request if query changes
    return () => controller.abort();
  }, [query]);

  return { movies, loading, error };
}

export async function fetchMovieDetail(imdbID) {
  const res = await fetch(
    `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`
  );
  return res.json();
}