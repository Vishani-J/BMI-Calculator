import React from 'react';
import { useState } from 'react';
import './BMICalculator.css';

export default function BMICalculator({ userInfo }) {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [bmi, setBmi] = useState(null);
  const [bmiType, setBmiType] = useState('');
  const [error, setError] = useState('');

  const calculateBMI = () => {
    setError('');
    setBmi(null);
    setBmiType('');

    if (height === '' || weight === '') {
      setError('Please enter both height and weight!');
      return;
    }

    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (heightNum <= 0 || weightNum <= 0) {
      setError('Height and weight must be greater than 0!');
      return;
    }

    let heightInCm = heightNum;
    if (heightUnit === 'm') {
      heightInCm = heightNum * 100;
    }

    let weightInKg = weightNum;
    if (weightUnit === 'lbs') {
      weightInKg = weightNum / 2.205;
    }

    const heightInMeters = heightInCm / 100;
    const bmiValue = weightInKg / (heightInMeters * heightInMeters);
    const roundedBMI = bmiValue.toFixed(2);
    setBmi(roundedBMI);

    if (bmiValue < 18.5) {
      setBmiType('Underweight');
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      setBmiType('Normal');
    } else if (bmiValue >= 25 && bmiValue < 30) {
      setBmiType('Overweight');
    } else {
      setBmiType('Obese');
    }
  };

  const resetForm = () => {
    setGender('male');
    setAge('');
    setHeight('');
    setWeight('');
    setHeightUnit('cm');
    setWeightUnit('kg');
    setBmi(null);
    setBmiType('');
    setError('');
  };

  const userName = userInfo?.name || userInfo?.emailOrUsername || 'User';
  return (
    <div className="bmi-container">
      <div className="bmi-card">
        <div className="bmi-header">
          <h1>Hi {userName}!</h1>
        </div>

        <div className="gender-section">
          <div
            className={`gender-option ${gender === 'male' ? 'active' : ''}`}
            onClick={() => setGender('male')}
          >
            <div className="gender-avatar male-avatar">👨</div>
            <span>Male</span>
          </div>
          <div
            className={`gender-option ${gender === 'female' ? 'active' : ''}`}
            onClick={() => setGender('female')}
          >
            <div className="gender-avatar female-avatar">👩</div>
            <span>Female</span>
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="input-group-with-unit">
          <div className="input-section">
            <label htmlFor="weight">Weight</label>
            <input
              id="weight"
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div className="unit-dropdown">
            <select
              value={weightUnit}
              onChange={(e) => setWeightUnit(e.target.value)}
            >
              <option value="kg">Kg</option>
              <option value="lbs">Lbs</option>
            </select>
          </div>
        </div>

        <div className="input-group-with-unit">
          <div className="input-section">
            <label htmlFor="height">Height</label>
            <input
              id="height"
              type="number"
              placeholder="Enter height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div className="unit-dropdown">
            <select
              value={heightUnit}
              onChange={(e) => setHeightUnit(e.target.value)}
            >
              <option value="cm">Cm</option>
              <option value="m">M</option>
            </select>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="button-group">
          <button className="calculate-btn" onClick={calculateBMI}>
            Calculate your BMI
          </button>
          <button className="reset-btn" onClick={resetForm}>
            Reset
          </button>
        </div>

        {bmi !== null && (
          <div className="result-section">
            <div className={`result-card ${bmiType.toLowerCase()}`}>
              <div className="bmi-value">
                <span className="label">Your BMI:</span>
                <span className="value">{bmi}</span>
              </div>
              <div className="bmi-type">
                <span className="label">Category:</span>
                <span className={`type ${bmiType.toLowerCase()}`}>
                  {bmiType}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
