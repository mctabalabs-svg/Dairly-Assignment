
# 📘 Class Attendance Analyzer

A simple JavaScript program to **analyze student attendance** using arrays, loops, and conditional logic.  
This project demonstrates **one named function** which helps us  to analyze the attendance array and produce a summary object.The initialize counters keeps track of how many [1]s and [0]s were found and **one arrow function** ✨takes the object returned by analyzeAttendance and print a formatted report.

---

## 🚀 Features
✅ Count **present** and **absent** days  
✅ Calculate **attendance percentage**  
✅ Determine **status** based on percentage:  
   - 🟢 `EXCELLENT` if ≥ 80%  
   - 🟡 `OK` if ≥ 60%  
   - 🔴 `POOR` otherwise  
✅ Print a clean, formatted attendance report  

---

## 🛠 Starter Data
```js
const attendance = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0];
// 1 = Present, 0 = Absent
```

---

## 📂 Functions

### 1️⃣ Named Function: `analyzeAttendance(attendanceList)`
- 🔄 Loops through the list using a `for` loop  
- 📊 Counts present (`1`) and absent (`0`)  
- ➗ Calculates percentage:  
  ```js
  percentage = (present / totalDays) * 100;
  ```
- 🧮 Decides status using `if/else`  
- 📦 Returns an object:
  ```js
  {
    totalDays: 10,
    present: 6,
    absent: 4,
    percentage: 60,
    status: "OK"
  }
  ```

---

### 2️⃣ Arrow Function: `printReport`
- 🖨 Accepts the object returned by `analyzeAttendance`  
- 📑 Prints a formatted report:
  ```
  Attendance Report
  Days: 10
  Present: 6
  Absent: 4
  Percentage: 60%
  Status: OK
  ```

---

## ▶️ Usage
```js
const result = analyzeAttendance(attendance);
printReport(result);
```

---

## ✅ Example Output
```
Attendance Report
Days: 10
Present: 6
Absent: 4
Percentage: 60%
Status: OK
```

---

## ⚙️ How to Run

### 🌐 Option 1: Run in Browser Console
1. Open your browser (Chrome, Edge, Firefox).  
2. Press `F12` or right-click → **Inspect** → go to the **Console** tab.  
3. Copy-paste the code into the console.  
4. Press **Enter** to see the output.

---

## 📖 Concepts Used
- 🔹 Named functions  
- 🔹 Arrow functions  
- 🔹 Arrays  
- 🔹 `for` loops  
- 🔹 `if/else` statements  
- 🔹 Object return values  
- 🔹 Console output formatting  

---

## 📌 Notes
- ✏️ You can modify the `attendance` array to test different scenarios.  
- 🎯 Use `Math.round()` if you want to round percentages for cleaner output.  

---