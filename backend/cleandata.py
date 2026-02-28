import pandas as pd

df = pd.read_csv("raw_data_dirty.csv")

print("Before Cleaning")
print(df.isnull().sum())
print("Duplicates:", df.duplicated().sum())

# Remove duplicates
df = df.drop_duplicates()

# Fill missing values
df.fillna(df.mean(numeric_only=True), inplace=True)

# Remove invalid values
df = df[df["Attendance"] <= 100]
df = df[df["CGPA"] <= 10]

print("\nAfter Cleaning")
print(df.isnull().sum())
print("Duplicates:", df.duplicated().sum())

df.to_csv("clean_data.csv", index=False)

print("Cleaning Completed")