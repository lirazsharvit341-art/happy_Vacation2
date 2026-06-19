import './Footer.css';

const Footer = () => (
  <footer className="footer hide-mobile">
    <div className="container footer-inner">
      <div className="footer-brand">
        <span className="footer-logo">✈️ Happy Vacation</span>
        <p className="footer-tagline">תכנן את חופשת חייך — בקלות, בכיף, בחיוך.</p>
      </div>
      <div className="footer-links">
        <div className="footer-col">
          <h4>אפליקציה</h4>
          <a href="#">בית</a>
          <a href="#">חיפוש יעדים</a>
          <a href="#">תכנון מסלול</a>
        </div>
        <div className="footer-col">
          <h4>חשבון</h4>
          <a href="#">פרופיל</a>
          <a href="#">הגדרות</a>
          <a href="#">התנתקות</a>
        </div>
        <div className="footer-col">
          <h4>עזרה</h4>
          <a href="#">צור קשר</a>
          <a href="#">מדיניות פרטיות</a>
          <a href="#">תנאי שימוש</a>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2025 Happy Vacation. כל הזכויות שמורות.</p>
    </div>
  </footer>
);

export default Footer;
