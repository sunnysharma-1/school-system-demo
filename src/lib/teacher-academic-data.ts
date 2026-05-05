import type { TeacherCoreModule, TeacherCoreRecord } from "@/lib/teacher-core-data";

export const teacherAcademicModules: TeacherCoreModule[] = [
  {
    slug: "workload-management",
    title: "Teacher Workload Management",
    description: "Track weekly periods, extra duties, class responsibilities, and workload balance.",
    primaryLabel: "Workload",
    secondaryLabel: "Extra Duty",
    scoreLabel: "Weekly Load",
    records: [
      ["WM-001", "Anita Sharma", "Mathematics", "Class 10-A", "Balanced", "28 periods", "Board prep mentor", "Academic Coordinator", "2026-05-04", "82%"],
      ["WM-002", "Rahul Mehta", "Science", "Class 9-B", "Heavy", "31 periods", "Lab supervision", "Academic Coordinator", "2026-05-04", "94%"],
      ["WM-003", "Priya Nair", "English", "Class 8-C", "Balanced", "22 periods", "Reading club", "Academic Coordinator", "2026-05-04", "71%"],
      ["WM-004", "Imran Khan", "Computer Science", "Class 11-A", "Review", "25 periods", "Project mentor", "IT Coordinator", "2026-05-04", "78%"],
    ].map(toRecord),
  },
  {
    slug: "substitution-management",
    title: "Substitution Management",
    description: "Assign substitute teachers when a teacher is absent, on leave, or unavailable.",
    primaryLabel: "Absent Teacher",
    secondaryLabel: "Substitute Plan",
    scoreLabel: "Periods",
    records: [
      ["SM-001", "Rahul Mehta", "Science", "Class 9-B", "Pending", "Priya Nair absent", "Rahul covers Period 2", "Timetable Desk", "2026-05-04", "1"],
      ["SM-002", "Anita Sharma", "Mathematics", "Class 10-A", "Assigned", "Class test support", "Anita covers Period 5", "Academic Coordinator", "2026-05-04", "1"],
      ["SM-003", "Imran Khan", "Computer Science", "Class 11-A", "Assigned", "Lab teacher unavailable", "Imran covers lab", "IT Coordinator", "2026-05-05", "2"],
      ["SM-004", "Priya Nair", "English", "Class 8-C", "Review", "Rahul late arrival", "Priya backup slot", "Timetable Desk", "2026-05-05", "1"],
    ].map(toRecord),
  },
  {
    slug: "class-teacher-management",
    title: "Class Teacher Management",
    description: "Manage class teacher responsibility, sections, student follow-up, and class-level duties.",
    primaryLabel: "Class Role",
    secondaryLabel: "Responsibility",
    scoreLabel: "Students",
    records: [
      ["CT-001", "Anita Sharma", "Mathematics", "Class 10-A", "Active", "Class Teacher", "Board class coordination", "Principal Office", "2026-04-10", "42"],
      ["CT-002", "Rahul Mehta", "Science", "Class 9-B", "Active", "Class Teacher", "Attendance follow-up", "Principal Office", "2026-04-10", "39"],
      ["CT-003", "Priya Nair", "English", "Class 8-C", "Active", "Class Teacher", "Parent updates", "Academic Coordinator", "2026-04-10", "36"],
      ["CT-004", "Imran Khan", "Computer Science", "Class 11-A", "Active", "Class Teacher", "Project tracking", "Principal Office", "2026-04-10", "34"],
    ].map(toRecord),
  },
  {
    slug: "exam-duty-assignment",
    title: "Exam Duty Assignment",
    description: "Assign invigilation, paper checking, result preparation, and exam room duties.",
    primaryLabel: "Exam Duty",
    secondaryLabel: "Room / Task",
    scoreLabel: "Slots",
    records: [
      ["ED-001", "Anita Sharma", "Mathematics", "Class 10-A", "Assigned", "Invigilation", "Room 201", "Exam Cell", "2026-05-12", "3"],
      ["ED-002", "Rahul Mehta", "Science", "Class 9-B", "Assigned", "Paper checking", "Science papers", "Exam Cell", "2026-05-14", "2"],
      ["ED-003", "Priya Nair", "English", "Class 8-C", "Pending", "Result entry", "English marks", "Exam Cell", "2026-05-18", "1"],
      ["ED-004", "Imran Khan", "Computer Science", "Class 11-A", "Assigned", "Lab exam duty", "Computer Lab", "Exam Cell", "2026-05-16", "2"],
    ].map(toRecord),
  },
  {
    slug: "lesson-planning",
    title: "Lesson Planning",
    description: "Create and review daily or weekly lesson plans by class, subject, chapter, and objective.",
    primaryLabel: "Lesson Plan",
    secondaryLabel: "Chapter / Topic",
    scoreLabel: "Coverage",
    records: [
      ["LP-001", "Anita Sharma", "Mathematics", "Class 10-A", "Approved", "Weekly plan", "Quadratic equations", "Academic Coordinator", "2026-05-04", "76%"],
      ["LP-002", "Rahul Mehta", "Science", "Class 9-B", "Submitted", "Lab lesson", "Laws of motion", "Academic Coordinator", "2026-05-04", "68%"],
      ["LP-003", "Priya Nair", "English", "Class 8-C", "Draft", "Reading plan", "Poetry analysis", "Academic Coordinator", "2026-05-04", "54%"],
      ["LP-004", "Imran Khan", "Computer Science", "Class 11-A", "Approved", "Project lesson", "Functions", "IT Coordinator", "2026-05-04", "81%"],
    ].map(toRecord),
  },
  {
    slug: "syllabus-tracking",
    title: "Syllabus Tracking",
    description: "Track syllabus completion percentage, pending chapters, revision, and class progress.",
    primaryLabel: "Syllabus Area",
    secondaryLabel: "Pending Work",
    scoreLabel: "Complete",
    records: [
      ["ST-001", "Anita Sharma", "Mathematics", "Class 10-A", "On Track", "Algebra", "2 chapters pending", "Academic Coordinator", "2026-05-04", "78%"],
      ["ST-002", "Rahul Mehta", "Science", "Class 9-B", "Behind", "Physics", "3 labs pending", "Academic Coordinator", "2026-05-04", "61%"],
      ["ST-003", "Priya Nair", "English", "Class 8-C", "On Track", "Literature", "Poetry revision", "Academic Coordinator", "2026-05-04", "72%"],
      ["ST-004", "Imran Khan", "Computer Science", "Class 11-A", "Ahead", "Programming", "Project review only", "IT Coordinator", "2026-05-04", "84%"],
    ].map(toRecord),
  },
  {
    slug: "parent-meeting-records",
    title: "Parent Meeting Records",
    description: "Record PTM schedules, teacher remarks, parent discussions, follow-ups, and outcomes.",
    primaryLabel: "Meeting Type",
    secondaryLabel: "Discussion",
    scoreLabel: "Follow-ups",
    records: [
      ["PM-001", "Anita Sharma", "Mathematics", "Class 10-A", "Completed", "PTM", "Board exam readiness", "Class Teacher", "2026-05-02", "4"],
      ["PM-002", "Rahul Mehta", "Science", "Class 9-B", "Scheduled", "Parent call", "Lab attendance", "Class Teacher", "2026-05-06", "2"],
      ["PM-003", "Priya Nair", "English", "Class 8-C", "Completed", "PTM", "Reading improvement", "Class Teacher", "2026-05-03", "3"],
      ["PM-004", "Imran Khan", "Computer Science", "Class 11-A", "Pending", "Counselling", "Project submission delay", "Class Teacher", "2026-05-07", "5"],
    ].map(toRecord),
  },
  {
    slug: "communication",
    title: "Communication",
    description: "Manage teacher messages, announcements, class updates, and parent communication logs.",
    primaryLabel: "Channel",
    secondaryLabel: "Message Purpose",
    scoreLabel: "Sent",
    records: [
      ["CO-001", "Anita Sharma", "Mathematics", "Class 10-A", "Sent", "Class notice", "Exam practice sheet", "Admin Desk", "2026-05-04", "42"],
      ["CO-002", "Rahul Mehta", "Science", "Class 9-B", "Draft", "Parent message", "Lab kit reminder", "Admin Desk", "2026-05-04", "0"],
      ["CO-003", "Priya Nair", "English", "Class 8-C", "Sent", "Announcement", "Reading assignment", "Admin Desk", "2026-05-04", "36"],
      ["CO-004", "Imran Khan", "Computer Science", "Class 11-A", "Scheduled", "Class update", "Project deadline", "IT Coordinator", "2026-05-05", "34"],
    ].map(toRecord),
  },
];

export function getTeacherAcademicModule(slug: string) {
  return teacherAcademicModules.find((module) => module.slug === slug);
}

export function getTeacherAcademicRecord(moduleSlug: string, recordId: string) {
  const academicModule = getTeacherAcademicModule(moduleSlug);

  return academicModule?.records.find((record) => record.id === recordId);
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
