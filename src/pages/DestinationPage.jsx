import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createTrip, getDestination } from '../lib/api';
import './DestinationPage.css';

const DestinationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dest, setDest] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getDestination(id)
      .then(setDest)
      .catch(err => setMessage(err.message));
  }, [id]);

  const handleAddTrip = async () => {
    try {
      await createTrip({ destinationId: dest.id, startDate, endDate, travelers });
      navigate('/planner');
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (!dest) return <div className="page-wrapper container"><p>{message || 'טוען יעד...'}</p></div>;

  return (
    <div className="page-wrapper dest-page animate-fade-in">
      {/* Hero */}
      <div className="dest-hero">
        <img src={dest.gallery[activeImg] || dest.image} alt={dest.destination} className="dest-hero-img" />
        <div className="dest-hero-overlay" />
        <button className="dest-back-btn" onClick={() => navigate(-1)}>← חזור</button>
        <div className="dest-hero-info">
          <span className="badge badge-accent">{dest.category}</span>
          <h1 className="dest-hero-title">{dest.destination}</h1>
          <p className="dest-hero-country">📍 {dest.country}</p>
        </div>
      </div>

      {/* Gallery Thumbs */}
      <div className="container dest-gallery">
        {dest.gallery.map((img, i) => (
          <button key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
            <img src={img} alt="" />
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="container dest-layout">
        <div className="dest-main">
          <div className="dest-stats-row">
            <div className="dest-stat"><span className="stat-icon">⭐</span><strong>{dest.rating}</strong><small>דירוג</small></div>
            <div className="dest-stat"><span className="stat-icon">💰</span><strong>₪{dest.price.toLocaleString()}</strong><small>לאדם</small></div>
            <div className="dest-stat"><span className="stat-icon">🌍</span><strong>{dest.country}</strong><small>מדינה</small></div>
          </div>
          <section className="dest-section">
            <h2 className="dest-section-title">על היעד</h2>
            <p className="dest-description">{dest.description}</p>
          </section>
          <section className="dest-section">
            <h2 className="dest-section-title">אטרקציות מובילות</h2>
            <ul className="highlights-list">
              {dest.highlights.map((h, i) => <li key={i} className="highlight-item">{h}</li>)}
            </ul>
          </section>
        </div>

        {/* Booking Card */}
        <aside className="dest-booking-card card">
          <div className="booking-price">
            <span>₪{dest.price.toLocaleString()}</span>
            <small>/ לאדם</small>
          </div>
          <div className="booking-form">
            <label className="booking-label">📅 תאריך יציאה</label>
            <input type="date" className="booking-input" value={startDate} onChange={e => setStartDate(e.target.value)} />
            <label className="booking-label">📅 תאריך חזרה</label>
            <input type="date" className="booking-input" value={endDate} onChange={e => setEndDate(e.target.value)} />
            <label className="booking-label">👥 מספר נוסעים</label>
            <select className="booking-input" value={travelers} onChange={e => setTravelers(Number(e.target.value))}>
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} נוסעים</option>)}
            </select>
          </div>
          <button className="btn btn-accent" onClick={handleAddTrip} style={{width:'100%', justifyContent:'center', marginTop:'16px'}}>
            ✈️ הוסף למסלול
          </button>
          <button className="btn btn-outline" style={{width:'100%', justifyContent:'center', marginTop:'8px'}}>
            🔖 שמור לרשימה
          </button>
          {message && <p className="text-muted">{message}</p>}
        </aside>
      </div>
    </div>
  );
};

export default DestinationPage;
