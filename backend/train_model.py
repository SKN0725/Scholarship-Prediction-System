import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score


# Load dataset
df = pd.read_csv("scholarship_dataset.csv")

# Features & Target
X = df.drop("Eligible", axis=1)
y = df["Eligible"]


# Categorical + Numeric columns
cat_cols = ["Parent_Occupation", "Category", "Location"]
num_cols = [
    "CGPA", "Attendance", "Backlogs",
    "Income", "Exam_Marks", "Extracurricular"
]


# Preprocessing
preprocessor = ColumnTransformer([
    ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ("num", "passthrough", num_cols)
])


# Model
model = RandomForestClassifier(
    n_estimators=200,
    max_depth=10,
    random_state=42,
    class_weight="balanced"
)


# Pipeline
pipe = Pipeline([
    ("preprocess", preprocessor),
    ("classifier", model)
])


# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# Train
pipe.fit(X_train, y_train)


# Test
y_pred = pipe.predict(X_test)
acc = accuracy_score(y_test, y_pred)

print("Model Accuracy:", round(acc * 100, 2), "%")


# Save
joblib.dump(pipe, "scholarship_model.pkl")

print("Model Saved!")