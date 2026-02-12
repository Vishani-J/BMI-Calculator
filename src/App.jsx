import { useState } from 'react';
import BMICalculator from './components/BMICalculator';
import Login from './components/Login';
import SignUp from './components/SignUp';
import LandingPage from './components/LandingPage';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const handleSwitchAuth = () => {
    if (currentPage === 'login') {
      setCurrentPage('signup');
    } else {
      setCurrentPage('login');
    }
  };
  const handleLoginSuccess = (emailOrUsername) => {
    setIsLoggedIn(true);
    setUserInfo({ emailOrUsername, type: 'login' });
    setCurrentPage('bmi');
  };
  const handleSignUpSuccess = (name, email) => {
    setIsLoggedIn(true);
    setUserInfo({ name, email, type: 'signup' });
    setCurrentPage('bmi');
  };
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(null);
    setCurrentPage('menu');
  };
  return (
    <div className="app">
      {/* Landing Page */}
      {currentPage === 'landing' && (
        <LandingPage onGetStarted={() => setCurrentPage('menu')} />
      )}

      {/* Menu Page - Shows navigation options */}
      {currentPage === 'menu' && (
        <div className="menu-container">
          <div className="menu-card">
            <h1>Welcome to My App</h1>
            <p className="menu-subtitle">
              {isLoggedIn ? 'You are logged in!' : 'Choose an option below'}
            </p>

            <div className="menu-buttons">
              {/* BMI Calculator Button */}
              <button
                className="menu-btn bmi-btn"
                onClick={() => setCurrentPage('bmi')}
              >
                <span className="btn-icon">📊</span>
                <span className="btn-title">BMI Calculator</span>
                <span className="btn-desc">Calculate your BMI</span>
              </button>
              {/* Login/Logout Button */}
              {!isLoggedIn ? (
                <button
                  className="menu-btn auth-btn"
                  onClick={() => setCurrentPage('login')}
                >
                  <span className="btn-icon">🔐</span>
                  <span className="btn-title">Login</span>
                  <span className="btn-desc">Sign in to your account</span>
                </button>
              ) : (
                <button className="menu-btn logout-btn" onClick={handleLogout}>
                  <span className="btn-icon">🚪</span>
                  <span className="btn-title">Logout</span>
                  <span className="btn-desc">Sign out of your account</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {/* BMI Calculator Page */}
      {currentPage === 'bmi' && (
        <div className="page-wrapper">
          <button className="back-btn" onClick={() => setCurrentPage('menu')}>
            ← Back to Menu
          </button>
          <BMICalculator userInfo={userInfo} />
        </div>
      )}
      {/* Login Page */}
      {currentPage === 'login' && (
        <div className="page-wrapper">
          <button className="back-btn" onClick={() => setCurrentPage('menu')}>
            ← Back to Menu
          </button>
          <Login onSwitchPage={handleSwitchAuth} onLoginSuccess={handleLoginSuccess} />
        </div>
      )}
      {/* Sign Up Page */}
      {currentPage === 'signup' && (
        <div className="page-wrapper">
          <button className="back-btn" onClick={() => setCurrentPage('menu')}>
            ← Back to Menu
          </button>
          <SignUp onSwitchPage={handleSwitchAuth} onSignUpSuccess={handleSignUpSuccess} />
        </div>
      )}
    </div>
  );
}
