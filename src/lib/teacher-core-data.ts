export type TeacherCoreRecord = {
  id: string;
  name: string;
  department: string;
  classSection: string;
  status: string;
  primary: string;
  secondary: string;
  owner: string;
  date: string;
  score: string;
};

export type TeacherCoreModule = {
  slug: string;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  scoreLabel: string;
  records: TeacherCoreRecord[];
};

export const teacherCoreModules: TeacherCoreModule[] = [
  {
    slug: "dashboard",
    title: "Teacher Dashboard",
    description: "Operational overview of teacher availability, workload, attendance, and pending actions.",
    primaryLabel: "Focus Area",
    secondaryLabel: "Current Work",
    scoreLabel: "Health",
    records: [
      ["TD-001", "Anita Sharma", "Mathematics", "Class 10-A", "Active", "Class 10 board prep", "6 periods today", "Principal Office", "2026-05-04", "96%"],
      ["TD-002", "Rahul Mehta", "Science", "Class 9-B", "Active", "Lab supervision", "4 periods today", "Academic Coordinator", "2026-05-04", "91%"],
      ["TD-003", "Priya Nair", "English", "Class 8-C", "On Leave", "Essay review", "Substitution assigned", "HR Desk", "2026-05-04", "78%"],
      ["TD-004", "Imran Khan", "Computer Science", "Class 11-A", "Active", "Project submissions", "5 periods today", "IT Coordinator", "2026-05-04", "94%"],
    ].map(toRecord),
  },
  {
    slug: "profile-management",
    title: "Teacher Profile Management",
    description: "Maintain personal, professional, contact, qualification, and experience details.",
    primaryLabel: "Qualification",
    secondaryLabel: "Experience",
    scoreLabel: "Profile",
    records: [
      ["TP-001", "Anita Sharma", "Mathematics", "Class 10-A", "Verified", "M.Sc Mathematics", "12 years", "HR Desk", "2026-04-20", "100%"],
      ["TP-002", "Rahul Mehta", "Science", "Class 9-B", "Verified", "M.Sc Physics", "9 years", "HR Desk", "2026-04-22", "96%"],
      ["TP-003", "Priya Nair", "English", "Class 8-C", "Pending", "M.A English", "6 years", "Academic Coordinator", "2026-04-28", "82%"],
      ["TP-004", "Farah Ali", "Social Science", "Class 7-A", "Draft", "M.A History", "4 years", "HR Desk", "2026-05-01", "64%"],
    ].map(toRecord),
  },
  {
    slug: "registration",
    title: "Teacher Registration",
    description: "Add new teachers and track onboarding forms, approvals, and joining records.",
    primaryLabel: "Application Stage",
    secondaryLabel: "Joining Plan",
    scoreLabel: "Progress",
    records: [
      ["TR-001", "Neha Kapoor", "Mathematics", "Class 6-A", "Submitted", "Document review", "Joining 2026-06-01", "HR Desk", "2026-05-02", "72%"],
      ["TR-002", "Sandeep Rao", "Sports", "Class 5-B", "Approved", "Offer accepted", "Joining 2026-05-20", "Principal Office", "2026-05-03", "94%"],
      ["TR-003", "Meera Iyer", "Music", "Class 4-A", "Interview", "Demo class pending", "Academic Coordinator", "2026-05-04", "48%"],
      ["TR-004", "Vikram Sethi", "Computer Science", "Class 11-B", "Draft", "Basic form incomplete", "HR Desk", "2026-05-04", "35%"],
    ].map(toRecord),
  },
  {
    slug: "attendance",
    title: "Teacher Attendance",
    description: "Track daily attendance, late marks, absences, leaves, and monthly attendance summaries.",
    primaryLabel: "Attendance",
    secondaryLabel: "Time Log",
    scoreLabel: "Month",
    records: [
      ["TA-001", "Anita Sharma", "Mathematics", "Class 10-A", "Present", "On time", "08:05 in", "Attendance Desk", "2026-05-04", "98%"],
      ["TA-002", "Rahul Mehta", "Science", "Class 9-B", "Late", "Late mark", "08:42 in", "Attendance Desk", "2026-05-04", "91%"],
      ["TA-003", "Priya Nair", "English", "Class 8-C", "Leave", "Approved leave", "Full day", "HR Desk", "2026-05-04", "89%"],
      ["TA-004", "Imran Khan", "Computer Science", "Class 11-A", "Present", "On time", "08:10 in", "Attendance Desk", "2026-05-04", "97%"],
    ].map(toRecord),
  },
  {
    slug: "class-subject-assignment",
    title: "Class & Subject Assignment",
    description: "Assign teachers to classes, sections, subjects, and academic sessions.",
    primaryLabel: "Subject",
    secondaryLabel: "Class & Section",
    scoreLabel: "Load",
    records: [
      ["CSA-001", "Anita Sharma", "Mathematics", "Class 10-A", "Assigned", "Mathematics", "Class 10-A, 10-B", "Academic Coordinator", "2026-04-15", "18 periods"],
      ["CSA-002", "Rahul Mehta", "Science", "Class 9-B", "Assigned", "Physics", "Class 9-A, 9-B", "Academic Coordinator", "2026-04-15", "16 periods"],
      ["CSA-003", "Priya Nair", "English", "Class 8-C", "Review", "English Literature", "Class 8-C", "Academic Coordinator", "2026-04-18", "12 periods"],
      ["CSA-004", "Imran Khan", "Computer Science", "Class 11-A", "Assigned", "Programming", "Class 11-A, 12-A", "IT Coordinator", "2026-04-19", "14 periods"],
    ].map(toRecord),
  },
  {
    slug: "timetable",
    title: "Teacher Timetable",
    description: "Manage weekly schedules, free periods, lectures, and substitution planning.",
    primaryLabel: "Today Schedule",
    secondaryLabel: "Free Period",
    scoreLabel: "Weekly",
    records: [
      ["TT-001", "Anita Sharma", "Mathematics", "Class 10-A", "Balanced", "6 lectures", "Period 5 free", "Timetable Desk", "2026-05-04", "28 periods"],
      ["TT-002", "Rahul Mehta", "Science", "Class 9-B", "Heavy", "7 lectures", "No free period", "Timetable Desk", "2026-05-04", "31 periods"],
      ["TT-003", "Priya Nair", "English", "Class 8-C", "Adjusted", "Substitution active", "Period 2 free", "Timetable Desk", "2026-05-04", "22 periods"],
      ["TT-004", "Imran Khan", "Computer Science", "Class 11-A", "Balanced", "5 lectures", "Period 7 free", "Timetable Desk", "2026-05-04", "25 periods"],
    ].map(toRecord),
  },
  {
    slug: "leave-management",
    title: "Leave Management",
    description: "Handle leave requests, approvals, balances, remarks, and leave history.",
    primaryLabel: "Leave Type",
    secondaryLabel: "Balance",
    scoreLabel: "Days",
    records: [
      ["LM-001", "Priya Nair", "English", "Class 8-C", "Approved", "Casual leave", "8 remaining", "HR Desk", "2026-05-04", "1 day"],
      ["LM-002", "Rahul Mehta", "Science", "Class 9-B", "Pending", "Medical leave", "11 remaining", "Principal Office", "2026-05-06", "2 days"],
      ["LM-003", "Anita Sharma", "Mathematics", "Class 10-A", "Rejected", "Personal leave", "6 remaining", "HR Desk", "2026-05-08", "1 day"],
      ["LM-004", "Imran Khan", "Computer Science", "Class 11-A", "Approved", "Work from home", "4 remaining", "IT Coordinator", "2026-05-10", "1 day"],
    ].map(toRecord),
  },
  {
    slug: "documents",
    title: "Teacher Documents",
    description: "Store and monitor ID proofs, certificates, contracts, resumes, and appointment letters.",
    primaryLabel: "Document",
    secondaryLabel: "Requirement",
    scoreLabel: "Expiry",
    records: [
      ["DOC-001", "Anita Sharma", "Mathematics", "Class 10-A", "Complete", "Qualification certificates", "Verified originals", "HR Desk", "2026-04-20", "No expiry"],
      ["DOC-002", "Rahul Mehta", "Science", "Class 9-B", "Expiring", "ID proof", "Renew before due date", "HR Desk", "2026-05-18", "2026-06-30"],
      ["DOC-003", "Priya Nair", "English", "Class 8-C", "Pending", "Appointment letter", "Signature required", "Principal Office", "2026-05-01", "Open"],
      ["DOC-004", "Farah Ali", "Social Science", "Class 7-A", "Missing", "Experience letter", "Upload required", "HR Desk", "2026-05-03", "Open"],
    ].map(toRecord),
  },
  {
    slug: "health-emergency-details",
    title: "Health & Emergency Details",
    description: "Maintain medical notes, blood group, allergies, emergency contacts, and safety details.",
    primaryLabel: "Health Info",
    secondaryLabel: "Emergency Contact",
    scoreLabel: "Updated",
    records: [
      ["HE-001", "Anita Sharma", "Mathematics", "Class 10-A", "Updated", "Blood group B+", "Raj Sharma", "HR Desk", "2026-04-10", "2026"],
      ["HE-002", "Rahul Mehta", "Science", "Class 9-B", "Updated", "No allergies", "Kavita Mehta", "HR Desk", "2026-04-13", "2026"],
      ["HE-003", "Priya Nair", "English", "Class 8-C", "Review", "Asthma note", "Suresh Nair", "HR Desk", "2026-05-01", "2025"],
      ["HE-004", "Imran Khan", "Computer Science", "Class 11-A", "Missing", "Blood group pending", "Not provided", "HR Desk", "2026-05-04", "Open"],
    ].map(toRecord),
  },
];

export function getTeacherCoreModule(slug: string) {
  return teacherCoreModules.find((module) => module.slug === slug);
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
