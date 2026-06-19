import { useEffect, useState } from 'react';
import { createActivity, deleteActivity, getLatestTripWithActivities } from '../lib/api';
import { groupActivities } from '../lib/formatters';
import './PlannerPage.css';

const days = ['יום 1', 'יום 2', 'יום 3', 'יום 4', 'יום 5'];

const PlannerPage = () => {
  const [activeDay, setActiveDay] = useState('יום 1');
  const [trip, setTrip] = useState(null);
  const [activities, setActivities] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({ time: '', title: '', location: '', duration: '', cost: 0, type: '📍' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getLatestTripWithActivities()
      .then(data => {
        setTrip(data);
        setActivities(data ? groupActivities(data.activities) : {});
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const currentActivities = activities[activeDay] || [];
  const dailyCost = currentActivities.reduce((sum, a) => sum + (a.cost || 0), 0);
  const totalCost = Object.values(activities).flat().reduce((sum, a) => sum + (a.cost || 0), 0);

  const handleAddActivity = async () => {
    if (!newActivity.title || !newActivity.time) return;
    try {
      const saved = await createActivity(trip.id, Number(activeDay.replace('יום ', '')), newActivity);
      setActivities({
        ...activities,
        [activeDay]: [...(activities[activeDay] || []), { ...saved, time: saved.time.slice(0, 5) }]
          .sort((a, b) => a.time.localeCompare(b.time)),
      });
      setNewActivity({ time: '', title: '', location: '', duration: '', cost: 0, type: '📍' });
      setShowAddForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRemove = async (id) => {
    try {
      await deleteActivity(id);
      setActivities({
        ...activities,
        [activeDay]: activities[activeDay].filter(a => a.id !== id),
      });
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="page-wrapper container"><p>טוען מסלול...</p></div>;
  if (!trip) return <div className="page-wrapper container"><h1>🗓️ מסלול הטיול שלי</h1><p>{error || 'עדיין אין מסלול. בחר יעד והוסף אותו למסלול.'}</p></div>;

  return (
    <div className="page-wrapper planner-page animate-fade-in">
      <div className="container">
        {/* Header */}
        <div className="planner-header">
          <div>
            <h1 className="planner-title">🗓️ מסלול הטיול שלי</h1>
            <p className="planner-subtitle">
              {trip.destination.destination}, {trip.destination.country}
              {trip.start_date && ` • ${trip.start_date}${trip.end_date ? ` – ${trip.end_date}` : ''}`}
            </p>
          </div>
          <div className="planner-total-cost">
            <span className="cost-label">סה"כ עלות</span>
            <span className="cost-value">₪{totalCost.toLocaleString()}</span>
          </div>
        </div>
        {error && <p className="text-muted">{error}</p>}

        {/* Day Tabs */}
        <div className="day-tabs">
          {days.map(day => (
            <button
              key={day}
              className={`day-tab ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              {day}
              {activities[day] && (
                <span className="day-tab-count">{activities[day].length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="planner-layout">
          <div className="timeline">
            <div className="timeline-header">
              <h2 className="timeline-day-title">{activeDay}</h2>
              <span className="timeline-daily-cost">עלות יומית: ₪{dailyCost}</span>
            </div>

            {currentActivities.length === 0 ? (
              <div className="empty-day">
                <span>📭</span>
                <p>אין פעילויות עדיין ליום זה</p>
              </div>
            ) : (
              <div className="timeline-list">
                {currentActivities.map((act, idx) => (
                  <div key={act.id} className="timeline-item animate-fade-in-up" style={{animationDelay:`${idx*0.08}s`}}>
                    <div className="timeline-time">
                      <span className="time-label">{act.time}</span>
                      <div className="timeline-dot" />
                      {idx < currentActivities.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-card card">
                      <div className="timeline-card-header">
                        <span className="act-type">{act.type}</span>
                        <h3 className="act-title">{act.title}</h3>
                        <button className="act-remove-btn" onClick={() => handleRemove(act.id)}>✕</button>
                      </div>
                      <p className="act-location">📍 {act.location}</p>
                      <div className="act-meta">
                        <span className="act-duration">⏱️ {act.duration}</span>
                        <span className={`act-cost ${act.cost === 0 ? 'free' : ''}`}>
                          {act.cost === 0 ? '✅ חינם' : `💰 ₪${act.cost}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Activity */}
            {!showAddForm ? (
              <button className="add-activity-btn" onClick={() => setShowAddForm(true)}>
                ＋ הוסף פעילות
              </button>
            ) : (
              <div className="add-form card">
                <h3>הוסף פעילות חדשה</h3>
                <div className="add-form-grid">
                  <input type="time" value={newActivity.time} onChange={e => setNewActivity({...newActivity, time: e.target.value})} className="booking-input" />
                  <input placeholder="📍 שם הפעילות" value={newActivity.title} onChange={e => setNewActivity({...newActivity, title: e.target.value})} className="booking-input" />
                  <input placeholder="📌 מיקום" value={newActivity.location} onChange={e => setNewActivity({...newActivity, location: e.target.value})} className="booking-input" />
                  <input placeholder="⏱️ משך זמן" value={newActivity.duration} onChange={e => setNewActivity({...newActivity, duration: e.target.value})} className="booking-input" />
                  <input type="number" placeholder="💰 עלות (₪)" value={newActivity.cost} onChange={e => setNewActivity({...newActivity, cost: +e.target.value})} className="booking-input" />
                  <input placeholder="📣 אייקון (🏯🍜🛍️...)" value={newActivity.type} onChange={e => setNewActivity({...newActivity, type: e.target.value})} className="booking-input" />
                </div>
                <div className="add-form-actions">
                  <button className="btn btn-accent" onClick={handleAddActivity}>שמור</button>
                  <button className="btn btn-outline" onClick={() => setShowAddForm(false)}>ביטול</button>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="planner-sidebar">
            <div className="summary-card card">
              <h3 className="summary-title">📊 סיכום הטיול</h3>
              {days.map(day => (
                <div key={day} className="summary-row">
                  <span className="summary-day">{day}</span>
                  <span className="summary-count">{(activities[day] || []).length} פעילויות</span>
                  <span className="summary-cost">₪{(activities[day] || []).reduce((s,a)=>s+(a.cost||0),0)}</span>
                </div>
              ))}
              <div className="summary-total">
                <span>סה"כ</span>
                <span>₪{totalCost.toLocaleString()}</span>
              </div>
            </div>

            <div className="tips-card card">
              <h3 className="tips-title">💡 טיפים לטיול</h3>
              <ul className="tips-list">
                <li>📱 הורד מפות אופליין לפני הטיסה</li>
                <li>🪙 קנה כרטיס IC לתחבורה</li>
                <li>🍱 נסה קונביני יפני — מעולה!</li>
                <li>👟 לבש נעליים נוחות לרחובות</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PlannerPage;
