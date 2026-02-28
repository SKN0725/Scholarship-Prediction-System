// ResultDashboard.jsx
import React from "react";
import "./Result.css";
import {
  RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from "recharts";

/* ─── Derive color for score bar fill ─── */
function fillColor(v) {
  if (v >= 80) return "#16a085";
  if (v >= 60) return "#1b6ca8";
  return "#e67e22";
}

/* ─── ScoreBar component ─── */
function ScoreBar({ label, value, color }) {
  const barColor = color || fillColor(value);
  return (
    <div className="rd-score-item">
      <div className="rd-score-row">
        <span className="rd-score-label">{label}</span>
        <span className="rd-score-val" style={{ color: barColor }}>{value}%</span>
      </div>
      <div className="rd-track-gray">
        <div
          className="rd-track-fill"
          style={{ width: `${Math.min(value, 100)}%`, background: barColor }}
        />
      </div>
    </div>
  );
}

/* ─── StatBox component ─── */
function StatBox({ label, value }) {
  return (
    <div className="rd-stat-box">
      <div className="rd-stat-label">{label}</div>
      <div className="rd-stat-value">{value}%</div>
      <div className="rd-progress-track">
        <div className="rd-progress-fill" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}

/* ─── Derive missing fields + recommendations ─── */
function deriveData(data) {
  const cgpa      = data.inputs?.cgpa      ?? 0;
  const attendance= data.inputs?.attendance ?? 0;
  const exam      = data.inputs?.exam      ?? 0;
  const extra     = data.inputs?.extra     ?? 0;
  const income    = data.inputs?.income    ?? 0;
  const backlogs  = data.inputs?.backlogs  ?? 0;

  const academic        = data.academic        ?? Math.round((cgpa / 10) * 100 * 0.6 + (attendance / 100) * 100 * 0.4);
  const financial       = data.financial       ?? Math.min(100, Math.round((1 - income / 800000) * 100));
  const performance     = data.performance     ?? Math.round(exam * 0.6 + extra * 0.4);
  const eligibilityScore= data.eligibilityScore ?? Math.round((academic + financial + performance) / 3);
  const probability     = data.probability     ?? Math.round(data.confidence * 0.9);

  const recs = [];
  if (backlogs === 0) recs.push("Excellent profile! Strong candidate for scholarship.");
  if (backlogs > 0)  recs.push(`Clear backlogs (current: ${backlogs}) to strengthen your application.`);
  if (attendance < 75) recs.push("Improve attendance above 75% – it is a key eligibility factor.");
  if (cgpa < 7)        recs.push("Aim for a CGPA of 7.0+ to maximize your academic score.");
  if (exam < 60)       recs.push("Work on entrance exam preparation; target 60+ marks.");
  if (extra < 50)      recs.push("Participate in more extracurricular activities to boost your score.");
  if (recs.length === 0) recs.push("Keep up the excellent work across all evaluation areas!");

  return { academic, financial, performance, eligibilityScore, probability, recs };
}

/* ─── Main component ─── */
export default function ResultDashboard({ data, onBack }) {
  const isEligible = data.result === "Eligible";
  const { academic, financial, performance, eligibilityScore, probability, recs } = deriveData(data);

  const inputs     = data.inputs ?? {};
  const cgpa       = inputs.cgpa       ?? 0;
  const attendance = inputs.attendance ?? 0;
  const exam       = inputs.exam       ?? 0;
  const extra      = inputs.extra      ?? 0;
  const income     = inputs.income     ?? 0;
  const backlogs   = inputs.backlogs   ?? 0;
  const confidence = data.confidence   ?? 0;

  const radarData = [
    { subject: "Academic",    value: academic    },
    { subject: "Financial",   value: financial   },
    { subject: "Performance", value: performance },
  ];

  const infoItems = [
    { label: "CGPA",          val: cgpa },
    { label: "Attendance",    val: `${attendance}%` },
    { label: "Backlogs",      val: backlogs },
    { label: "Family Income", val: `₹${Number(income).toLocaleString("en-IN")}` },
    { label: "Entrance Marks",val: exam },
    { label: "Extracurricular", val: extra },
    inputs.category   && { label: "Category",   val: inputs.category },
    inputs.location   && { label: "Location",   val: inputs.location },
    inputs.occupation && { label: "Occupation", val: inputs.occupation },
  ].filter(Boolean);

  return (
    <div className="rd-page">
      <div className="rd-wrapper">

        {/* ── Hero ── */}
        <div className={`rd-hero${isEligible ? "" : " not-eligible"}`}>
          <div className="rd-hero-bg" />
          <div className="rd-hero-icon">{isEligible ? "✓" : "✗"}</div>
          <h2>{isEligible ? "Congratulations! 🎉" : "Not Eligible"}</h2>
          <p>
            {isEligible
              ? "You are eligible for the scholarship!"
              : "Unfortunately, you do not meet the current eligibility criteria."}
          </p>
          <div className="rd-stats-row">
            <StatBox label="Eligibility Score" value={eligibilityScore} />
            <StatBox label="Probability"       value={probability}      />
            <StatBox label="Confidence Score"  value={confidence}       />
          </div>
        </div>

        {/* ── Score Breakdown + Radar ── */}
        <div className="rd-card">
          <div className="rd-card-title">Score Breakdown by Category</div>
          <div className="rd-card-sub">Your performance across different evaluation factors</div>

          <div className="rd-two-col">
            <div className="rd-col">
              <div className="rd-col-label">Individual Factor Scores</div>
              <ScoreBar label="Academic Score"    value={academic}    />
              <ScoreBar label="Financial Score"   value={financial}   color="#16a085" />
              <ScoreBar label="Performance Score" value={performance} color="#8b5cf6" />
            </div>

            <div className="rd-col">
              <div className="rd-col-label">Radar Analysis</div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e8ecf0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6b7280" }} />
                  <PolarRadiusAxis
                    angle={30} domain={[0, 100]}
                    tick={{ fontSize: 9, fill: "#9ca3af" }}
                    tickCount={4}
                  />
                  <Radar
                    dataKey="value"
                    stroke="#1b6ca8"
                    fill="#1b6ca8"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── Matplotlib Bar Chart ── */}
        <div className="rd-card">
          <div className="rd-card-title">Performance vs. Required Standards</div>
          <div className="rd-card-sub">Comparison of your metrics with scholarship eligibility thresholds</div>
          {data.barChartImg
            ? <img className="rd-chart-img" src={data.barChartImg} alt="Performance vs Required Standards" />
            : <p className="rd-chart-unavailable">Chart not available</p>
          }
        </div>

        {/* ── Recommendations ── */}
        <div className="rd-card">
          <div className="rd-card-title">Recommendations & Insights</div>
          <div className="rd-card-sub">Actionable suggestions to improve your scholarship eligibility</div>
          {recs.map((rec, i) => (
            <div key={i} className="rd-rec-item">
              <div className="rd-rec-num">{i + 1}</div>
              <div className="rd-rec-text">{rec}</div>
            </div>
          ))}
        </div>

        {/* ── Submitted Info ── */}
        <div className="rd-card">
          <div className="rd-card-title">Your Submitted Information</div>
          <div className="rd-card-sub">Summary of your application data</div>
          <div className="rd-info-grid">
            {infoItems.map(({ label, val }) => (
              <div key={label} className="rd-info-item">
                <div className="rd-info-label">{label}</div>
                <div className="rd-info-val">{val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Back Button ── */}
        {onBack && (
          <div className="rd-back-wrap">
            <button className="rd-back-btn" onClick={onBack}>
              ← Back to Check Eligibility
            </button>
          </div>
        )}

      </div>
    </div>
  );
}