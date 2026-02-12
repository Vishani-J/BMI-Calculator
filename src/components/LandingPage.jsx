import './LandingPage.css';

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-container">
      <div className="landing-content">
        {/* Main Title */}
        <div className="landing-title">
          <h1 className="bmi-text">BMI</h1>
          <h2 className="calculator-text">Calculator</h2>
        </div>

        {/* Description */}
        <div className="landing-description">
          <p>
            Welcome to BMI Calculator, your personal tool for tracking your 
            Body Mass Index (BMI) and monitoring your health.
          </p>
        </div>

        {/* Features */}
        <div className="features-section">
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <span className="feature-text">Calculate BMI</span>
          </div>
        </div>

        {/* Start Button */}
        <button className="start-btn" onClick={onGetStarted}>
          START
        </button>
      </div>
    </div>
  );
}
