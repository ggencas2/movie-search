import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  }

  function handleChange(e) {
    setInput(e.target.value);
    // search as you type — debounced in App
    if (e.target.value.trim().length >= 2) {
      onSearch(e.target.value.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search movies..."
          value={input}
          onChange={handleChange}
          autoFocus
        />
        {input && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => { setInput(''); onSearch(''); }}
          >
            ✕
          </button>
        )}
      </div>
      <button type="submit" className="search-btn">Search</button>
    </form>
  )
}