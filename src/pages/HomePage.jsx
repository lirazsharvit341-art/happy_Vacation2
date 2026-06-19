import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar/SearchBar';
import TripCard from '../components/TripCard/TripCard';
import { getRecommendedDestinations, getTrips } from '../lib/api';
import { mapTripCard } from '../lib/formatters';
import './HomePage.css';

const HomePage = () => {
  const [myTrips, setMyTrips] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getTrips(), getRecommendedDestinations()])
      .then(([trips, destinations]) => {
        setMyTrips(trips.map(mapTripCard));
        setRecommended(destinations);
      })
      .catch(err => setError(err.message));
  }, []);

  return (
  <div className="page-wrapper home-page animate-fade-in">

    {/* Hero */}
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80"
          alt="airplane flying above clouds"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>
      <div className="container hero-content">
        <div className="hero-badge badge badge-accent animate-fade-in-up" style={{animationDelay:'0.1s'}}>
          ✈️ תכנן את החופשה המושלמת שלך
        </div>
        <h1 className="hero-title animate-fade-in-up" style={{animationDelay:'0.2s'}}>
          כל חופשה מתחילה<br />
          <span className="hero-title-accent">בחיוך אחד</span>
        </h1>
        <p className="hero-sub animate-fade-in-up" style={{animationDelay:'0.3s'}}>
          חפש יעדים, תכנן מסלולים ושמור את רגעי הקסם שלך — הכל במקום אחד.
        </p>
        <div className="hero-search animate-fade-in-up" style={{animationDelay:'0.4s'}}>
          <SearchBar large />
        </div>
        <div className="hero-stats animate-fade-in-up" style={{animationDelay:'0.5s'}}>
          <div className="hero-stat"><strong>50,000+</strong><span>יעדים</span></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><strong>120+</strong><span>מדינות</span></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><strong>4.9 ⭐</strong><span>דירוג</span></div>
        </div>
      </div>
    </section>

    {/* My Trips */}
    <section className="section container">
      <div className="section-header">
        <h2 className="section-title">✈️ החופשות שלי</h2>
        <Link to="/planner" className="section-link">לכל המסלולים ←</Link>
      </div>
      <div className="trips-grid">
        {myTrips.map(t => <TripCard key={t.tripId} trip={t} />)}
      </div>
      {!myTrips.length && !error && <p className="text-muted">עדיין אין חופשות. הוסף יעד כדי להתחיל.</p>}
      {error && <p className="text-muted">{error}</p>}
    </section>

    {/* Categories */}
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">🗺️ גלה לפי קטגוריה</h2>
        <div className="categories-row">
          {['🏖️ חופים', '🏔️ הרים', '🏛️ תרבות', '🌆 ערים', '🌴 טרופי', '❄️ חורף'].map(cat => (
            <Link to="/search" key={cat} className="category-chip">{cat}</Link>
          ))}
        </div>
      </div>
    </section>

    {/* Recommended */}
    <section className="section container">
      <div className="section-header">
        <h2 className="section-title">🔥 מומלצים עבורך</h2>
        <Link to="/search" className="section-link">לכל היעדים ←</Link>
      </div>
      <div className="trips-grid">
        {recommended.map(t => <TripCard key={t.id} trip={t} />)}
      </div>
    </section>

    {/* CTA Banner */}
    <section className="cta-section container">
      <div className="cta-banner">
        <div className="cta-text">
          <h2>מוכן לתכנן את ההרפתקה הבאה?</h2>
          <p>צור חשבון חינמי ותתחיל לתכנן את חופשת חייך עוד היום.</p>
        </div>
        <div className="cta-actions">
          <Link to="/register" className="btn btn-accent">התחל בחינם 🚀</Link>
          <Link to="/search" className="btn btn-outline" style={{color:'white', borderColor:'white'}}>גלה יעדים</Link>
        </div>
      </div>
    </section>

  </div>
  );
};

export default HomePage;
