import pandas as pd
import json
import math

file_path = r'D:\byte\project3\3RD A1.xlsx'

def parse_excel(path):
    df = pd.read_excel(path)
    # Row 0 contains headers, but they are messy
    # Data starts from row 1 (index 0 in df if we skip header, but read_excel uses first row as header by default)
    # Actually, df.head() showed Row 0 has "CLASS /ROLL NUMBER"
    
    students = []
    current_student = None
    
    # Iterate through rows starting from index 4 (first student)
    # Based on previous output:
    # 4 ABDUL WAJID Drawing 50 DOING GOOD, NEED TO IMPROVE ...
    # It seems row 4 is where data starts.
    
    # Let's find where students start.
    # The columns are:
    # 0: Name/ID
    # 1: Category
    # 2: Week 1 Score
    # 3: Week 1 Feedback
    # 4: Week 2 Score
    # 5: Week 2 Feedback
    # ...
    
    rows = df.values.tolist()
    
    for i in range(1, len(rows)):
        row = rows[i]
        name = row[0]
        category = row[1]
        
        if isinstance(name, str) and name.strip() != "" and name != "CLASS /ROLL NUMBER":
            if current_student:
                students.append(current_student)
            current_student = {
                "name": name.strip(),
                "categories": {}
            }
        
        if current_student and isinstance(category, str):
            cat_data = {"weeks": []}
            # Weeks are from column 2 to 61 (30 weeks * 2 columns each)
            for week_num in range(1, 31):
                score_idx = 2 + (week_num - 1) * 2
                fb_idx = score_idx + 1
                
                score = row[score_idx] if score_idx < len(row) else None
                feedback = row[fb_idx] if fb_idx < len(row) else None
                
                # Clean data
                if pd.isna(score): score = None
                if pd.isna(feedback): feedback = None
                
                if score is not None or feedback is not None:
                    cat_data["weeks"].append({
                        "week": week_num,
                        "score": score if isinstance(score, (int, float)) else None,
                        "feedback": str(feedback) if feedback else ""
                    })
            
            current_student["categories"][category.strip()] = cat_data
            
    if current_student:
        students.append(current_student)
        
    return students

data = parse_excel(file_path)
with open(r'D:\byte\project3\data.json', 'w') as f:
    json.dump(data, f, indent=2)

print(f"Successfully parsed {len(data)} students.")
