export type PerformanceRecord = {
  id: string;
  name: string;
  role: string;
  group: string;
  status: string;
  primary: string;
  secondary: string;
  score: string;
  owner: string;
  date: string;
};

export type PerformanceModule = {
  slug: string;
  title: string;
  group: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  scoreLabel: string;
  actionLabel: string;
  features: string[];
  records: PerformanceRecord[];
};

const people = [
  ["Aarav Patel", "Student", "Class 10-A"],
  ["Diya Sharma", "Student", "Class 9-B"],
  ["Anita Sharma", "Teacher", "Mathematics"],
  ["Rahul Mehta", "Teacher", "Science"],
  ["Ramesh Kumar", "Staff", "Administration"],
  ["Kavita Rao", "Staff", "Library"],
];

const moduleDefinitions = [
  ["dashboard", "Performance Dashboard", "Command Center", "School-wide performance health for students, teachers, staff, risks, goals, recognitions, and reports.", "Health Area", "Signal", "Index", "Review Dashboard", ["Health rings", "Risk alerts", "Recognition wall", "Quick reports"]],
  ["student-overview", "Student Performance Overview", "Student Performance", "Academic growth, attendance impact, class averages, rank movement, and student improvement signals.", "Academic Area", "Growth Signal", "Score", "Review Students", ["Class average", "Growth story", "Rank movement", "Teacher remark"]],
  ["exam-performance", "Exam Performance", "Student Performance", "Exam marks, grades, rank, pass percentage, class average comparison, and previous exam comparison.", "Exam", "Comparison", "Marks", "Add Marks", ["Exam marks", "Grade", "Rank", "Previous comparison"]],
  ["subject-performance", "Subject Performance", "Student Performance", "Subject-wise strengths, weak areas, tags, practice needs, and targeted academic action.", "Subject", "Strength Tag", "Average", "Update Subject", ["Strong tags", "Weak areas", "Practice plan", "Subject trend"]],
  ["attendance-vs-performance", "Attendance vs Performance", "Student Performance", "Compare attendance, absence, late marks, and academic score to spot early risk.", "Attendance", "Academic Impact", "Risk", "Review Impact", ["Attendance link", "Risk level", "Late marks", "Intervention"]],
  ["weak-student-tracking", "Weak Student Tracking", "Student Performance", "Track students needing support, weak subjects, reasons, parent meetings, and progress status.", "Weak Area", "Support Action", "Risk", "Track Student", ["Weak subject", "Assigned teacher", "Parent meeting", "Target score"]],
  ["remedial-plans", "Remedial Improvement Plans", "Student Performance", "Extra class plans, current score, target score, teacher owner, follow-up date, and notes.", "Plan", "Target", "Progress", "Add Plan", ["Extra class", "Target score", "Follow-up", "Progress notes"]],
  ["student-achievements", "Student Achievements", "Student Performance", "Sports, olympiad, debate, art, leadership, certificates, and portfolio milestones.", "Achievement", "Level", "Points", "Add Achievement", ["Portfolio timeline", "Certificates", "House points", "Recognition"]],
  ["teacher-overview", "Teacher Performance Overview", "Teacher Performance", "Teacher attendance, class results, feedback, duties, syllabus completion, and review rating.", "Teaching Area", "Feedback", "Rating", "Review Teachers", ["Review rating", "Duties", "Syllabus", "Feedback"]],
  ["teacher-result-impact", "Teacher Result Impact", "Teacher Performance", "Class result growth, pass percentage, weak areas, and teaching impact score by teacher.", "Class Result", "Impact Signal", "Impact", "Review Impact", ["Result growth", "Pass percentage", "Weak areas", "Impact score"]],
  ["classroom-observation", "Classroom Observation", "Teacher Performance", "Observation scoring for clarity, engagement, communication, classroom control, and remarks.", "Observation", "Remark", "Score", "Add Observation", ["Lesson clarity", "Engagement", "Time use", "Class control"]],
  ["lesson-syllabus", "Lesson Plan & Syllabus", "Teacher Performance", "Lesson plan submission, approval, syllabus covered, delay reasons, and review notes.", "Lesson Plan", "Syllabus", "Covered", "Update Progress", ["Plans submitted", "Approval", "Coverage", "Delay reason"]],
  ["teacher-feedback", "Teacher Feedback", "Teacher Performance", "Student, parent, HOD, principal, and peer feedback with sentiment and response tracking.", "Feedback Source", "Sentiment", "Rating", "Add Feedback", ["Anonymous summary", "Sentiment", "Response", "Concern tracking"]],
  ["teacher-goals", "Teacher Goals & KPIs", "Teacher Performance", "Teacher goals for result growth, syllabus completion, remedial sessions, attendance, and planning.", "Goal", "KPI", "Progress", "Set Goal", ["Goal tracker", "KPI bars", "Due date", "Mentor notes"]],
  ["teacher-awards", "Teacher Awards", "Teacher Performance", "Best teacher, innovation, result excellence, training completion, and event contribution recognition.", "Award", "Reason", "Score", "Add Award", ["Award wall", "Certificate", "Nomination", "Milestone"]],
  ["staff-overview", "Staff Performance Overview", "Staff Performance", "Staff attendance, punctuality, task quality, supervisor review, service quality, and cases.", "Work Area", "Review", "Rating", "Review Staff", ["Attendance", "Task quality", "Supervisor review", "Service quality"]],
  ["staff-task-performance", "Staff Task Performance", "Staff Performance", "Assigned duties, due dates, completion dates, delay, quality rating, and accountability.", "Task", "Completion", "Quality", "Update Task", ["Task quality", "Delay", "Owner", "Completion"]],
  ["staff-attendance", "Staff Attendance Performance", "Staff Performance", "Present days, late marks, absences, overtime, shifts, and duty coverage performance.", "Attendance", "Shift", "Score", "Review Attendance", ["Punctuality", "Overtime", "Duty coverage", "Late marks"]],
  ["supervisor-reviews", "Supervisor Reviews", "Staff Performance", "Supervisor criteria for punctuality, work quality, behavior, reliability, teamwork, and responsibility.", "Review Criteria", "Supervisor", "Rating", "Add Review", ["Punctuality", "Reliability", "Teamwork", "Behavior"]],
  ["service-request-performance", "Service Request Performance", "Staff Performance", "Maintenance, transport, admin, housekeeping request completion, SLA, escalation, and rating.", "Service Request", "SLA", "Resolution", "Review Service", ["SLA time", "Escalation", "Feedback", "Completion"]],
  ["staff-training", "Staff Training", "Staff Performance", "Safety, first aid, transport safety, computer basics, library software, and communication training.", "Training", "Skill", "Progress", "Add Training", ["Training plan", "Certification", "Skill gap", "Completion"]],
  ["staff-appreciation", "Staff Appreciation", "Staff Performance", "Appreciation notes, service milestones, best support staff, certificates, and bonus recommendations.", "Appreciation", "Milestone", "Score", "Add Appreciation", ["Recognition", "Certificate", "Milestone", "Bonus note"]],
  ["performance-reports", "Performance Reports", "Reports & Insights", "Student, teacher, staff, department, monthly review, low-performance, improvement, and award reports.", "Report", "Scope", "Value", "Generate Report", ["Student reports", "Teacher reports", "Staff reports", "Export"]],
  ["recognition-wall", "Recognition Wall", "Reports & Insights", "Modern bento wall for top students, best teachers, best staff, and most improved people.", "Recognition", "Category", "Points", "Add Recognition", ["Top people", "Most improved", "Award cards", "Certificate view"]],
  ["risk-alerts", "Risk Alerts", "Reports & Insights", "At-risk, needs support, improving, excellent, and stable signals across students, teachers, and staff.", "Risk Signal", "Action", "Priority", "Review Alert", ["At risk", "Needs support", "Improving", "Excellent"]],
  ["improvement-tracker", "Improvement Plan Tracker", "Reports & Insights", "Track improvement plans for students, teachers, and staff with owner, goal, progress, and next review.", "Plan", "Owner Action", "Progress", "Track Plan", ["Plan owner", "Goal", "Review date", "Outcome"]],
] as const;

function createRecords(slug: string): PerformanceRecord[] {
  return people.map(([name, role, group], index) => {
    const score = role === "Student" ? 78 + index * 4 : role === "Teacher" ? 84 + index * 3 : 76 + index * 5;
    const statuses = ["Excellent", "Improving", "Needs Support", "Stable", "At Risk", "Review"];
    return {
      id: `${slug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`,
      name,
      role,
      group,
      status: statuses[index % statuses.length],
      primary: role === "Student" ? ["Math", "Science", "Attendance", "Portfolio"][index % 4] : role === "Teacher" ? ["Result Growth", "Feedback", "Syllabus", "Observation"][index % 4] : ["Task Quality", "Punctuality", "Service", "Training"][index % 4],
      secondary: ["Next review", "Parent/HOD note", "Goal active", "Award eligible"][index % 4],
      score: `${Math.min(score, 98)}%`,
      owner: ["Class Teacher", "HOD", "Supervisor", "Principal"][index % 4],
      date: `${String(5 + index).padStart(2, "0")} May 2026`,
    };
  });
}

export const performanceModules: PerformanceModule[] = moduleDefinitions.map(
  ([slug, title, group, description, primaryLabel, secondaryLabel, scoreLabel, actionLabel, features]) => ({
    slug,
    title,
    group,
    description,
    primaryLabel,
    secondaryLabel,
    scoreLabel,
    actionLabel,
    features: [...features],
    records: createRecords(slug),
  }),
);

export const performanceGroups = Array.from(new Set(performanceModules.map((module) => module.group)));

export function getPerformanceModule(slug: string) {
  return performanceModules.find((module) => module.slug === slug);
}
