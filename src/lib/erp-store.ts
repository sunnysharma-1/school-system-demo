export type EmployeePayrollSource = {
  id: string;
  name: string;
  role: "Teacher" | "Staff";
  department: string;
  basic: number;
  allowances: number;
  deductions: number;
  overtime: number;
  loanDeduction: number;
  presentDays: number;
  lopDays: number;
  bankReady: boolean;
};

export type StudentFeeSource = {
  id: string;
  name: string;
  classSection: string;
  feePlan: string;
  invoiceTotal: number;
  paid: number;
  discount: number;
  dueDays: number;
  parent: string;
};

export type PerformanceSource = {
  id: string;
  name: string;
  role: "Student" | "Teacher" | "Staff";
  group: string;
  academicOrQuality: number;
  attendance: number;
  feedback: number;
  growth: number;
  behaviorOrDiscipline: number;
};

export const employeePayrollSources: EmployeePayrollSource[] = [
  {
    id: "EMP-001",
    name: "Anita Sharma",
    role: "Teacher",
    department: "Mathematics",
    basic: 42000,
    allowances: 14500,
    deductions: 4200,
    overtime: 0,
    loanDeduction: 1600,
    presentDays: 25,
    lopDays: 0,
    bankReady: true,
  },
  {
    id: "EMP-002",
    name: "Rahul Mehta",
    role: "Teacher",
    department: "Science",
    basic: 40000,
    allowances: 12200,
    deductions: 3900,
    overtime: 1200,
    loanDeduction: 0,
    presentDays: 23,
    lopDays: 1,
    bankReady: true,
  },
  {
    id: "EMP-003",
    name: "Ramesh Kumar",
    role: "Staff",
    department: "Administration",
    basic: 28500,
    allowances: 8600,
    deductions: 2600,
    overtime: 2200,
    loanDeduction: 1800,
    presentDays: 24,
    lopDays: 0,
    bankReady: false,
  },
  {
    id: "EMP-004",
    name: "Kavita Rao",
    role: "Staff",
    department: "Library",
    basic: 31500,
    allowances: 7400,
    deductions: 2800,
    overtime: 600,
    loanDeduction: 0,
    presentDays: 22,
    lopDays: 2,
    bankReady: true,
  },
];

export const studentFeeSources: StudentFeeSource[] = [
  {
    id: "STU-001",
    name: "Aarav Patel",
    classSection: "Class 10-A",
    feePlan: "Annual + Transport",
    invoiceTotal: 68000,
    paid: 48000,
    discount: 3000,
    dueDays: 18,
    parent: "Rohit Patel",
  },
  {
    id: "STU-002",
    name: "Diya Sharma",
    classSection: "Class 9-B",
    feePlan: "Scholarship Plan",
    invoiceTotal: 56000,
    paid: 36000,
    discount: 12000,
    dueDays: 42,
    parent: "Meena Sharma",
  },
  {
    id: "STU-003",
    name: "Kabir Khan",
    classSection: "Class 8-C",
    feePlan: "Quarterly + Transport",
    invoiceTotal: 62000,
    paid: 22000,
    discount: 0,
    dueDays: 76,
    parent: "Aamir Khan",
  },
  {
    id: "STU-004",
    name: "Meera Iyer",
    classSection: "Class 11-A",
    feePlan: "Hostel Plan",
    invoiceTotal: 94000,
    paid: 43000,
    discount: 5000,
    dueDays: 104,
    parent: "Lakshmi Iyer",
  },
];

export const performanceSources: PerformanceSource[] = [
  {
    id: "PER-001",
    name: "Aarav Patel",
    role: "Student",
    group: "Class 10-A",
    academicOrQuality: 86,
    attendance: 94,
    feedback: 82,
    growth: 91,
    behaviorOrDiscipline: 88,
  },
  {
    id: "PER-002",
    name: "Diya Sharma",
    role: "Student",
    group: "Class 9-B",
    academicOrQuality: 74,
    attendance: 78,
    feedback: 80,
    growth: 87,
    behaviorOrDiscipline: 84,
  },
  {
    id: "PER-003",
    name: "Anita Sharma",
    role: "Teacher",
    group: "Mathematics",
    academicOrQuality: 91,
    attendance: 96,
    feedback: 92,
    growth: 88,
    behaviorOrDiscipline: 94,
  },
  {
    id: "PER-004",
    name: "Rahul Mehta",
    role: "Teacher",
    group: "Science",
    academicOrQuality: 82,
    attendance: 91,
    feedback: 78,
    growth: 80,
    behaviorOrDiscipline: 86,
  },
  {
    id: "PER-005",
    name: "Ramesh Kumar",
    role: "Staff",
    group: "Administration",
    academicOrQuality: 84,
    attendance: 82,
    feedback: 79,
    growth: 76,
    behaviorOrDiscipline: 81,
  },
  {
    id: "PER-006",
    name: "Kavita Rao",
    role: "Staff",
    group: "Library",
    academicOrQuality: 92,
    attendance: 95,
    feedback: 90,
    growth: 84,
    behaviorOrDiscipline: 93,
  },
];

export function calculateEmployeeNetPay(employee: EmployeePayrollSource) {
  const lopDeduction = Math.round(employee.basic / 26 * employee.lopDays);
  return employee.basic + employee.allowances + employee.overtime - employee.deductions - employee.loanDeduction - lopDeduction;
}

export function getPayrollRunSummary() {
  const gross = employeePayrollSources.reduce((sum, item) => sum + item.basic + item.allowances + item.overtime, 0);
  const deductions = employeePayrollSources.reduce((sum, item) => {
    const lopDeduction = Math.round(item.basic / 26 * item.lopDays);
    return sum + item.deductions + item.loanDeduction + lopDeduction;
  }, 0);
  const net = employeePayrollSources.reduce((sum, item) => sum + calculateEmployeeNetPay(item), 0);
  const exceptions = employeePayrollSources.filter((item) => !item.bankReady || item.lopDays > 0).length;

  return {
    employees: employeePayrollSources.length,
    gross,
    deductions,
    net,
    exceptions,
    bankReady: employeePayrollSources.filter((item) => item.bankReady).length,
  };
}

export function getStudentLedgers() {
  return studentFeeSources.map((student) => {
    const balance = Math.max(student.invoiceTotal - student.paid - student.discount, 0);
    return {
      ...student,
      balance,
      bucket: student.dueDays > 90 ? "90+ days" : student.dueDays > 60 ? "61-90 days" : student.dueDays > 30 ? "31-60 days" : "0-30 days",
      status: balance === 0 ? "Paid" : student.dueDays > 60 ? "Overdue" : "Partial",
    };
  });
}

export function getFeeSummary() {
  const ledgers = getStudentLedgers();
  return {
    expected: ledgers.reduce((sum, item) => sum + item.invoiceTotal, 0),
    collected: ledgers.reduce((sum, item) => sum + item.paid, 0),
    discounts: ledgers.reduce((sum, item) => sum + item.discount, 0),
    due: ledgers.reduce((sum, item) => sum + item.balance, 0),
    overdueCount: ledgers.filter((item) => item.dueDays > 60).length,
  };
}

export function calculatePerformanceIndex(source: PerformanceSource) {
  if (source.role === "Student") {
    return Math.round(source.academicOrQuality * 0.5 + source.attendance * 0.2 + source.behaviorOrDiscipline * 0.1 + source.feedback * 0.1 + source.growth * 0.1);
  }

  if (source.role === "Teacher") {
    return Math.round(source.academicOrQuality * 0.35 + source.feedback * 0.2 + source.growth * 0.2 + source.attendance * 0.1 + source.behaviorOrDiscipline * 0.15);
  }

  return Math.round(source.academicOrQuality * 0.35 + source.attendance * 0.2 + source.feedback * 0.25 + source.growth * 0.1 + source.behaviorOrDiscipline * 0.1);
}

export function getPerformanceScorecards() {
  return performanceSources.map((source) => {
    const index = calculatePerformanceIndex(source);
    return {
      ...source,
      index,
      status: index >= 90 ? "Excellent" : index >= 82 ? "Stable" : index >= 75 ? "Improving" : "Needs Support",
    };
  });
}

export function getRiskAlerts() {
  return getPerformanceScorecards()
    .filter((item) => item.index < 82 || item.attendance < 80 || item.feedback < 80)
    .map((item) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      reason: item.index < 75 ? "Performance index below target" : item.attendance < 80 ? "Attendance below expected" : "Feedback needs review",
      owner: item.role === "Student" ? "Class Teacher" : item.role === "Teacher" ? "HOD" : "Supervisor",
      priority: item.index < 75 ? "High" : "Medium",
      dueDate: "15 May 2026",
    }));
}

export function getAuditEvents() {
  return [
    ["05 May 2026", "Accounts", "Updated payroll run draft"],
    ["05 May 2026", "Class Teacher", "Added improvement note"],
    ["04 May 2026", "Principal", "Approved recognition nomination"],
    ["04 May 2026", "Accounts", "Generated fee collection export"],
  ];
}

export function formatINR(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`;
}
