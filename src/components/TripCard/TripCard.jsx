import { Link } from 'react-router-dom';
import './TripCard.css';

const TripCard = ({ trip }) => {
  const { id, destination, country, dates, image, rating, price, category } = trip;

  return (
    <Link to={`/destination/${id}`} className="trip-card card">
      <div className="trip-card-image-wrapper">
        <img src={image} alt={destination} className="trip-card-image" />
        <span className="trip-card-category badge badge-accent">{category}</span>
        <div className="trip-card-overlay">
          <span className="trip-card-rating">⭐ {rating}</span>
        </div>
      </div>
      <div className="trip-card-body">
        <h3 className="trip-card-title">{destination}</h3>
        <p className="trip-card-country text-muted">📍 {country}</p>
        {dates && <p className="trip-card-dates text-muted">📅 {dates}</p>}
        <div className="trip-card-footer">
          <span className="trip-card-price">₪{price} <small>/ אדם</small></span>
          <button className="btn btn-accent trip-card-btn">הוסף למסלול ✈️</button>
        </div>
      </div>
    </Link>
  );
};

export default TripCard;
