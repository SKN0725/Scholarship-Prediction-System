// Compare.jsx
import React, { useState } from 'react';
import axios from 'axios';
import './Compare.css';

/* ─── Color palette per student (dynamic, cannot go in CSS) ─── */
const COLORS   = ['#2563eb', '#10b981', '#f59e0b', '#ef4444'];
const BG_LIGHT = ['#eff6ff', '#f0fdf4', '#fffbeb', '#fef2f2'];

const emptyStudent = () => ({
  name: '',
  cgpa: '', attendance: '', backlogs: '',
  income: '', entranceMarks: '', extracurricular: ''
});

/* ─── Local fallback score computation (mirrors backend formula) ─── */
function computeEligibility(s) {
  const cgpa        = parseFloat(s.cgpa)          || 0;
  const attendance  = parseFloat(s.attendance)    || 0;
  const backlogs    = parseInt(s.backlogs)         || 0;
  const income      = parseFloat(s.income)         || 0;
  const exam        = parseFloat(s.entranceMarks)  || 0;
  const extra       = parseFloat(s.extracurricular)|| 0;

  const backlogPen  = Math.min(backlogs * 5, 30);
  const academic    = Math.max(0, Math.min(100,
    (cgpa / 10) * 100 * 0.60 + attendance * 0.30 - backlogPen * 0.10
  ));
  const financial   = Math.max(0, Math.min(100, (1 - income / 800000) * 100));
  const performance = Math.max(0, Math.min(100, exam * 0.60 + extra * 0.40));
  const eligibility = Math.round(academic * 0.40 + financial * 0.30 + performance * 0.30);

  return {
    academic:    Math.round(academic    * 10) / 10,
    financial:   Math.round(financial   * 10) / 10,
    performance: Math.round(performance * 10) / 10,
    eligibility,
  };
}

/* ─── Main Component ─── */
export default function Compare() {
  const [students, setStudents] = useState([
    { ...emptyStudent(), name: 'Student 1' },
    { ...emptyStudent(), name: 'Student 2' },
  ]);
  const [results, setResults]       = useState(null);
  const [loading, setLoading]       = useState(false);
  const [compareChartImg, setCompareChartImg] = useState(null);

  /* ── Handlers ── */
  const handleChange = (index, e) => {
    const updated = [...students];
    updated[index][e.target.name] = e.target.value;
    setStudents(updated);
  };

  const addStudent = () => {
    if (students.length < 4) {
      setStudents([...students, { ...emptyStudent(), name: `Student ${students.length + 1}` }]);
      setResults(null);
    }
  };

  const removeStudent = (index) => {
    if (students.length > 1) {
      setStudents(students.filter((_, i) => i !== index));
      setResults(null);
    }
  };

  const handleCompare = async () => {
    setLoading(true);
    try {
      // 1. Call /predict for each student (eligibility + result)
      const promises = students.map(s =>
        axios.post('http://127.0.0.1:5000/predict', {
          cgpa:       s.cgpa,
          attendance: s.attendance,
          backlogs:   s.backlogs,
          income:     s.income,
          exam:       s.entranceMarks,
          extra:      s.extracurricular,
          occupation: 'Private',
          category:   'General',
          location:   'Urban',
        }).catch(() => null)
      );

      const responses = await Promise.all(promises);

      const computed = students.map((s, i) => {
        const local = computeEligibility(s);
        const api   = responses[i]?.data;
        return {
          name:        s.name || `Student ${i + 1}`,
          inputs:      s,
          academic:    api?.academic         ?? local.academic,
          financial:   api?.financial        ?? local.financial,
          performance: api?.performance      ?? local.performance,
          eligibility: api?.eligibilityScore ?? local.eligibility,
          result:      api?.result           ?? (local.eligibility >= 60 ? 'Eligible' : 'Not Eligible'),
        };
      });

      setResults(computed);

      // 2. Call /compare for Matplotlib chart
      const compareRes = await axios.post('http://127.0.0.1:5000/compare', {
        students: students.map((s, i) => ({
          name:       computed[i].name,
          cgpa:       s.cgpa,
          attendance: s.attendance,
          backlogs:   s.backlogs,
          income:     s.income,
          exam:       s.entranceMarks,
          extra:      s.extracurricular,
        }))
      }).catch(() => null);

      if (compareRes?.data?.compareChartImg) {
        setCompareChartImg(compareRes.data.compareChartImg);
      }

    } catch {
      const computed = students.map((s, i) => {
        const local = computeEligibility(s);
        return {
          name:   s.name || `Student ${i + 1}`,
          inputs: s,
          ...local,
          result: local.eligibility >= 60 ? 'Eligible' : 'Not Eligible',
        };
      });
      setResults(computed);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setResults(null);
    setCompareChartImg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const winner        = results?.reduce((a, b) => a.eligibility > b.eligibility ? a : b);
  const loser         = results?.reduce((a, b) => a.eligibility < b.eligibility ? a : b);
  const eligibleCount = results?.filter(r => r.result === 'Eligible').length ?? 0;

  /* ─────────────── RENDER ─────────────── */
  return (
    <div className="compare-page">

      {/* ── Header ── */}
      <div className="compare-header">
        <div className="compare-icon-wrap">⇄</div>
        <h2>Compare Student Profiles</h2>
        <p>Compare eligibility scores and factors across multiple student profiles</p>
      </div>

      {/* ── Top Bar ── */}
      <div className="compare-topbar">
        <span className="compare-topbar-text">
          Comparing <strong>{students.length}</strong> students (Max: 4)
        </span>
        <div className="compare-topbar-actions">
          <button className="btn-add" onClick={addStudent} disabled={students.length >= 4}>
            + Add Student
          </button>
          {results && (
            <button className="btn-recompare" onClick={() => setResults(null)}>
              ⇄ Re-Compare
            </button>
          )}
        </div>
      </div>

      {/* ── Student Cards ── */}
      <div className="students-grid">
        {students.map((student, index) => {
          const color = COLORS[index];
          const score = results?.[index]?.eligibility;
          return (
            <div
              key={index}
              className="student-card"
              style={{ borderColor: score !== undefined ? color : '#e2e8f0' }}
            >
              <div className="student-card-header">
                <input
                  className="student-name-input"
                  name="name"
                  value={student.name}
                  onChange={(e) => handleChange(index, e)}
                />
                <div className="student-card-right">
                  {score !== undefined && (
                    <span className="score-badge" style={{ background: color }}>
                      {score}%
                    </span>
                  )}
                  {students.length > 1 && (
                    <button className="btn-remove" onClick={() => removeStudent(index)}>
                      🗑
                    </button>
                  )}
                </div>
              </div>

              <div className="student-form-grid">
                {[
                  { label: 'CGPA',            name: 'cgpa',            placeholder: '8.5'    },
                  { label: 'Attendance %',    name: 'attendance',      placeholder: '85'     },
                  { label: 'Backlogs',        name: 'backlogs',        placeholder: '0'      },
                  { label: 'Income (₹)',      name: 'income',          placeholder: '350000' },
                  { label: 'Entrance Marks',  name: 'entranceMarks',   placeholder: '75'     },
                  { label: 'Extracurricular', name: 'extracurricular', placeholder: '60'     },
                ].map(field => (
                  <div key={field.name} className="student-form-group">
                    <label>{field.label}</label>
                    <input
                      type="number"
                      name={field.name}
                      value={student[field.name]}
                      onChange={(e) => handleChange(index, e)}
                      placeholder={field.placeholder}
                    />
                  </div>
                ))}
              </div>

              <p className="fill-note">* Fill all required fields</p>
            </div>
          );
        })}
      </div>

      {/* ── Compare Button ── */}
      {!results && (
        <div className="compare-actions">
          <button className="btn-compare-main" onClick={handleCompare} disabled={loading}>
            {loading ? '⏳ Comparing...' : '⇄ Compare All Students'}
          </button>
        </div>
      )}

      {/* ── Results ── */}
      {results && (
        <>
          {/* Summary Cards */}
          <div className="summary-grid">
            {results.map((r, i) => (
              <div
                key={i}
                className="summary-card"
                style={{ background: BG_LIGHT[i], border: `1.5px solid ${COLORS[i]}30` }}
              >
                <div className="summary-card-name" style={{ color: COLORS[i] }}>{r.name}</div>
                <div className="summary-card-score">{r.eligibility}%</div>
                <span className={`status-badge ${r.result === 'Eligible' ? 'eligible' : 'not-eligible'}`}>
                  {r.result}
                </span>
              </div>
            ))}
          </div>

          {/* Factor-wise Bar Chart (Matplotlib from backend) */}
          <div className="result-section">
            <div className="result-section-title">Factor-wise Comparison</div>
            <div className="result-section-sub">Academic, Financial, and Performance scores breakdown</div>
            {compareChartImg
              ? <img className="compare-chart-img" src={compareChartImg} alt="Factor-wise Comparison" />
              : <p className="compare-chart-unavailable">Chart not available</p>
            }
          </div>

          {/* Detailed Table */}
          <div className="result-section">
            <div className="result-section-title">Detailed Comparison</div>
            <div className="result-section-sub">Side-by-side comparison of all metrics</div>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  {results.map((r, i) => <th key={i} className="center">{r.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'CGPA',            val: r => r.inputs.cgpa },
                  { label: 'Attendance',      val: r => `${r.inputs.attendance}%` },
                  { label: 'Backlogs',        val: r => r.inputs.backlogs },
                  { label: 'Income',          val: r => `₹${Number(r.inputs.income).toLocaleString('en-IN')}` },
                  { label: 'Entrance Marks',  val: r => r.inputs.entranceMarks },
                  { label: 'Extracurricular', val: r => r.inputs.extracurricular },
                ].map(row => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    {results.map((r, i) => <td key={i} className="center">{row.val(r)}</td>)}
                  </tr>
                ))}
                <tr>
                  <td className="bold">Eligibility Score</td>
                  {results.map((r, i) => (
                    <td key={i} className="center">
                      <span className="eligibility-score-badge" style={{ background: COLORS[i] }}>
                        {r.eligibility}%
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="bold">Status</td>
                  {results.map((r, i) => (
                    <td key={i} className="center">
                      <span className={`status-badge ${r.result === 'Eligible' ? 'eligible' : 'not-eligible'}`}>
                        {r.result}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Insights */}
          <div className="result-section">
            <div className="result-section-title">Comparison Insights</div>
            <div className="result-section-sub">Key observations from the comparison</div>

            <div className="insight-card" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <span className="insight-icon">📈</span>
              <div className="insight-body">
                <p className="insight-title">Highest Score: {winner.name}</p>
                <p className="insight-sub">{winner.eligibility}% eligibility score</p>
              </div>
            </div>

            {loser.name !== winner.name && (
              <div className="insight-card" style={{ background: '#fff7ed', border: '1px solid #fed7aa' }}>
                <span className="insight-icon">📉</span>
                <div className="insight-body">
                  <p className="insight-title">Needs Improvement: {loser.name}</p>
                  <p className="insight-sub">{loser.eligibility}% eligibility score</p>
                </div>
              </div>
            )}

            <div className="insight-card" style={{ background: '#eff6ff', border: '1px solid #bfdbfe' }}>
              <span className="insight-icon">⇄</span>
              <div className="insight-body">
                <p className="insight-title">Eligibility Summary</p>
                <p className="insight-sub">
                  {eligibleCount} out of {results.length} student{results.length > 1 ? 's' : ''} are eligible for scholarships
                </p>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="compare-actions">
            <button className="btn-compare-main" onClick={handleBack}>
              ← Back to Edit Profiles
            </button>
          </div>
        </>
      )}

    </div>
  );
}