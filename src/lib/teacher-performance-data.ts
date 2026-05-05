import type { TeacherCoreModule, TeacherCoreRecord } from "@/lib/teacher-core-data";

export const teacherPerformanceModules: TeacherCoreModule[] = [
  {
    slug: "performance-management",
    title: "Performance Management",
    description: "Track teacher goals, KPIs, student outcomes, review cycles, ratings, and improvement plans.",
    primaryLabel: "Review Area",
    secondaryLabel: "Goal / KPI",
    scoreLabel: "Rating",
    records: [
      ["PER-001", "Anita Sharma", "Mathematics", "Class 10-A", "Excellent", "Annual review", "Board result improvement", "Principal Office", "2026-05-01", "4.8"],
      ["PER-002", "Rahul Mehta", "Science", "Class 9-B", "Good", "Quarterly review", "Lab engagement", "Academic Coordinator", "2026-05-02", "4.3"],
      ["PER-003", "Priya Nair", "English", "Class 8-C", "Excellent", "Annual review", "Reading growth", "Principal Office", "2026-05-03", "4.7"],
      ["PER-004", "Imran Khan", "Computer Science", "Class 11-A", "Good", "Project review", "Student project completion", "IT Coordinator", "2026-05-04", "4.5"],
    ].map(toRecord),
  },
  {
    slug: "teacher-feedback",
    title: "Teacher Feedback",
    description: "Collect student, parent, peer, coordinator, and principal feedback with sentiment and action items.",
    primaryLabel: "Feedback Source",
    secondaryLabel: "Feedback Theme",
    scoreLabel: "Score",
    records: [
      ["FDB-001", "Anita Sharma", "Mathematics", "Class 10-A", "Positive", "Student feedback", "Clear explanations", "Academic Coordinator", "2026-05-04", "96%"],
      ["FDB-002", "Rahul Mehta", "Science", "Class 9-B", "Review", "Parent feedback", "Lab communication", "Principal Office", "2026-05-04", "82%"],
      ["FDB-003", "Priya Nair", "English", "Class 8-C", "Positive", "Peer feedback", "Reading activities", "Academic Coordinator", "2026-05-04", "94%"],
      ["FDB-004", "Imran Khan", "Computer Science", "Class 11-A", "Positive", "Student feedback", "Project mentoring", "IT Coordinator", "2026-05-04", "91%"],
    ].map(toRecord),
  },
  {
    slug: "observation-inspection",
    title: "Observation / Inspection",
    description: "Record classroom observations, inspection notes, teaching quality, compliance, and follow-up actions.",
    primaryLabel: "Observation Type",
    secondaryLabel: "Finding",
    scoreLabel: "Score",
    records: [
      ["OBS-001", "Anita Sharma", "Mathematics", "Class 10-A", "Completed", "Classroom observation", "Strong board prep", "Principal Office", "2026-05-06", "95%"],
      ["OBS-002", "Rahul Mehta", "Science", "Class 9-B", "Follow-up", "Lab inspection", "Safety checklist pending", "Academic Coordinator", "2026-05-07", "78%"],
      ["OBS-003", "Priya Nair", "English", "Class 8-C", "Completed", "Teaching observation", "High student participation", "Principal Office", "2026-05-08", "93%"],
      ["OBS-004", "Imran Khan", "Computer Science", "Class 11-A", "Scheduled", "Lab observation", "Project demo review", "IT Coordinator", "2026-05-09", "Pending"],
    ].map(toRecord),
  },
  {
    slug: "awards-achievements",
    title: "Teacher Awards & Achievements",
    description: "Track recognitions, certificates, awards, academic contributions, publications, and achievements.",
    primaryLabel: "Achievement",
    secondaryLabel: "Recognition",
    scoreLabel: "Year",
    records: [
      ["AWR-001", "Anita Sharma", "Mathematics", "Class 10-A", "Approved", "Best Result Mentor", "Annual excellence award", "Principal Office", "2026-04-20", "2026"],
      ["AWR-002", "Rahul Mehta", "Science", "Class 9-B", "Nominated", "Science Fair Mentor", "District science fair", "Academic Coordinator", "2026-04-22", "2026"],
      ["AWR-003", "Priya Nair", "English", "Class 8-C", "Approved", "Reading Program Lead", "Literacy initiative", "Principal Office", "2026-04-25", "2026"],
      ["AWR-004", "Imran Khan", "Computer Science", "Class 11-A", "Approved", "Project Showcase", "Inter-school tech event", "IT Coordinator", "2026-04-28", "2026"],
    ].map(toRecord),
  },
  {
    slug: "disciplinary-remarks",
    title: "Disciplinary / Remarks",
    description: "Manage warnings, complaints, appreciation notes, internal remarks, follow-ups, and closure status.",
    primaryLabel: "Remark Type",
    secondaryLabel: "Summary",
    scoreLabel: "Priority",
    records: [
      ["DRM-001", "Anita Sharma", "Mathematics", "Class 10-A", "Closed", "Appreciation", "Excellent parent communication", "Principal Office", "2026-05-01", "Low"],
      ["DRM-002", "Rahul Mehta", "Science", "Class 9-B", "Open", "Warning", "Late lab submission reports", "Academic Coordinator", "2026-05-02", "Medium"],
      ["DRM-003", "Priya Nair", "English", "Class 8-C", "Closed", "Appreciation", "Reading club leadership", "Principal Office", "2026-05-03", "Low"],
      ["DRM-004", "Imran Khan", "Computer Science", "Class 11-A", "Review", "Internal remark", "Project deadline monitoring", "IT Coordinator", "2026-05-04", "Medium"],
    ].map(toRecord),
  },
];

export function getTeacherPerformanceModule(slug: string) {
  return teacherPerformanceModules.find((module) => module.slug === slug);
}

export function getTeacherPerformanceRecord(moduleSlug: string, recordId: string) {
  const performanceModule = getTeacherPerformanceModule(moduleSlug);

  return performanceModule?.records.find((record) => record.id === recordId);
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
