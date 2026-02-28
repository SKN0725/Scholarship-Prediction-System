// About.js
import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">

      {/* About the Project */}
      <div className="about-card">
        <h2>About the Project</h2>
        <p className="subtitle">Machine Learning Based Classification System for Predicting Student Scholarship Eligibility</p>
        <p>Scholarships play a crucial role in supporting deserving students by reducing their financial burden and encouraging academic excellence. However, traditional scholarship selection processes are often manual, time-consuming, and prone to human bias.</p>
        <p>This project proposes a <strong>Machine Learning-based system</strong> that automatically predicts whether a student is eligible for a scholarship based on academic, financial, and personal attributes. The system provides graphical analysis comparing student performance with expected eligibility standards.</p>
      </div>

      {/* Project Objectives */}
      <div className="about-card">
        <h2><span className="icon">🎯</span> Project Objectives</h2>
        <ol className="objectives-list">
          <li>Develop a Machine Learning model for predicting scholarship eligibility</li>
          <li>Automate the scholarship evaluation process</li>
          <li>Reduce human bias and manual effort</li>
          <li>Provide quick and accurate eligibility results</li>
          <li>Visualize student performance using graphical representations</li>
          <li>Help institutions make data-driven decisions</li>
        </ol>
      </div>

      {/* Methodology */}
      <div className="about-card">
        <h2><span className="icon">⚙️</span> Methodology</h2>
        <p className="subtitle">Our system follows the standard Machine Learning workflow</p>
        <div className="method-grid">
          <div className="method-item">
            <span className="method-icon">🗄️</span>
            <div>
              <h6>Step 1: Data Collection</h6>
              <p>Gathering student data through structured forms and datasets</p>
            </div>
          </div>
          <div className="method-item">
            <span className="method-icon">📋</span>
            <div>
              <h6>Step 2: Data Preprocessing</h6>
              <p>Cleaning, encoding, and normalizing input data</p>
            </div>
          </div>
          <div className="method-item">
            <span className="method-icon">📈</span>
            <div>
              <h6>Step 3: Feature Engineering</h6>
              <p>Selecting relevant academic, financial, and performance features</p>
            </div>
          </div>
          <div className="method-item">
            <span className="method-icon">⚙️</span>
            <div>
              <h6>Step 4: Model Training</h6>
              <p>Training Random Forest Classifier on historical data</p>
            </div>
          </div>
          <div className="method-item">
            <span className="method-icon">📊</span>
            <div>
              <h6>Step 5: Model Evaluation</h6>
              <p>Testing with accuracy, precision, recall, and F1-score metrics</p>
            </div>
          </div>
          <div className="method-item">
            <span className="method-icon">🎯</span>
            <div>
              <h6>Step 6: Prediction & Visualization</h6>
              <p>Generating predictions and comparative analysis graphs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scope */}
      <div className="about-card">
        <h2><span className="icon">👥</span> Scope of the Project</h2>
        <ul className="scope-list">
          <li>Accept student details through a user-friendly interface</li>
          <li>Analyze academic, financial, and personal information</li>
          <li>Predict eligibility as Eligible or Not Eligible</li>
          <li>Display comparison graphs and visual analytics</li>
          <li>Support institutions in fair scholarship distribution</li>
          <li>Future extension: Integration with real-time databases and online portals</li>
        </ul>
      </div>

    </div>
  );
}