// HomePage.js
import React from 'react';
import './HomePage.css';
import fast from './photos/lightning.png';
import safe from './photos/security.png';
import chart from './photos/chart.png';
import accuracy from './photos/accuracy.png';
import cap from './photos/grad-cap.png';
import brain from './photos/brain (4).png';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h2>Predict Scholarship Eligibility <br /> with <span>Machine Learning</span></h2>
        <p>An automated, unbiased system that analyzes student data using advanced ML algorithms to predict scholarship eligibility instantly and accurately.</p>
        <button onClick={() => navigate('/eligibility')}>Check Your Eligibility 🌐</button>
      </div>

      {/* Key Features */}
      <div className="section">
        <h4>Key Features</h4>
        <div className="grid">
          <div className="card" style={{background: "linear-gradient(135deg, #08e81b, #034502)"}}>
            <img src={fast} alt='Instant' />
            <h6>Instant Prediction</h6>
            <p>Get real-time eligibility results in seconds using our trained Random Forest model</p>
          </div>
          <div className="card" style={{background: "linear-gradient(135deg, #e808b4, #350542)"}}>
            <img src={safe} alt='Unbiased' />
            <h6>Unbiased Evaluation</h6>
            <p>Eliminate human bias with data-driven decisions based on objective criteria</p>
          </div>
          <div className="card" style={{background: "linear-gradient(135deg, #f70606, #450202)"}}>
            <img src={chart} alt='Visual' />
            <h6>Visual Analysis</h6>
            <p>View detailed graphs comparing your performance with eligibility standards</p>
          </div>
          <div className="card" style={{background: "linear-gradient(135deg, #e8d908, #be6f06)"}}>
            <img src={accuracy} alt='Accuracy' />
            <h6>94.5% Accuracy</h6>
            <p>Our model achieves 94.5% accuracy on test data with high precision and recall</p>
          </div>
          <div className="card"style={{background: "linear-gradient(135deg, #0810e8, #020445)"}}>
            <img src={brain} alt='Smart' />
            <h6>Smart Recommendations</h6>
            <p>Receive personalized suggestions to improve your scholarship chances</p>
          </div>
          <div className="card" style={{background: "linear-gradient(135deg, #ff3907, #f77707)"}}>
            <img src={cap} alt='Comprehensive' />
            <h6>Comprehensive Analysis</h6>
            <p>Evaluation based on academic, financial, and performance factors</p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="section">
        <h4>How It Works</h4>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h6>Enter Your Details</h6>
            <p>Fill out a simple form with your academic, financial, and personal information</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h6>ML Analysis</h6>
            <p>Our Random Forest model processes your data and predicts eligibility</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h6>Get Results</h6>
            <p>View your eligibility status, probability score, and visual analytics</p>
          </div>
        </div>
      </div>
    </>
  );
}