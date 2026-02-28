// Eligibility.jsx
import React, { useState } from "react";
import axios from "axios";
import "./Eligibility.css";
import ResultDashboard from "./ResultDashboard";

export default function Eligibility() {

  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    cgpa: "",
    attendance: "",
    backlogs: "",
    income: "",
    occupation: "",
    category: "",
    location: "",
    entranceMarks: "",
    extracurricular: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit & Predict
  const handleSubmit = async () => {
    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          cgpa: formData.cgpa,
          attendance: formData.attendance,
          backlogs: formData.backlogs,
          income: formData.income,
          occupation: formData.occupation,
          category: formData.category,
          location: formData.location,
          exam: formData.entranceMarks,
          extra: formData.extracurricular
        }
      );

      setResult(response.data);

    } catch (error) {
      console.error(error);
      alert("Server Error. Check Backend.");
    }
  };

  // Reset Form & go back
  const handleBack = () => {
    setFormData({
      cgpa: "",
      attendance: "",
      backlogs: "",
      income: "",
      occupation: "",
      category: "",
      location: "",
      entranceMarks: "",
      extracurricular: ""
    });
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // If result exists, hide form and show dashboard
  if (result) {
    return (
      <div style={{ width: "100%", maxWidth: "100%", padding: 0, margin: 0, boxSizing: "border-box" }}>
        <ResultDashboard data={result} onBack={handleBack} />
      </div>
    );
  }

  return (
    <div className="eligibility-page">

      <div className="form-card">

        <h2>Scholarship Eligibility Application</h2>

        <p className="form-subtitle">
          Please provide accurate information for the best prediction results
        </p>


        {/* Academic Details */}
        <div className="form-section">

          <h4>Academic Details</h4>
          <hr />

          <div className="form-grid-3">

            <div className="form-group">
              <label>CGPA (0-10)*</label>
              <input
                type="number"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                placeholder="e.g., 8.5"
              />
            </div>

            <div className="form-group">
              <label>Attendance Percentage*</label>
              <input
                type="number"
                name="attendance"
                value={formData.attendance}
                onChange={handleChange}
                placeholder="e.g., 85"
              />
            </div>

            <div className="form-group">
              <label>Number of Backlogs*</label>
              <input
                type="number"
                name="backlogs"
                value={formData.backlogs}
                onChange={handleChange}
                placeholder="e.g., 0"
              />
            </div>

          </div>
        </div>


        {/* Financial Details */}
        <div className="form-section">

          <h4>Financial Details</h4>
          <hr />

          <div className="form-grid-2">

            <div className="form-group">
              <label>Annual Family Income (₹)*</label>
              <input
                type="number"
                name="income"
                value={formData.income}
                onChange={handleChange}
                placeholder="e.g., 350000"
              />
            </div>

            <div className="form-group">
              <label>Parents' Occupation*</label>

              <select
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
              >

                <option value="">Select occupation</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Business">Business</option>
                <option value="Farmer">Farmer</option>
                <option value="Labour">Labour</option>

              </select>
            </div>

          </div>
        </div>


        {/* Personal Details */}
        <div className="form-section">

          <h4>Personal Details</h4>
          <hr />

          <div className="form-grid-2">

            <div className="form-group">

              <label>Category*</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >

                <option value="">Select category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>

              </select>

            </div>


            <div className="form-group">

              <label>Location*</label>

              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
              >

                <option value="">Select location</option>
                <option value="Urban">Urban</option>
                <option value="Rural">Rural</option>

              </select>

            </div>

          </div>
        </div>


        {/* Performance Details */}
        <div className="form-section">

          <h4>Performance Details</h4>
          <hr />

          <div className="form-grid-2">

            <div className="form-group">

              <label>Entrance Exam Marks (0-100)*</label>

              <input
                type="number"
                name="entranceMarks"
                value={formData.entranceMarks}
                onChange={handleChange}
                placeholder="e.g., 75"
              />

            </div>


            <div className="form-group">

              <label>Extracurricular Score (0-100)*</label>

              <input
                type="number"
                name="extracurricular"
                value={formData.extracurricular}
                onChange={handleChange}
                placeholder="e.g., 60"
              />

            </div>

          </div>
        </div>


        {/* Buttons */}
        <div className="form-actions">

          <button
            className="btn-cancel"
            onClick={handleBack}
          >
            Cancel
          </button>

          <button
            className="btn-submit"
            onClick={handleSubmit}
          >
            Submit & Predict
          </button>

        </div>

      </div>

    </div>
  );
}