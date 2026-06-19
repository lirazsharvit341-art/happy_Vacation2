import { Link, useLocation } from 'react-router-dom';
import './BottomNav.css';

const navItems = [
  { path: '/',        icon: '🏠', label: 'בית' },
  { path: '/search',  icon: '🔍', label: 'חיפוש' },
  { path: '/planner', icon: '🗓️', label: 'תכנון' },
  { path: '/profile', icon: '👤', label: 'פרופיל' },
];

const BottomNav = () => {
  const location = useLocation();
  return (
    <nav className="bottom-nav hide-desktop">
      {navItems.map(item => (
        <Link
          key={item.path}
          to={item.path}
          className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
        >
          <span className="bottom-nav-icon">{item.icon}</span>
          <span className="bottom-nav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default BottomNav;
