import { useState } from 'react';
import './Auth.css';

export default function SignUp({ onSwitchPage, onSignUpSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const handleSignUp = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    if (
      name === '' ||
      email === '' ||
      password === '' ||
      confirmPassword === ''
    ) {
      setError('Please fill in all fields!');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address!');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    setSuccessMessage(
      `Account created successfully for ${name}! Welcome!`
    );
    setTimeout(() => {
      onSignUpSuccess(name, email);
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Sign Up</h1>
        <p className="auth-subtitle">Create a new account</p>

        <form onSubmit={handleSignUp}>
          {/* Name Input */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
          {/* Confirm Password Input */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          {/* Error message display */}
          {error && <div className="error-message">{error}</div>}
          {/* Success message display */}
          {successMessage && (
            <div className="success-message">{successMessage}</div>
          )}
          {/* Sign Up Button */}
          <button type="submit" className="auth-btn">
            Sign Up
          </button>
        </form>
        {/* Switch to Login Link */}
        <p className="switch-page">
          Already have an account?{' '}
          {/* onClick event - switches to Login page */}
          <button
            type="button"
            className="switch-link"
            onClick={onSwitchPage}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
