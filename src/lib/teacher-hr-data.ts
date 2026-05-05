import type { TeacherCoreModule, TeacherCoreRecord } from "@/lib/teacher-core-data";

export const teacherHrModules: TeacherCoreModule[] = [
  {
    slug: "payroll",
    title: "Teacher Payroll",
    description: "Manage salary structure, deductions, net salary, payslips, approvals, and payment status.",
    primaryLabel: "Gross Salary",
    secondaryLabel: "Net Salary",
    scoreLabel: "Cycle",
    records: [
      ["PAY-001", "Anita Sharma", "Mathematics", "Full-time", "Paid", "INR 92,000", "INR 81,400", "HR Payroll", "2026-05-31", "May"],
      ["PAY-002", "Rahul Mehta", "Science", "Full-time", "Processed", "INR 84,000", "INR 74,600", "HR Payroll", "2026-05-31", "May"],
      ["PAY-003", "Priya Nair", "English", "Contract", "Hold", "INR 58,000", "INR 51,200", "Principal Office", "2026-05-31", "May"],
      ["PAY-004", "Imran Khan", "Computer Science", "Full-time", "Draft", "INR 88,000", "INR 77,900", "HR Payroll", "2026-05-31", "May"],
    ].map(toRecord),
  },
  {
    slug: "contract-management",
    title: "Contract Management",
    description: "Track contract type, start/end date, renewal reminders, probation, confirmation, and approval.",
    primaryLabel: "Contract Type",
    secondaryLabel: "Renewal / End",
    scoreLabel: "Notice",
    records: [
      ["CON-001", "Anita Sharma", "Mathematics", "Permanent", "Active", "Permanent", "Renewal not required", "HR Desk", "2026-04-01", "60 days"],
      ["CON-002", "Rahul Mehta", "Science", "Permanent", "Active", "Permanent", "Confirmed", "HR Desk", "2026-04-01", "60 days"],
      ["CON-003", "Priya Nair", "English", "Contract", "Expiring", "Annual contract", "Ends 2026-06-30", "Principal Office", "2026-05-10", "30 days"],
      ["CON-004", "Imran Khan", "Computer Science", "Probation", "Review", "Probation", "Probation ends 2026-07-15", "HR Desk", "2026-05-15", "45 days"],
    ].map(toRecord),
  },
  {
    slug: "promotion-increment-history",
    title: "Promotion & Increment History",
    description: "Manage designation changes, salary revisions, increment history, approvals, and promotion letters.",
    primaryLabel: "Revision",
    secondaryLabel: "Reason",
    scoreLabel: "Increase",
    records: [
      ["INC-001", "Anita Sharma", "Mathematics", "Senior Teacher", "Approved", "INR 82,000 to INR 92,000", "Board result performance", "Principal Office", "2026-04-01", "12%"],
      ["INC-002", "Rahul Mehta", "Science", "Teacher", "Pending", "INR 78,000 to INR 84,000", "Annual increment", "HR Desk", "2026-04-01", "8%"],
      ["INC-003", "Priya Nair", "English", "Contract Teacher", "Review", "INR 52,000 to INR 58,000", "Contract renewal", "Principal Office", "2026-05-01", "10%"],
      ["INC-004", "Imran Khan", "Computer Science", "Senior Teacher", "Approved", "INR 80,000 to INR 88,000", "Project mentoring", "Principal Office", "2026-04-01", "10%"],
    ].map(toRecord),
  },
  {
    slug: "training-development",
    title: "Training & Development",
    description: "Plan training, workshops, certifications, skill upgrades, costs, feedback, and goals.",
    primaryLabel: "Training",
    secondaryLabel: "Skill Area",
    scoreLabel: "Score",
    records: [
      ["TRN-001", "Anita Sharma", "Mathematics", "Senior Faculty", "Completed", "NEP workshop", "Assessment design", "Academic Coordinator", "2026-04-22", "4.8"],
      ["TRN-002", "Rahul Mehta", "Science", "Faculty", "Upcoming", "Lab safety", "Science lab", "Academic Coordinator", "2026-05-20", "Pending"],
      ["TRN-003", "Priya Nair", "English", "Contract", "Completed", "Communication skills", "Student engagement", "HR Desk", "2026-04-18", "4.6"],
      ["TRN-004", "Imran Khan", "Computer Science", "Senior Faculty", "Scheduled", "AI in education", "Digital pedagogy", "IT Coordinator", "2026-06-05", "Pending"],
    ].map(toRecord),
  },
  {
    slug: "background-verification",
    title: "Background Verification",
    description: "Track police, employment, education, reference, address, identity, and document verification.",
    primaryLabel: "Verification",
    secondaryLabel: "Agency / Reference",
    scoreLabel: "Risk",
    records: [
      ["BGV-001", "Anita Sharma", "Mathematics", "Verified", "Clear", "Police + education", "SecureCheck Agency", "HR Desk", "2026-03-12", "Low"],
      ["BGV-002", "Rahul Mehta", "Science", "Verified", "Clear", "Employment + reference", "Internal HR", "HR Desk", "2026-03-14", "Low"],
      ["BGV-003", "Priya Nair", "English", "Pending", "In Progress", "Address verification", "SecureCheck Agency", "HR Desk", "2026-05-11", "Medium"],
      ["BGV-004", "Imran Khan", "Computer Science", "Review", "Document review", "Previous employment", "Internal HR", "Principal Office", "2026-05-16", "Medium"],
    ].map(toRecord),
  },
  {
    slug: "asset-allocation",
    title: "Teacher Asset Allocation",
    description: "Manage laptops, tablets, ID cards, books, lab equipment, keys, returns, and maintenance.",
    primaryLabel: "Asset",
    secondaryLabel: "Condition / Return",
    scoreLabel: "Value",
    records: [
      ["AST-001", "Anita Sharma", "Mathematics", "Full-time", "Issued", "Laptop LAP-101", "Good / Due on exit", "Admin Store", "2026-04-01", "INR 52,000"],
      ["AST-002", "Rahul Mehta", "Science", "Full-time", "Issued", "Lab keys SCI-09", "Good / Active", "Admin Store", "2026-04-03", "INR 8,000"],
      ["AST-003", "Priya Nair", "English", "Contract", "Return Due", "Tablet TAB-014", "Fair / 2026-06-30", "Admin Store", "2026-05-01", "INR 24,000"],
      ["AST-004", "Imran Khan", "Computer Science", "Full-time", "Maintenance", "Laptop LAP-118", "Repair requested", "IT Store", "2026-05-05", "INR 58,000"],
    ].map(toRecord),
  },
  {
    slug: "exit-resignation",
    title: "Teacher Exit / Resignation",
    description: "Track resignation, notice period, clearance, asset return, final settlement, and letters.",
    primaryLabel: "Exit Stage",
    secondaryLabel: "Clearance",
    scoreLabel: "LWD",
    records: [
      ["EXT-001", "Priya Nair", "English", "Contract", "Notice", "Resignation submitted", "Asset return pending", "HR Desk", "2026-05-15", "2026-06-30"],
      ["EXT-002", "Farah Ali", "Social Science", "Former", "Completed", "Exit completed", "Final settlement done", "HR Desk", "2026-03-31", "2026-03-31"],
      ["EXT-003", "Sandeep Rao", "Sports", "Probation", "Review", "Probation exit review", "Documents pending", "Principal Office", "2026-05-18", "2026-06-15"],
      ["EXT-004", "Meera Iyer", "Music", "Part-time", "Draft", "Exit discussion", "Not started", "HR Desk", "2026-05-20", "TBD"],
    ].map(toRecord),
  },
  {
    slug: "former-staff-records",
    title: "Teacher Alumni / Former Staff Records",
    description: "Maintain former staff directory, rehire eligibility, settlements, references, and archived documents.",
    primaryLabel: "Last Designation",
    secondaryLabel: "Exit Reason",
    scoreLabel: "Rehire",
    records: [
      ["ALM-001", "Farah Ali", "Social Science", "Former", "Archived", "Teacher", "Relocation", "HR Archive", "2026-03-31", "Eligible"],
      ["ALM-002", "Sandeep Rao", "Sports", "Former", "Reference", "Sports Coach", "Contract end", "HR Archive", "2025-12-31", "Eligible"],
      ["ALM-003", "Meera Iyer", "Music", "Former", "Archived", "Music Teacher", "Personal reason", "HR Archive", "2025-10-15", "Review"],
      ["ALM-004", "Vikram Sethi", "Computer Science", "Former", "Not Eligible", "IT Teacher", "Policy violation", "HR Archive", "2025-08-20", "No"],
    ].map(toRecord),
  },
];

export function getTeacherHrModule(slug: string) {
  return teacherHrModules.find((module) => module.slug === slug);
}

export function getTeacherHrRecord(moduleSlug: string, recordId: string) {
  const hrModule = getTeacherHrModule(moduleSlug);

  return hrModule?.records.find((record) => record.id === recordId);
}

function toRecord([
  id,
  name,
  department,
  classSection,
  status,
  primary,
  secondary,
  owner,
  date,
  score,
]: string[]): TeacherCoreRecord {
  return {
    id,
    name,
    department,
    classSection,
    status,
    primary,
    secondary,
    owner,
    date,
    score,
  };
}
