import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProfile, signOut, updateProfile } from '../lib/api';
import { useAuth } from '../context/useAuth';
import './AuthPage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [fullName, setFullName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user || user.is_anonymous) return;
    getProfile().then(profile => setFullName(profile?.full_name || '')).catch(error => setMessage(error.message));
  }, [user]);

  const handleSave = async () => {
    try {
      await updateProfile(fullName);
      setMessage('הפרופיל נשמר');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) return <div className="page-wrapper container"><p>טוען...</p></div>;

  if (!user || user.is_anonymous) {
    return (
      <div className="page-wrapper auth-page">
        <div className="auth-card card">
          <h1>הפרופיל שלי</h1>
          <p>כדי לשמור טיולים מכל מכשיר, יש להתחבר או להירשם.</p>
          <Link className="btn btn-accent" to="/login">התחברות</Link>
          <Link className="btn btn-outline" to="/register">הרשמה</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper auth-page">
      <div className="auth-card card">
        <h1>הפרופיל שלי</h1>
        <p className="text-muted">{user.email}</p>
        <input className="booking-input" placeholder="שם מלא" value={fullName}
          onChange={event => setFullName(event.target.value)} />
        <button className="btn btn-accent" onClick={handleSave}>שמור פרופיל</button>
        <button className="btn btn-outline" onClick={handleSignOut}>התנתק</button>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default ProfilePage;
