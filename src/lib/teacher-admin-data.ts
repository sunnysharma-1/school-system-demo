import type { TeacherCoreModule, TeacherCoreRecord } from "@/lib/teacher-core-data";

export const teacherAdminModules: TeacherCoreModule[] = [
  {
    slug: "login-permissions",
    title: "Teacher Login & Permissions",
    description: "Manage teacher portal access, roles, permissions, login status, MFA, and account security.",
    primaryLabel: "Role",
    secondaryLabel: "Permission Scope",
    scoreLabel: "Security",
    records: [
      ["ADM-001", "Anita Sharma", "Mathematics", "Teacher Portal", "Active", "Teacher", "Attendance, lesson plans, reports", "System Admin", "2026-05-04", "MFA On"],
      ["ADM-002", "Rahul Mehta", "Science", "Teacher Portal", "Active", "Department Lead", "Timetable, substitution, reports", "System Admin", "2026-05-04", "MFA On"],
      ["ADM-003", "Priya Nair", "English", "Teacher Portal", "Limited", "Contract Teacher", "Lesson plans, feedback", "HR Desk", "2026-05-04", "MFA Pending"],
      ["ADM-004", "Imran Khan", "Computer Science", "Teacher Portal", "Active", "IT Coordinator", "Academic, reports, admin tools", "System Admin", "2026-05-04", "MFA On"],
    ].map(toRecord),
  },
  {
    slug: "task-management",
    title: "Teacher Task Management",
    description: "Assign, track, prioritize, and follow up teacher tasks, deadlines, owners, and completion status.",
    primaryLabel: "Task",
    secondaryLabel: "Due / Owner",
    scoreLabel: "Priority",
    records: [
      ["TSK-001", "Anita Sharma", "Mathematics", "Class 10-A", "Open", "Prepare board revision plan", "Due 2026-05-10", "Academic Coordinator", "2026-05-04", "High"],
      ["TSK-002", "Rahul Mehta", "Science", "Class 9-B", "In Progress", "Update lab safety checklist", "Due 2026-05-08", "Principal Office", "2026-05-04", "Medium"],
      ["TSK-003", "Priya Nair", "English", "Class 8-C", "Completed", "Submit reading club report", "Closed 2026-05-03", "Academic Coordinator", "2026-05-03", "Low"],
      ["TSK-004", "Imran Khan", "Computer Science", "Class 11-A", "Open", "Review project submissions", "Due 2026-05-12", "IT Coordinator", "2026-05-04", "Medium"],
    ].map(toRecord),
  },
  {
    slug: "complaints-grievance",
    title: "Teacher Complaints / Grievance",
    description: "Record grievances, complaints, categories, priority, resolution owner, escalation, and closure status.",
    primaryLabel: "Category",
    secondaryLabel: "Issue Summary",
    scoreLabel: "Priority",
    records: [
      ["GRV-001", "Anita Sharma", "Mathematics", "HR", "Closed", "Resource request", "Requested extra board practice material", "HR Desk", "2026-05-01", "Low"],
      ["GRV-002", "Rahul Mehta", "Science", "Facilities", "Open", "Lab equipment", "Microscope maintenance pending", "Admin Office", "2026-05-03", "Medium"],
      ["GRV-003", "Priya Nair", "English", "Payroll", "Review", "Contract payment", "Clarification on deduction", "Finance Desk", "2026-05-04", "High"],
      ["GRV-004", "Imran Khan", "Computer Science", "IT", "In Progress", "Lab network", "Network drops in computer lab", "IT Desk", "2026-05-04", "High"],
    ].map(toRecord),
  },
  {
    slug: "reports",
    title: "Reports",
    description: "Generate teacher module reports, exports, dashboards, audit logs, and management summaries.",
    primaryLabel: "Report Type",
    secondaryLabel: "Report Scope",
    scoreLabel: "Format",
    records: [
      ["RPT-001", "Anita Sharma", "Mathematics", "Class 10-A", "Ready", "Teacher profile report", "Profile, attendance, performance", "Reports Desk", "2026-05-04", "PDF"],
      ["RPT-002", "Rahul Mehta", "Science", "Class 9-B", "Ready", "Academic workload report", "Timetable, duties, workload", "Reports Desk", "2026-05-04", "Excel"],
      ["RPT-003", "Priya Nair", "English", "Class 8-C", "Scheduled", "Payroll summary", "Payroll, contracts, exit", "Finance Desk", "2026-05-05", "PDF"],
      ["RPT-004", "Imran Khan", "Computer Science", "Class 11-A", "Ready", "Audit activity report", "Permissions, tasks, changes", "System Admin", "2026-05-04", "CSV"],
    ].map(toRecord),
  },
];

export function getTeacherAdminModule(slug: string) {
  return teacherAdminModules.find((module) => module.slug === slug);
}

export function getTeacherAdminRecord(moduleSlug: string, recordId: string) {
  const adminModule = getTeacherAdminModule(moduleSlug);

  return adminModule?.records.find((record) => record.id === recordId);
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
  return { id, name, department, classSection, status, primary, secondary, owner, date, score };
}
