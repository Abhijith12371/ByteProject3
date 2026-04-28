import pandas as pd

file_path = r'D:\byte\project3\3RD A1.xlsx'
df = pd.read_excel(file_path)

print(df.head(20).to_string())
