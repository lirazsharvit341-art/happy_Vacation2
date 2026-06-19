import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import BottomNav from './components/Navbar/BottomNav';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import DestinationPage from './pages/DestinationPage';
import SearchPage from './pages/SearchPage';
import PlannerPage from './pages/PlannerPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destination/:id" element={<DestinationPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
        <Footer />
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
