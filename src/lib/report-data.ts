import {
  calculateEmployeeNetPay,
  employeePayrollSources,
  formatINR,
  getAuditEvents,
  getFeeSummary,
  getPayrollRunSummary,
  getPerformanceScorecards,
  getRiskAlerts,
  getStudentLedgers,
} from "@/lib/erp-store";

export type ReportModule = {
  slug: string;
  title: string;
  group: string;
  description: string;
  actionLabel: string;
  columns: string[];
  rows: string[][];
  features: string[];
};

const payroll = getPayrollRunSummary();
const fee = getFeeSummary();
const ledgers = getStudentLedgers();
const scorecards = getPerformanceScorecards();
const risks = getRiskAlerts();

const reportDefinitions: Omit<ReportModule, "rows">[] = [
  {
    slug: "overview",
    title: "Reports Overview",
    group: "Command Center",
    description: "School-wide reporting dashboard for finance, attendance, payroll, performance, risks, audit, and exports.",
    actionLabel: "Generate Overview",
    columns: ["Area", "Value", "Status", "Owner"],
    features: ["Live summary", "Report queue", "Export center", "Audit feed"],
  },
  {
    slug: "daily-collection",
    title: "Daily Fee Collection",
    group: "Finance Reports",
    description: "Daily student fee collections by payment status, class, parent, balance, and receipt state.",
    actionLabel: "Export Collection",
    columns: ["Student", "Class", "Collected", "Balance", "Status"],
    features: ["Payment mode", "Receipt state", "Class filter", "CSV export"],
  },
  {
    slug: "dues-report",
    title: "Pending Dues Report",
    group: "Finance Reports",
    description: "Student dues by aging bucket, class, parent, balance, and follow-up priority.",
    actionLabel: "Export Dues",
    columns: ["Student", "Class", "Bucket", "Balance", "Parent"],
    features: ["Aging bucket", "Parent follow-up", "Due notice", "Export"],
  },
  {
    slug: "payroll-summary",
    title: "Payroll Summary",
    group: "Payroll Reports",
    description: "Monthly teacher and staff payroll with gross, deductions, net pay, attendance, and bank readiness.",
    actionLabel: "Export Payroll",
    columns: ["Employee", "Role", "Department", "Net Pay", "Bank"],
    features: ["Net salary", "Attendance impact", "Bank status", "Payslip links"],
  },
  {
    slug: "salary-deductions",
    title: "Salary Deductions",
    group: "Payroll Reports",
    description: "Employee deductions, loans, loss of pay, overtime, and net salary impact.",
    actionLabel: "Export Deductions",
    columns: ["Employee", "Deductions", "Loan", "LOP Days", "Net Pay"],
    features: ["Loan deduction", "LOP", "Overtime", "Net impact"],
  },
  {
    slug: "student-performance",
    title: "Student Performance Report",
    group: "Performance Reports",
    description: "Student performance index, academic score, attendance, growth, and support status.",
    actionLabel: "Export Students",
    columns: ["Student", "Class", "Index", "Attendance", "Status"],
    features: ["Scorecard", "Growth", "Attendance link", "Support status"],
  },
  {
    slug: "teacher-performance",
    title: "Teacher Performance Report",
    group: "Performance Reports",
    description: "Teacher impact, attendance, feedback, growth, and final performance index.",
    actionLabel: "Export Teachers",
    columns: ["Teacher", "Department", "Index", "Feedback", "Status"],
    features: ["Impact score", "Feedback", "Observation", "Goals"],
  },
  {
    slug: "staff-performance",
    title: "Staff Performance Report",
    group: "Performance Reports",
    description: "Staff task quality, attendance, feedback, service quality, and review status.",
    actionLabel: "Export Staff",
    columns: ["Staff", "Department", "Index", "Attendance", "Status"],
    features: ["Task quality", "Punctuality", "Supervisor review", "Training"],
  },
  {
    slug: "risk-alerts",
    title: "Risk Alert Report",
    group: "Insights & Audit",
    description: "At-risk students, teachers, and staff with reason, owner, priority, and due date.",
    actionLabel: "Export Risks",
    columns: ["Name", "Role", "Reason", "Priority", "Owner"],
    features: ["Severity", "Owner", "Due date", "Resolution"],
  },
  {
    slug: "audit-trail",
    title: "Audit Trail Report",
    group: "Insights & Audit",
    description: "Recent finance, performance, approval, and export activity across the ERP.",
    actionLabel: "Export Audit",
    columns: ["Date", "Owner", "Action", "Module", "Status"],
    features: ["Who changed", "When", "Action", "Export"],
  },
  {
    slug: "management-summary",
    title: "Management Summary",
    group: "Insights & Audit",
    description: "Principal-ready summary of payroll, fees, performance, risks, and operational health.",
    actionLabel: "Generate Summary",
    columns: ["Metric", "Value", "Signal", "Next Action"],
    features: ["Principal view", "Finance summary", "Performance summary", "Risk summary"],
  },
];

export const reportModules: ReportModule[] = reportDefinitions.map((definition) => ({
  ...definition,
  rows: createRows(definition.slug),
}));

export const reportGroups = Array.from(new Set(reportModules.map((module) => module.group)));

export function getReportModule(slug: string) {
  return reportModules.find((module) => module.slug === slug);
}

function createRows(slug: string) {
  if (slug === "overview") {
    return [
      ["Payroll Net", formatINR(payroll.net), `${payroll.exceptions} exceptions`, "Accounts"],
      ["Fee Collection", formatINR(fee.collected), `${formatINR(fee.due)} due`, "Accounts"],
      ["Performance", `${average(scorecards.map((item) => item.index))}%`, `${risks.length} risks`, "Principal"],
      ["Audit", `${getAuditEvents().length} events`, "Ready", "Admin"],
    ];
  }

  if (slug === "daily-collection") {
    return ledgers.map((item) => [item.name, item.classSection, formatINR(item.paid), formatINR(item.balance), item.status]);
  }

  if (slug === "dues-report") {
    return ledgers.map((item) => [item.name, item.classSection, item.bucket, formatINR(item.balance), item.parent]);
  }

  if (slug === "payroll-summary") {
    return employeePayrollSources.map((item) => [item.name, item.role, item.department, formatINR(calculateEmployeeNetPay(item)), item.bankReady ? "Ready" : "Missing"]);
  }

  if (slug === "salary-deductions") {
    return employeePayrollSources.map((item) => [item.name, formatINR(item.deductions), formatINR(item.loanDeduction), String(item.lopDays), formatINR(calculateEmployeeNetPay(item))]);
  }

  if (slug === "student-performance") {
    return scorecards.filter((item) => item.role === "Student").map((item) => [item.name, item.group, `${item.index}%`, `${item.attendance}%`, item.status]);
  }

  if (slug === "teacher-performance") {
    return scorecards.filter((item) => item.role === "Teacher").map((item) => [item.name, item.group, `${item.index}%`, `${item.feedback}%`, item.status]);
  }

  if (slug === "staff-performance") {
    return scorecards.filter((item) => item.role === "Staff").map((item) => [item.name, item.group, `${item.index}%`, `${item.attendance}%`, item.status]);
  }

  if (slug === "risk-alerts") {
    return risks.map((item) => [item.name, item.role, item.reason, item.priority, item.owner]);
  }

  if (slug === "audit-trail") {
    return getAuditEvents().map(([date, owner, action]) => [date, owner, action, action.includes("payroll") || action.includes("fee") ? "Finance" : "Performance", "Logged"]);
  }

  return [
    ["Payroll Health", formatINR(payroll.net), payroll.exceptions > 0 ? "Review" : "Ready", "Review exceptions"],
    ["Fee Health", `${Math.round(fee.collected / fee.expected * 100)}%`, fee.due > 0 ? "Follow-up" : "Ready", "Send reminders"],
    ["Performance Health", `${average(scorecards.map((item) => item.index))}%`, risks.length > 0 ? "Watch" : "Strong", "Review risks"],
    ["Audit Health", `${getAuditEvents().length} events`, "Ready", "Export audit"],
  ];
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}
