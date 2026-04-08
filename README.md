# Movie Search App

A full-featured movie search app built with React, powered by the OMDB API.
Search over 500,000 movies, view full details, and save your favourites.

## Live Demo
[View it live](https://ggencas2.github.io/movie-search)

## Screenshot
![Movie Search App screenshot](screenshot.png)

## Features
- Search over 500,000 movies in real time as you type
- Movie grid with posters, titles, and release years
- Click any movie to open a full detail modal — plot, cast, director, rating, awards
- Add and remove favourites with a heart button
- Favourites persist across page refreshes via localStorage
- Favourites sidebar shows all saved movies with quick access
- Click outside the detail modal to close it
- Loading spinner while fetching results
- Error messages for failed searches or API errors
- Empty and no-results states handled gracefully
- Responsive grid — adapts from 2 columns on mobile to 6+ on wide screens

## Tech stack
- React 18 — function components, useState, useEffect, custom hooks
- Vite — development server and build tool
- OMDB API — free movie database with 500,000+ titles
- CSS3 — dark theme, CSS Grid, overlay modal, spinner animation

## What I learned building this
- Custom hooks — `useMovies` extracts all fetch logic into a reusable hook,
  keeping `App.jsx` clean and any component able to use it
- `AbortController` to cancel stale API requests — prevents race conditions
  where a slower earlier request overwrites a faster later one
- `encodeURIComponent` to safely encode search queries with spaces and
  special characters in URLs
- `useEffect` with `[favourites]` dependency to sync state to localStorage
  automatically on every change
- Lazy state initialisation — reading localStorage inside a function passed
  to `useState` so it only runs once on mount, not on every render
- `Array.some()` to check if a movie is already favourited
- `e.stopPropagation()` in nested click handlers — favourite button doesn't
  trigger the card's click handler, close button doesn't trigger the overlay
- `loading="lazy"` on images for better performance with large grids
- Multiple conditional render states — loading, error, results, empty, no query
- CSS `@keyframes` spinner animation

## Challenges
- Race condition when typing quickly — an earlier slow request arriving after
  a faster later one would show wrong results. Fixed with `AbortController`
  which cancels the previous request whenever the query changes
- Favourite button triggering card click — fixed with `e.stopPropagation()`
  to stop the click bubbling up to the parent card element
- OMDB returns `'N/A'` for missing posters instead of null —
  handled with `movie.Poster !== 'N/A' ? movie.Poster : placeholder`
- Click outside modal to close — outer overlay has `onClick={onClose}`,
  inner card has `onClick={e => e.stopPropagation()}` to prevent closing
  when clicking inside the card

## Architecture
```
App.jsx                 ← owns all state (query, selectedID, favourites)
├── SearchBar           ← controlled input, fires onSearch on change
├── FavouritesList      ← reads favourites array, click to open detail
├── MovieCard           ← displays poster, title, year, favourite toggle
│   └── (grid of cards from movies array)
└── MovieDetail         ← fetches full detail by imdbID, overlay modal

hooks/
└── useMovies.js        ← custom hook: fetches search results by query
                           also exports fetchMovieDetail for detail view
```

## API
This app uses the [OMDB API](https://www.omdbapi.com/) — free tier, no credit card required.
Get your free API key at omdbapi.com and add it to `src/hooks/useMovies.js`.

## How to run it locally
1. Clone the repo:
   ```bash
   git clone https://github.com/ggencas2/movie-search.git
   ```
2. Install dependencies:
   ```bash
   cd movie-search
   npm install
   ```
3. Add your OMDB API key in `src/hooks/useMovies.js`:
   ```js
   const API_KEY = 'your_api_key_here';
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`
