import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signIn, signUp } from '../lib/api';
import './AuthPage.css';

const AuthPage = ({ mode }) => {
  const navigate = useNavigate();
  const isLogin = mode === 'login';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = isLogin
        ? await signIn(form.email, form.password)
        : await signUp(form.email, form.password, form.name);

      if (!isLogin && !result.session) {
        setMessage('נשלח אליך מייל אישור. לאחר האישור אפשר להתחבר.');
      } else {
        navigate('/profile');
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper auth-page">
      <form className="auth-card card" onSubmit={handleSubmit}>
        <h1>{isLogin ? 'התחברות' : 'יצירת חשבון'}</h1>
        <p className="text-muted">{isLogin ? 'ברוך שובך' : 'שמור את הטיולים שלך מכל מכשיר'}</p>
        {!isLogin && (
          <input className="booking-input" placeholder="שם מלא" value={form.name}
            onChange={event => setForm({ ...form, name: event.target.value })} required />
        )}
        <input className="booking-input" type="email" placeholder="אימייל" value={form.email}
          onChange={event => setForm({ ...form, email: event.target.value })} required />
        <input className="booking-input" type="password" placeholder="סיסמה (לפחות 6 תווים)"
          minLength="6" value={form.password}
          onChange={event => setForm({ ...form, password: event.target.value })} required />
        <button className="btn btn-accent" disabled={loading}>
          {loading ? 'טוען...' : isLogin ? 'התחבר' : 'הרשם'}
        </button>
        {message && <p className="auth-message">{message}</p>}
        <Link to={isLogin ? '/register' : '/login'} className="text-primary">
          {isLogin ? 'אין לך חשבון? הרשמה' : 'כבר יש לך חשבון? התחברות'}
        </Link>
      </form>
    </div>
  );
};

export default AuthPage;
