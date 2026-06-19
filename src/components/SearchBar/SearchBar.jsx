import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = ({ large = false }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form className={`search-bar ${large ? 'search-bar--large' : ''}`} onSubmit={handleSearch}>
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="לאן אתם רוצים לטוס?"
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="btn btn-accent search-btn">חפש</button>
    </form>
  );
};

export default SearchBar;
