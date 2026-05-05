export type StudentRecord = {
  id: string;
  name: string;
  classSection: string;
  category: string;
  status: string;
  primary: string;
  secondary: string;
  owner: string;
  date: string;
  score: string;
};

export type StudentModule = {
  slug: string;
  title: string;
  group: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  scoreLabel: string;
  actionLabel: string;
  visual: string;
  fields: string[];
  features: string[];
  records: StudentRecord[];
};

const students = [
  ["Aarav Patel", "Class 10-A", "General"],
  ["Diya Sharma", "Class 9-B", "Scholarship"],
  ["Kabir Khan", "Class 8-C", "Transport"],
  ["Meera Iyer", "Class 11-A", "Hostel"],
];

const moduleDefinitions = [
  ["dashboard", "Student Dashboard", "Core Student Management", "Total students, admissions, attendance, fees, performance, documents, and alerts.", "Overview", "Alert / Focus", "Health", "Update Dashboard", "live dashboard", ["Dashboard Scope", "Academic Year", "Alert Type", "Owner"]],
  ["enquiry-management", "Student Enquiry Management", "Admissions", "Lead source, enquiry status, counsellor, follow-up date, and enquiry notes.", "Lead Source", "Follow-up", "Stage", "Add Enquiry", "admission funnel", ["Lead Source", "Counsellor", "Follow-up Date", "Notes"]],
  ["admission-test-interview", "Admission Test / Interview", "Admissions", "Entrance test marks, interview remarks, selection status, and admission recommendation.", "Test / Interview", "Recommendation", "Score", "Record Test", "selection board", ["Test Marks", "Interview Remarks", "Selection Status", "Recommended Class"]],
  ["admission-registration", "Student Admission / Registration", "Admissions", "Application, verification, approval, enrollment, and admission number generation.", "Application", "Admission Step", "Progress", "Register Student", "admission workflow", ["Admission No.", "Application Status", "Verification", "Approval"]],
  ["category-reservation", "Student Category / Reservation", "Admissions", "Category, reservation, quota, minority, EWS, and document verification.", "Category", "Verification", "Quota", "Verify Category", "reservation board", ["Category", "Quota", "Document Type", "Verification Status"]],
  ["sibling-mapping", "Student Sibling Mapping", "Admissions", "Sibling links, shared parent account, family discounts, and sibling records.", "Sibling", "Family Link", "Discount", "Map Sibling", "family tree", ["Sibling Name", "Relation", "Family ID", "Discount"]],
  ["profile-management", "Student Profile Management", "Student Records", "Personal details, photo, contact, address, category, transport, hostel, and medical summary.", "Profile", "Contact", "Complete", "Edit Profile", "profile summary", ["Full Name", "DOB", "Gender", "Address", "Photo"]],
  ["parent-guardian", "Parent / Guardian Management", "Student Records", "Parent contact, guardian relation, emergency contact, portal login, and sibling access.", "Guardian", "Contact", "Portal", "Add Guardian", "guardian cards", ["Parent Name", "Relation", "Phone", "Portal Access"]],
  ["student-documents", "Student Documents", "Student Records", "Birth certificate, TC, ID proof, caste certificate, medical, and previous school records.", "Document", "Requirement", "Expiry", "Upload Document", "document checklist", ["Document Type", "Upload", "Verification", "Expiry"]],
  ["health-medical", "Health & Medical Records", "Student Records", "Blood group, allergies, medical conditions, vaccination, doctor notes, and emergency care.", "Medical Info", "Emergency", "Updated", "Update Health", "health card", ["Blood Group", "Allergy", "Condition", "Doctor Note"]],
  ["special-needs", "Special Needs / Learning Support", "Student Records", "IEP, accommodations, learning support, resource teacher notes, and support plans.", "Support Plan", "Accommodation", "Review", "Add Support Plan", "support matrix", ["Need Type", "Accommodation", "Resource Teacher", "Plan Notes"]],
  ["student-portfolio", "Student Portfolio", "Student Records", "Projects, artwork, achievements, remarks, growth history, and student showcase.", "Portfolio Item", "Teacher Remark", "Growth", "Add Portfolio", "portfolio wall", ["Project", "Evidence", "Remark", "Skill Area"]],
  ["student-attendance", "Student Attendance", "Academics", "Daily attendance, late marks, leave, absent list, and monthly attendance report.", "Attendance", "Time Log", "Month", "Mark Attendance", "attendance calendar", ["Date", "Status", "Check-in", "Remarks"]],
  ["leave-management", "Student Leave Management", "Academics", "Student leave requests, parent approval, class teacher approval, reason, and status.", "Leave Type", "Reason", "Days", "Apply Leave", "leave approval", ["From Date", "To Date", "Reason", "Approval"]],
  ["homework-assignments", "Student Tasks / Homework", "Academics", "Homework, assignments, submission status, remarks, and deadline tracking.", "Assignment", "Submission", "Due", "Assign Homework", "homework board", ["Assignment", "Due Date", "Submission", "Remarks"]],
  ["exam-results", "Exam & Result Management", "Academics", "Exam schedule, marks entry, grade calculation, result publishing, and report card.", "Exam", "Result", "Grade", "Add Result", "report card", ["Exam Name", "Marks", "Grade", "Publish Status"]],
  ["academic-performance", "Academic Performance", "Academics", "Marks, grades, report cards, subject-wise progress, rank, and progress charts.", "Subject", "Progress", "Average", "Update Performance", "performance chart", ["Subject", "Marks", "Grade", "Rank"]],
  ["attendance-analytics", "Student Attendance Analytics", "Academics", "Attendance trends, chronic absenteeism, late frequency, and class-wise comparison.", "Trend", "Risk", "Rate", "Review Attendance", "analytics chart", ["Trend Type", "Threshold", "Risk Level", "Action"]],
  ["performance-analytics", "Student Performance Analytics", "Academics", "Weak students, top performers, exam comparison, progress, and improvement plans.", "Analysis", "Improvement", "Score", "Review Performance", "analytics dashboard", ["Analysis Type", "Weak Area", "Action Plan", "Target"]],
  ["remedial-extra-classes", "Remedial / Extra Classes", "Academics", "Weak student support, extra class schedule, improvement plan, and attendance.", "Remedial Plan", "Schedule", "Progress", "Schedule Class", "support timetable", ["Subject", "Schedule", "Teacher", "Progress"]],
  ["lms-tracking", "Online Class / LMS Tracking", "Academics", "Online attendance, assignment progress, recordings, and LMS activity.", "LMS Activity", "Online Progress", "Usage", "Update LMS", "digital activity", ["Login Count", "Assignment", "Recording", "Activity"]],
  ["student-fees", "Student Fees / Payroll", "Finance & Services", "Fee structure, invoices, collection, discounts, scholarships, late fees, dues, and receipts.", "Invoice", "Payment", "Due", "Collect Fee", "invoice preview", ["Fee Type", "Amount", "Discount", "Receipt"]],
  ["scholarship-concession", "Scholarship / Concession", "Finance & Services", "Scholarship eligibility, concession approval, sponsor, category, and amount.", "Scholarship", "Approval", "Amount", "Add Concession", "approval flow", ["Eligibility", "Sponsor", "Amount", "Approval"]],
  ["transport-management", "Transport Management", "Finance & Services", "Bus route, pickup/drop, driver, vehicle, transport fee, and route change request.", "Route", "Pickup / Drop", "Fee", "Assign Route", "route card", ["Route", "Pickup", "Driver", "Vehicle"]],
  ["hostel-management", "Hostel Management", "Finance & Services", "Room allocation, warden, hostel fee, attendance, check-in/out, and hostel complaints.", "Room", "Warden", "Fee", "Assign Room", "hostel board", ["Room", "Bed", "Warden", "Check-in"]],
  ["library-records", "Library Records", "Finance & Services", "Issued books, return due date, fine, lost/damaged books, and reading history.", "Book", "Return", "Fine", "Issue Book", "library ledger", ["Book", "Issue Date", "Return Date", "Fine"]],
  ["meal-canteen", "Student Meal / Canteen", "Finance & Services", "Meal plan, canteen wallet, daily meal attendance, and dietary restrictions.", "Meal Plan", "Wallet", "Balance", "Update Meal", "meal wallet", ["Meal Plan", "Wallet", "Diet Note", "Attendance"]],
  ["smart-card-rfid", "Student Smart Card / RFID", "Finance & Services", "RFID attendance, bus tracking, library, canteen payments, and smart card status.", "Card", "Usage", "Status", "Issue Card", "smart card", ["RFID", "Card Status", "Usage", "Balance"]],
  ["uniform-inventory", "Uniform / Inventory", "Finance & Services", "Uniform issue, size, payment, exchange, return, and stock link.", "Uniform", "Size", "Stock", "Issue Uniform", "inventory board", ["Item", "Size", "Payment", "Exchange"]],
  ["student-id-card", "Student ID Card", "Finance & Services", "ID card generation, QR/barcode, photo, class, roll number, validity, print/export.", "ID Card", "Validity", "Print", "Generate ID", "id preview", ["Photo", "QR Code", "Validity", "Print Status"]],
  ["discipline-remarks", "Discipline / Remarks", "Student Life", "Complaints, warnings, appreciation, behavior notes, incident records, and actions.", "Remark Type", "Incident", "Priority", "Add Remark", "confidential board", ["Incident", "Action", "Owner", "Closure"]],
  ["counselling-wellness", "Counselling / Wellness", "Student Life", "Counsellor notes, emotional wellbeing, confidential cases, and follow-up sessions.", "Session", "Concern", "Risk", "Add Session", "wellness board", ["Counsellor", "Concern", "Follow-up", "Confidential Note"]],
  ["house-management", "Student House Management", "Student Life", "House assignment, house points, competitions, and captain records.", "House", "Points", "Rank", "Assign House", "house board", ["House", "Points", "Event", "Captain"]],
  ["co-curricular", "Co-curricular Activities", "Student Life", "Sports, music, art, clubs, competitions, and participation records.", "Activity", "Participation", "Level", "Add Activity", "activity board", ["Activity", "Club", "Level", "Result"]],
  ["achievements", "Student Achievements", "Student Life", "Awards, certificates, competitions, olympiad, sports, and achievement evidence.", "Achievement", "Recognition", "Year", "Add Achievement", "certificate preview", ["Award", "Level", "Certificate", "Evidence"]],
  ["field-trips-events", "Field Trip / Event Participation", "Student Life", "Trip registration, payment, consent, bus assignment, and attendance.", "Event", "Consent", "Payment", "Add Event", "event board", ["Trip", "Consent", "Payment", "Bus"]],
  ["gate-pass-visitor", "Student Gate Pass / Visitor", "Student Life", "Early pickup, gate pass, authorized pickup person, and visitor log.", "Gate Pass", "Pickup", "Status", "Create Gate Pass", "gate log", ["Pickup Person", "Time", "Reason", "Approval"]],
  ["lost-found", "Lost & Found", "Student Life", "Student belongings, claim status, item photos, and return record.", "Item", "Claim", "Status", "Add Item", "lost found board", ["Item", "Photo", "Claimant", "Return"]],
  ["promotion-transfer", "Student Promotion / Transfer", "Admin", "Promote class, section change, stream change, transfer certificate, and withdrawal.", "Promotion", "Transfer Step", "Status", "Promote Student", "promotion flow", ["New Class", "Section", "TC", "Approval"]],
  ["communication", "Communication", "Admin", "Announcements, parent messages, SMS/email/app notification, notices, and reminders.", "Channel", "Message", "Sent", "Send Message", "message center", ["Audience", "Channel", "Template", "Schedule"]],
  ["student-helpdesk", "Student Helpdesk", "Admin", "Student/parent complaints, requests, owner, status, and resolution tracking.", "Request", "Owner", "Priority", "Add Ticket", "helpdesk board", ["Request Type", "Owner", "Priority", "Resolution"]],
  ["certificates", "Certificates", "Admin", "Bonafide, character, fee, study certificates, generation, approval, and print.", "Certificate", "Purpose", "Print", "Generate Certificate", "certificate builder", ["Type", "Purpose", "Approval", "Print"]],
  ["alumni-former-students", "Alumni / Former Students", "Admin", "Past student records, leaving reason, alumni contact, TC history, and re-admission.", "Alumni", "Exit Reason", "Rejoin", "Archive Student", "alumni directory", ["Leaving Date", "Reason", "Contact", "Rejoin"]],
  ["reports", "Reports", "Admin", "Admission, attendance, fee, performance, discipline, transport, hostel, and audit reports.", "Report", "Scope", "Format", "Generate Report", "report builder", ["Report Type", "Date Range", "Format", "Recipients"]],
  ["privacy-consent", "Data Privacy / Consent", "Admin", "Consent tracking, profile visibility, document access control, and privacy audit.", "Consent", "Visibility", "Access", "Update Consent", "privacy center", ["Consent Type", "Guardian Approval", "Visibility", "Audit"]],
] as const;

export const studentModules: StudentModule[] = moduleDefinitions.map(
  ([slug, title, group, description, primaryLabel, secondaryLabel, scoreLabel, actionLabel, visual, fields]) => ({
    slug,
    title,
    group,
    description,
    primaryLabel,
    secondaryLabel,
    scoreLabel,
    actionLabel,
    visual,
    fields: [...fields],
    features: [
      "Search, filters, row actions, detail page, workflow form",
      "Report preview with PDF and Excel demo export",
      "Approval/review controls and audit trail",
      "Frontend demo save confirmation",
    ],
    records: makeRecords(slug, primaryLabel, secondaryLabel, scoreLabel),
  }),
);

export const studentGroups = Array.from(new Set(studentModules.map((module) => module.group)));

export function getStudentModule(slug: string) {
  return studentModules.find((module) => module.slug === slug);
}

export function getStudentRecord(moduleSlug: string, recordId: string) {
  return getStudentModule(moduleSlug)?.records.find((record) => record.id === recordId);
}

function makeRecords(slug: string, primaryLabel: string, secondaryLabel: string, scoreLabel: string): StudentRecord[] {
  return students.map(([name, classSection, category], index) => ({
    id: `${slug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`,
    name,
    classSection,
    category,
    status: ["Active", "Pending", "Review", "Completed"][index],
    primary: `${primaryLabel} ${index + 1}`,
    secondary: `${secondaryLabel} ${index + 1}`,
    owner: ["Admission Desk", "Class Teacher", "Accounts Desk", "Admin Office"][index],
    date: `2026-05-${String(index + 4).padStart(2, "0")}`,
    score: `${scoreLabel} ${["92%", "78%", "Medium", "Ready"][index]}`,
  }));
}
