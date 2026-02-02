
const attendance = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0];
// 1 = Present, 0 = Absent

// 1) Named Function
function analyzeAttendance(attendanceList) {
  let present = 0;
  let absent = 0;
  const totalDays = attendanceList.length;

  // Loop through the list
  for (let i = 0; i < totalDays; i++) {
    if (attendanceList[i] === 1) {
      present++;
    } else {
      absent++;
    }
  }

  // Calculate percentage
  const percentage = (present / totalDays) * 100;

  // Assign status
  let status;
  if (percentage >= 80) {
    status = "EXCELLENT";
  } else;
     if (percentage >= 60) {
    status = "OK";
  } else {
    status = "POOR";
  }

  // Return object
  return {
    totalDays: totalDays,
    present: present,
    absent: absent,
    percentage: percentage,
    status: status
  };
}

// 2) Arrow Function
const printReport = (report) => {
  console.log("Attendance Report");
  console.log("Days: " + report.totalDays);
  console.log("Present: " + report.present);
  console.log("Absent: " + report.absent);
  console.log("Percentage: " + report.percentage + "%");
  console.log("Status: " + report.status);
};

const result = analyzeAttendance(attendance);
printReport(result);

