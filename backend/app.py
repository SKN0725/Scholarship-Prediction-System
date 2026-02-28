import io
import base64
import joblib
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg')  # Non-interactive backend (no display needed)
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches

from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("scholarship_model.pkl")


# ── Score computation ──────────────────────────────────────────
def compute_scores(cgpa, attendance, backlogs, income, exam, extra):
    """Derive readable category scores (0-100)."""

    cgpa_norm   = (cgpa / 10) * 100
    backlog_pen = min(backlogs * 5, 30)
    academic    = round(cgpa_norm * 0.60 + attendance * 0.30 - backlog_pen * 0.10, 1)
    academic    = max(0, min(100, academic))

    fin_raw     = max(0, 1 - income / 800_000)
    financial   = round(fin_raw * 100, 1)

    performance = round(exam * 0.60 + extra * 0.40, 1)
    performance = max(0, min(100, performance))

    eligibility = round(academic * 0.40 + financial * 0.30 + performance * 0.30, 1)

    return academic, financial, performance, eligibility


# ── Matplotlib Bar Chart ───────────────────────────────────────
def generate_bar_chart(cgpa, attendance, exam, extra):
    """
    Generate a 'Performance vs Required Standards' bar chart
    using Matplotlib and return it as a base64-encoded PNG string.
    """

    categories    = ['CGPA', 'Attendance', 'Entrance Exam', 'Extracurricular']
    your_scores   = [cgpa * 10, attendance, exam, extra]   # CGPA scaled to 0-100
    required      = [75, 75, 60, 50]

    x      = np.arange(len(categories))
    width  = 0.35

    # ── Figure styling ──
    fig, ax = plt.subplots(figsize=(5, 3))
    fig.patch.set_facecolor('#ffffff')
    ax.set_facecolor('#f8fafc')

    # ── Bars ──
    bars1 = ax.bar(x - width / 2, your_scores, width,
                   label='Your Score', color='#2563eb',
                   edgecolor='white', linewidth=0.8, zorder=3)

    bars2 = ax.bar(x + width / 2, required, width,
                   label='Required', color='#10b981',
                   edgecolor='white', linewidth=0.8, zorder=3)

    # ── Value labels on bars ──
    for bar in bars1:
        ax.text(bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 1.2,
                f'{bar.get_height():.0f}',
                ha='center', va='bottom',
                fontsize=9, fontweight='bold', color='#2563eb')

    for bar in bars2:
        ax.text(bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 1.2,
                f'{bar.get_height():.0f}',
                ha='center', va='bottom',
                fontsize=9, fontweight='bold', color='#10b981')

    # ── Axes styling ──
    ax.set_xticks(x)
    ax.set_xticklabels(categories, fontsize=10, color='#475569')
    ax.set_ylim(0, 115)
    ax.set_ylabel('Score', fontsize=10, color='#64748b')
    ax.tick_params(axis='y', labelcolor='#94a3b8', labelsize=9)
    ax.tick_params(axis='x', bottom=False)

    # Remove top and right spines
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_color('#e2e8f0')
    ax.spines['bottom'].set_color('#e2e8f0')

    # Horizontal grid lines only
    ax.yaxis.grid(True, linestyle='--', alpha=0.6, color='#e2e8f0', zorder=0)
    ax.set_axisbelow(True)

    # ── Title & Legend ──
    ax.set_title('Performance vs. Required Standards',
                 fontsize=13, fontweight='bold', color='#0f172a', pad=14)

    legend = ax.legend(fontsize=9, frameon=True,
                       loc='upper right', framealpha=0.9,
                       edgecolor='#e2e8f0')
    legend.get_frame().set_facecolor('#ffffff')

    plt.tight_layout()

    # ── Encode to base64 ──
    buf = io.BytesIO()
    plt.savefig(buf, format='png', dpi=110, bbox_inches='tight',
                facecolor=fig.get_facecolor())
    plt.close(fig)
    buf.seek(0)

    img_base64 = base64.b64encode(buf.read()).decode('utf-8')
    return f"data:image/png;base64,{img_base64}"


# ── Matplotlib Compare Chart ──────────────────────────────────
def generate_compare_chart(students_data):
    """
    Generate a grouped bar chart comparing Academic, Financial, Performance
    scores across multiple students. Returns base64-encoded PNG.
    """

    COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444']

    categories = ['Academic', 'Financial', 'Performance']
    n_students = len(students_data)
    n_cats     = len(categories)

    x     = np.arange(n_cats)
    width = 0.7 / n_students  # divide bar width among students

    fig, ax = plt.subplots(figsize=(5, 3))
    fig.patch.set_facecolor('#ffffff')
    ax.set_facecolor('#f8fafc')

    for i, student in enumerate(students_data):
        scores = [student['academic'], student['financial'], student['performance']]
        offset = (i - n_students / 2 + 0.5) * width
        bars = ax.bar(x + offset, scores, width,
                      label=student['name'],
                      color=COLORS[i % len(COLORS)],
                      edgecolor='white', linewidth=0.6, zorder=3)

        # Value labels
        for bar in bars:
            ax.text(bar.get_x() + bar.get_width() / 2,
                    bar.get_height() + 1.5,
                    f'{bar.get_height():.0f}',
                    ha='center', va='bottom',
                    fontsize=7.5, fontweight='bold',
                    color=COLORS[i % len(COLORS)])

    # Styling
    ax.set_xticks(x)
    ax.set_xticklabels(categories, fontsize=10, color='#475569')
    ax.set_ylim(0, 120)
    ax.set_ylabel('Score', fontsize=9, color='#64748b')
    ax.tick_params(axis='y', labelcolor='#94a3b8', labelsize=8)
    ax.tick_params(axis='x', bottom=False)

    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_color('#e2e8f0')
    ax.spines['bottom'].set_color('#e2e8f0')

    ax.yaxis.grid(True, linestyle='--', alpha=0.6, color='#e2e8f0', zorder=0)
    ax.set_axisbelow(True)

    ax.set_title('Factor-wise Comparison', fontsize=12,
                 fontweight='bold', color='#0f172a', pad=12)

    legend = ax.legend(fontsize=8, frameon=True, loc='upper right',
                       framealpha=0.9, edgecolor='#e2e8f0')
    legend.get_frame().set_facecolor('#ffffff')

    plt.tight_layout()

    buf = io.BytesIO()
    plt.savefig(buf, format='png', dpi=110, bbox_inches='tight',
                facecolor=fig.get_facecolor())
    plt.close(fig)
    buf.seek(0)

    img_base64 = base64.b64encode(buf.read()).decode('utf-8')
    return f"data:image/png;base64,{img_base64}"


# ── Compare Endpoint ───────────────────────────────────────────
@app.route("/compare", methods=["POST"])
def compare():
    try:
        data     = request.get_json()
        students = data.get("students", [])

        results = []
        for s in students:
            cgpa       = float(s.get("cgpa",       0))
            attendance = float(s.get("attendance", 0))
            backlogs   = int(s.get("backlogs",     0))
            income     = float(s.get("income",     0))
            exam       = float(s.get("exam",       0))
            extra      = float(s.get("extra",      0))

            academic, financial, performance, eligibility = compute_scores(
                cgpa, attendance, backlogs, income, exam, extra
            )

            results.append({
                "name":        s.get("name", "Student"),
                "academic":    academic,
                "financial":   financial,
                "performance": performance,
                "eligibility": eligibility,
            })

        # Generate Matplotlib compare chart
        compare_chart_img = generate_compare_chart(results)

        return jsonify({
            "results":          results,
            "compareChartImg":  compare_chart_img,
        })

    except Exception as e:
        print("Compare ERROR:", e)
        return jsonify({"error": str(e)}), 500


# ── Predict Endpoint ───────────────────────────────────────────
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        print("Received Data:", data)

        cgpa       = float(data.get("cgpa",       0))
        attendance = float(data.get("attendance", 0))
        backlogs   = int(data.get("backlogs",     0))
        income     = float(data.get("income",     0))
        occupation = data.get("occupation", "Private")
        category   = data.get("category",   "General")
        location   = data.get("location",   "Urban")
        exam       = float(data.get("exam",       0))
        extra      = float(data.get("extra",      0))

        # ML prediction
        input_df = pd.DataFrame([{
            "CGPA":              cgpa,
            "Attendance":        attendance,
            "Backlogs":          backlogs,
            "Income":            income,
            "Parent_Occupation": occupation,
            "Category":          category,
            "Location":          location,
            "Exam_Marks":        exam,
            "Extracurricular":   extra,
        }])

        prediction = model.predict(input_df)[0]
        prob       = model.predict_proba(input_df)[0][1]
        result     = "Eligible" if prediction == 1 else "Not Eligible"

        # Score breakdown
        academic, financial, performance, eligibility = compute_scores(
            cgpa, attendance, backlogs, income, exam, extra
        )

        # Matplotlib bar chart (base64 image)
        bar_chart_img = generate_bar_chart(cgpa, attendance, exam, extra)

        return jsonify({
            # Core prediction
            "result":           result,
            "confidence":       round(prob * 100, 2),
            "probability":      round(prob * 100, 2),
            "eligibilityScore": eligibility,

            # Category scores
            "academic":         academic,
            "financial":        financial,
            "performance":      performance,

            # Matplotlib chart (base64 PNG)
            "barChartImg":      bar_chart_img,

            # Echo inputs
            "inputs": {
                "cgpa":       cgpa,
                "attendance": attendance,
                "backlogs":   backlogs,
                "income":     income,
                "exam":       exam,
                "extra":      extra,
                "occupation": occupation,
                "category":   category,
                "location":   location,
            }
        })

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)