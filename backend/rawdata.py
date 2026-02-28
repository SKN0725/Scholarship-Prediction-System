import pandas as pd
import random
import numpy as np

df = pd.read_csv("scholarship_dataset.csv")

# Add missing values randomly
for col in ["CGPA", "Attendance", "Income"]:
    df.loc[df.sample(frac=0.05).index, col] = np.nan

# Add duplicates
df = pd.concat([df, df.sample(10)])

# Add invalid values
df.loc[df.sample(5).index, "Attendance"] = 150
df.loc[df.sample(5).index, "CGPA"] = 12

df.to_csv("raw_data_dirty.csv", index=False)

print("Dirty dataset created")