import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { user } = useAuth();
  const hasAccount = user && !user.is_anonymous;

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">Happy Vacation</span>
        </Link>
        <div className="navbar-links hide-mobile">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>בית</Link>
          <Link to="/search" className={`nav-link ${location.pathname === '/search' ? 'active' : ''}`}>חיפוש</Link>
          <Link to="/planner" className={`nav-link ${location.pathname === '/planner' ? 'active' : ''}`}>תכנון</Link>
          <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>פרופיל</Link>
        </div>
        <div className="navbar-actions hide-mobile">
          {hasAccount ? (
            <Link to="/profile" className="btn btn-accent" style={{padding:'8px 20px', fontSize:'14px'}}>החשבון שלי</Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" style={{padding:'8px 20px', fontSize:'14px'}}>התחברות</Link>
              <Link to="/register" className="btn btn-accent" style={{padding:'8px 20px', fontSize:'14px'}}>הרשמה</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
