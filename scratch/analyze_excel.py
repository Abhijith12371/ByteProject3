import pandas as pd
import sys

file_path = r'D:\byte\project3\3RD A1.xlsx'

try:
    # Read the excel file
    # We might need to install openpyxl if it's not present, but usually it's there in such environments
    df = pd.read_excel(file_path)
    
    print("--- INFO ---")
    print(df.info())
    print("\n--- HEAD ---")
    print(df.head())
    print("\n--- COLUMNS ---")
    print(df.columns.tolist())
    print("\n--- DESCRIBE ---")
    print(df.describe(include='all'))
    
except Exception as e:
    print(f"Error: {e}")
