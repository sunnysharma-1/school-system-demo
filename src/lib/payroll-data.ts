export type PayrollRecord = {
  id: string;
  name: string;
  category: string;
  department: string;
  status: string;
  primary: string;
  secondary: string;
  amount: string;
  owner: string;
  date: string;
};

export type PayrollModule = {
  slug: string;
  title: string;
  group: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  amountLabel: string;
  actionLabel: string;
  features: string[];
  records: PayrollRecord[];
};

const people = [
  ["Anita Sharma", "Teacher", "Mathematics"],
  ["Rahul Mehta", "Teacher", "Science"],
  ["Ramesh Kumar", "Staff", "Administration"],
  ["Kavita Rao", "Staff", "Library"],
  ["Aarav Patel", "Student", "Class 10-A"],
  ["Diya Sharma", "Student", "Class 9-B"],
];

const moduleDefinitions = [
  [
    "overview",
    "Payroll Overview",
    "Command Center",
    "One screen for salary runs, student fee collection, pending approvals, overdue dues, and finance alerts.",
    "Cycle",
    "Focus Area",
    "Amount",
    "Review Overview",
    ["Live KPIs", "Approval alerts", "Cashflow view", "Quick exports"],
  ],
  [
    "employee-payroll",
    "Employee Payroll",
    "Teacher & Staff Payroll",
    "Teacher and staff salary register with gross pay, deductions, net payable, payment mode, and status.",
    "Gross Pay",
    "Net Pay",
    "Salary",
    "Open Payroll",
    ["Employee ledger", "Net salary", "Payment status", "Department filter"],
  ],
  [
    "salary-structures",
    "Salary Structures",
    "Teacher & Staff Payroll",
    "Reusable salary templates for basic salary, allowances, PF, ESI, tax, overtime, and effective dates.",
    "Basic",
    "Deduction Rule",
    "Gross",
    "Update Structure",
    ["Basic salary", "Allowances", "Deductions", "Effective date"],
  ],
  [
    "attendance-salary",
    "Attendance Salary",
    "Teacher & Staff Payroll",
    "Connect attendance, paid leave, unpaid leave, late marks, overtime, and loss of pay to monthly salary.",
    "Attendance",
    "Leave Impact",
    "Impact",
    "Calculate Salary",
    ["Present days", "LOP days", "Overtime", "Exception list"],
  ],
  [
    "allowances-deductions",
    "Allowances & Deductions",
    "Teacher & Staff Payroll",
    "Manage exam duty allowance, transport allowance, bonus, PF, ESI, tax, advances, and manual recoveries.",
    "Allowance",
    "Deduction",
    "Net Impact",
    "Adjust Payroll",
    ["Allowances", "Recoveries", "Tax", "Approval notes"],
  ],
  [
    "advances-loans",
    "Advances & Loans",
    "Teacher & Staff Payroll",
    "Track employee advances, loan approvals, repayment schedules, monthly deductions, and closing balance.",
    "Loan",
    "Installment",
    "Balance",
    "Add Advance",
    ["Request approval", "Installment plan", "Deduction link", "Balance tracking"],
  ],
  [
    "process-payroll",
    "Process Payroll",
    "Teacher & Staff Payroll",
    "Monthly run workflow to load employees, fetch attendance, apply structures, review exceptions, approve, and lock payroll.",
    "Run Step",
    "Exception",
    "Net Payable",
    "Run Payroll",
    ["Draft run", "Exception review", "Approval", "Payroll lock"],
  ],
  [
    "payslips",
    "Payslips",
    "Teacher & Staff Payroll",
    "Generate printable salary slips with earnings, deductions, attendance summary, payment reference, and archive.",
    "Payslip",
    "Payment Ref",
    "Net Pay",
    "Generate Payslip",
    ["PDF preview", "Print", "Email/share", "Archive"],
  ],
  [
    "bank-payments",
    "Bank Payments",
    "Teacher & Staff Payroll",
    "Prepare bank transfer file with account details, IFSC, net salary, transaction reference, and payment status.",
    "Bank File",
    "Transaction",
    "Transfer",
    "Prepare Bank File",
    ["Bank export", "IFSC check", "Reference IDs", "Paid marking"],
  ],
  [
    "fee-structures",
    "Fee Structures",
    "Student Fee Management",
    "Class-wise and service-wise fee structures for tuition, admission, exams, transport, hostel, activity, and late fees.",
    "Fee Head",
    "Frequency",
    "Fee",
    "Update Fee",
    ["Class fee", "Transport fee", "Hostel fee", "Due dates"],
  ],
  [
    "student-fee-profiles",
    "Student Fee Profiles",
    "Student Fee Management",
    "Student ledger with assigned fee plan, installments, discounts, scholarships, receipts, and pending dues.",
    "Fee Plan",
    "Due Status",
    "Balance",
    "Open Ledger",
    ["Student ledger", "Installments", "Discounts", "Receipt history"],
  ],
  [
    "invoices",
    "Invoices",
    "Student Fee Management",
    "Generate monthly, quarterly, annual, and custom invoices with due dates, fee heads, discounts, and late fee rules.",
    "Invoice",
    "Due Date",
    "Invoice Total",
    "Create Invoice",
    ["Bulk invoices", "Custom invoice", "Due date", "Late fee rule"],
  ],
  [
    "payments-receipts",
    "Payments & Receipts",
    "Student Fee Management",
    "Collect payments by cash, UPI, card, bank transfer, cheque, or gateway and generate receipts instantly.",
    "Payment Mode",
    "Receipt",
    "Collected",
    "Collect Payment",
    ["Payment entry", "Receipt print", "Gateway refs", "Balance update"],
  ],
  [
    "discounts-scholarships",
    "Discounts & Scholarships",
    "Student Fee Management",
    "Approve sibling discounts, merit scholarships, staff child concessions, need-based waivers, and sponsor support.",
    "Discount Type",
    "Approval",
    "Concession",
    "Approve Discount",
    ["Eligibility", "Approval flow", "Waiver amount", "Invoice link"],
  ],
  [
    "dues-defaulters",
    "Dues & Defaulters",
    "Student Fee Management",
    "Track unpaid dues by class, fee head, age bucket, parent follow-up, reminders, and promised payment date.",
    "Due Bucket",
    "Follow-up",
    "Due",
    "Send Reminder",
    ["Aging buckets", "Parent reminders", "Promise date", "Due notice"],
  ],
  [
    "refunds",
    "Refunds",
    "Student Fee Management",
    "Manage admission cancellations, excess payments, service stop refunds, deposits, approvals, and refund payment status.",
    "Refund Type",
    "Approval",
    "Refund",
    "Process Refund",
    ["Refund reason", "Approval", "Payment mode", "Audit trail"],
  ],
  [
    "reports",
    "Payroll Reports",
    "Reports & Audit",
    "Daily collection, monthly salary, department salary, dues, discounts, bank payments, tax, and audit reports.",
    "Report",
    "Scope",
    "Value",
    "Generate Report",
    ["Salary reports", "Fee reports", "Tax reports", "Audit export"],
  ],
] as const;

function createRecords(slug: string, group: string): PayrollRecord[] {
  return people.map(([name, category, department], index) => {
    const isStudent = category === "Student";
    const amount = isStudent ? `INR ${(18 + index * 4).toFixed(0)},000` : `INR ${(42 + index * 6).toFixed(0)},500`;
    const statuses = group === "Reports & Audit"
      ? ["Ready", "Scheduled", "Ready", "Review"]
      : isStudent
        ? ["Paid", "Partial", "Overdue", "Paid"]
        : ["Approved", "Draft", "Paid", "Review"];

    return {
      id: `${slug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`,
      name,
      category,
      department,
      status: statuses[index % statuses.length],
      primary: isStudent ? ["Quarter 1", "Annual Plan", "Transport", "Hostel"][index % 4] : ["May 2026", "Grade B", "Overtime", "PF/ESI"][index % 4],
      secondary: isStudent ? ["Receipt ready", "Reminder sent", "Discount linked", "Due soon"][index % 4] : ["Bank transfer", "Needs review", "Payslip ready", "Approval pending"][index % 4],
      amount,
      owner: ["HR", "Accounts", "Admin", "Principal"][index % 4],
      date: `${String(5 + index).padStart(2, "0")} May 2026`,
    };
  });
}

export const payrollModules: PayrollModule[] = moduleDefinitions.map(
  ([slug, title, group, description, primaryLabel, secondaryLabel, amountLabel, actionLabel, features]) => ({
    slug,
    title,
    group,
    description,
    primaryLabel,
    secondaryLabel,
    amountLabel,
    actionLabel,
    features: [...features],
    records: createRecords(slug, group),
  }),
);

export const payrollGroups = Array.from(new Set(payrollModules.map((module) => module.group)));

export function getPayrollModule(slug: string) {
  return payrollModules.find((module) => module.slug === slug);
}
