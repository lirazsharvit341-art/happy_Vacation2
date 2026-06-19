import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import TripCard from '../components/TripCard/TripCard';
import SearchBar from '../components/SearchBar/SearchBar';
import { getDestinations } from '../lib/api';
import './SearchPage.css';

const filters = ['הכל', 'אסיה', 'אירופה', 'אמריקה', 'מזרח תיכון', 'אוקיינוס'];
const sortOptions = ['מומלץ', 'מחיר: נמוך לגבוה', 'מחיר: גבוה לנמוך', 'דירוג'];

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeFilter, setActiveFilter] = useState('הכל');
  const [sortBy, setSortBy] = useState('מומלץ');
  const [priceRange, setPriceRange] = useState(10000);
  const [allDestinations, setAllDestinations] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getDestinations()
      .then(setAllDestinations)
      .catch(err => setError(err.message));
  }, []);

  let results = allDestinations.filter(d => {
    const matchQuery = !query || d.destination.includes(query) || d.country.includes(query);
    const matchFilter = activeFilter === 'הכל' || d.category.includes(activeFilter);
    const matchPrice = d.price <= priceRange;
    return matchQuery && matchFilter && matchPrice;
  });

  if (sortBy === 'מחיר: נמוך לגבוה') results = [...results].sort((a,b) => a.price - b.price);
  if (sortBy === 'מחיר: גבוה לנמוך') results = [...results].sort((a,b) => b.price - a.price);
  if (sortBy === 'דירוג') results = [...results].sort((a,b) => b.rating - a.rating);

  return (
    <div className="page-wrapper search-page animate-fade-in">
      <div className="search-page-header">
        <div className="container">
          <h1 className="search-page-title">
            {query ? `תוצאות עבור: "${query}"` : '🔍 חפש יעדים'}
          </h1>
          <div className="search-page-bar">
            <SearchBar large />
          </div>
        </div>
      </div>

      <div className="container search-layout">
        {/* Sidebar Filters */}
        <aside className="search-sidebar">
          <div className="filter-box">
            <h3 className="filter-title">🌍 אזור</h3>
            <div className="filter-chips">
              {filters.map(f => (
                <button
                  key={f}
                  className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-box">
            <h3 className="filter-title">💰 תקציב מקסימלי</h3>
            <input
              type="range"
              min="1000"
              max="10000"
              step="500"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-label">עד ₪{priceRange.toLocaleString()}</div>
          </div>

          <div className="filter-box">
            <h3 className="filter-title">↕️ מיון לפי</h3>
            <div className="sort-options">
              {sortOptions.map(s => (
                <button
                  key={s}
                  className={`sort-btn ${sortBy === s ? 'active' : ''}`}
                  onClick={() => setSortBy(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <main className="search-results">
          <div className="results-info">
            <span className="results-count">{results.length} יעדים נמצאו</span>
          </div>
          {error && <p className="text-muted">{error}</p>}
          {results.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🔭</span>
              <h3>לא נמצאו יעדים</h3>
              <p>נסה לשנות את הסינון או לחפש מילה אחרת</p>
            </div>
          ) : (
            <div className="results-grid">
              {results.map(t => <TripCard key={t.id} trip={t} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchPage;
