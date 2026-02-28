import pandas as pd

df = pd.read_csv("clean_data.csv")

print("Parent_Occupation:", df["Parent_Occupation"].unique())
print("Category:", df["Category"].unique())
print("Location:", df["Location"].unique())