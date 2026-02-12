import { useState } from 'react';
import './Auth.css';

export default function Login({ onSwitchPage, onLoginSuccess }) {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    if (emailOrUsername === '' || password === '') {
      setError('Please enter both email/username and password!');
      return;
    }
    setSuccessMessage(`Welcome back! ${emailOrUsername}`);
    setTimeout(() => {
      onLoginSuccess(emailOrUsername);
    }, 1000);
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>
        <p className="auth-subtitle">Welcome back!</p>
        <form onSubmit={handleLogin}>
          {/* Email / Username Input */}
          <div className="form-group">
            <label htmlFor="emailOrUsername">Email / Username</label>
            <input
              id="emailOrUsername"
              type="text"
              placeholder="Enter your email or username"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
            />
          </div>
          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {/* Error message display */}
          {error && <div className="error-message">{error}</div>}
          {/* Success message display */}
          {successMessage && (
            <div className="success-message">{successMessage}</div>
          )}
          {/* Login Button */}
          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>
        {/* Switch to Sign Up Link */}
        <p className="switch-page">
          Don't have an account?{' '}
          {/* onClick event - switches to Sign Up page */}
          <button
            type="button"
            className="switch-link"
            onClick={onSwitchPage}
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}
