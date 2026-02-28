import pandas as pd
import random

rows = []

occupations = ["Business", "Private", "Labour", "Government", "Farmer"]
categories = ["General", "OBC", "SC", "ST", "EWS"]
locations = ["Urban", "Rural"]

for i in range(3000):

    cgpa = round(random.uniform(4, 10), 2)
    attendance = random.randint(60, 100)
    backlogs = random.randint(0, 5)
    income = random.randint(20000, 800000)

    occupation = random.choice(occupations)
    category = random.choice(categories)
    location = random.choice(locations)

    exam = random.randint(30, 100)
    extra = random.randint(10, 100)

    score = 0

    # -------- Academic --------
    if cgpa >= 8.5: score += 3
    elif cgpa >= 7: score += 2
    elif cgpa >= 6: score += 1

    if attendance >= 90: score += 2
    elif attendance >= 75: score += 1

    if backlogs == 0: score += 2
    elif backlogs <= 2: score += 1

    # -------- Income --------
    if income <= 150000: score += 3
    elif income <= 300000: score += 2
    elif income <= 500000: score += 1

    # -------- Occupation --------
    if occupation in ["Labour", "Farmer", "Unemployed"]:
        score += 1

    # -------- Category --------
    if category in ["SC", "ST", "EWS"]:
        score += 2
    elif category == "OBC":
        score += 1

    # -------- Location --------
    if location == "Rural":
        score += 1

    # -------- Exam --------
    if exam >= 85: score += 3
    elif exam >= 70: score += 2
    elif exam >= 55: score += 1

    # -------- Extra --------
    if extra >= 70:
        score += 1

    # -------- Final --------
    eligible = 1 if score >= 11 else 0

    rows.append([
        cgpa, attendance, backlogs, income,
        occupation, category, location,
        exam, extra, eligible
    ])

columns = [
    "CGPA", "Attendance", "Backlogs", "Income",
    "Parent_Occupation", "Category", "Location",
    "Exam_Marks", "Extracurricular", "Eligible"
]

df = pd.DataFrame(rows, columns=columns)

df.to_csv("scholarship_dataset.csv", index=False)

print("✅ Balanced dataset created")