export type StaffRecord = {
  id: string;
  name: string;
  department: string;
  role: string;
  status: string;
  primary: string;
  secondary: string;
  owner: string;
  date: string;
  score: string;
};

export type StaffModule = {
  slug: string;
  title: string;
  group: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  scoreLabel: string;
  actionLabel: string;
  records: StaffRecord[];
};

const staffMembers = [
  ["Ramesh Kumar", "Administration", "Office Assistant"],
  ["Sunita Devi", "Transport", "Bus Coordinator"],
  ["Manoj Singh", "Maintenance", "Electrician"],
  ["Kavita Rao", "Library", "Librarian"],
];

const moduleDefinitions = [
  ["dashboard", "Staff Dashboard", "Core Staff Management", "Staff availability, alerts, daily duties, service requests, and operational health.", "Overview", "Alert", "Health", "Update Dashboard"],
  ["staff-profile", "Staff Profile Management", "Core Staff Management", "Personal details, role, department, contact, emergency, qualification, and experience.", "Profile", "Contact", "Complete", "Edit Profile"],
  ["staff-registration", "Staff Registration", "Core Staff Management", "New staff onboarding, approval, joining details, document collection, and role assignment.", "Application", "Joining Step", "Progress", "Register Staff"],
  ["department-role-assignment", "Department & Role Assignment", "Core Staff Management", "Assign departments, job roles, reporting managers, shift teams, and work locations.", "Department", "Reporting", "Load", "Assign Role"],
  ["staff-documents", "Staff Documents", "Core Staff Management", "ID proof, address proof, contracts, certificates, police verification, and expiry tracking.", "Document", "Requirement", "Expiry", "Upload Document"],
  ["emergency-health", "Emergency & Health Details", "Core Staff Management", "Blood group, allergies, medical notes, emergency contacts, safety flags, and incident readiness.", "Health Info", "Emergency Contact", "Updated", "Update Health"],
  ["staff-id-card", "Staff ID Card", "Core Staff Management", "ID card generation, QR/barcode, photo, role, department, validity, print, and export.", "ID Card", "Validity", "Print", "Generate ID"],
  ["staff-directory", "Staff Directory", "Core Staff Management", "Department-wise staff directory with search, filters, role view, contact, and status summary.", "Directory", "Department", "Visible", "Update Directory"],
  ["staff-attendance", "Staff Attendance", "Attendance & Leave", "Daily attendance, late marks, overtime, biometric logs, shift attendance, and reports.", "Attendance", "Time Log", "Month", "Mark Attendance"],
  ["biometric-rfid-logs", "Biometric / RFID Logs", "Attendance & Leave", "RFID, biometric punch, gate entry, missed punch, location, device, and correction workflow.", "Device Log", "Punch Detail", "Accuracy", "Review Logs"],
  ["shift-duty-roster", "Shift / Duty Roster", "Attendance & Leave", "Shift allocation, duty stations, weekly roster, backup assignment, and coverage gaps.", "Shift", "Duty Station", "Coverage", "Assign Shift"],
  ["leave-management", "Staff Leave Management", "Attendance & Leave", "Leave request, approvals, balances, reasons, attachments, and leave calendar.", "Leave Type", "Balance", "Days", "Apply Leave"],
  ["leave-approval", "Leave Approval Workflow", "Attendance & Leave", "Supervisor approval, HR approval, rejection reasons, attachments, escalation, and audit trail.", "Approval Step", "Approver", "Decision", "Review Leave"],
  ["overtime-management", "Overtime Management", "Attendance & Leave", "Overtime requests, extra hours, approval, pay calculation, and department reports.", "Overtime", "Approval", "Hours", "Add Overtime"],
  ["attendance-reports", "Monthly Attendance Reports", "Attendance & Leave", "Monthly attendance summary, late marks, overtime, leaves, absences, and PDF/Excel export.", "Report", "Month", "Format", "Generate Attendance"],
  ["staff-payroll", "Staff Payroll", "HR & Payroll", "Salary structure, allowances, deductions, overtime, net pay, payslip, and payment status.", "Gross Salary", "Net Salary", "Cycle", "Process Payroll"],
  ["salary-structure", "Salary Structure", "HR & Payroll", "Basic salary, allowances, deductions, PF/ESI, overtime rules, and pay grade mapping.", "Basic Salary", "Allowance", "Grade", "Update Salary"],
  ["allowance-deductions", "Allowances & Deductions", "HR & Payroll", "Transport allowance, canteen, uniform, advance, PF/ESI, tax, deductions, and approvals.", "Allowance", "Deduction", "Net Impact", "Update Deduction"],
  ["payslip-preview", "Payslip Preview", "HR & Payroll", "Printable payslip preview, earnings, deductions, overtime, approval, and payment status.", "Payslip", "Payment", "Cycle", "Preview Payslip"],
  ["contract-management", "Contract Management", "HR & Payroll", "Contract type, probation, renewal, confirmation, expiry reminders, and approval status.", "Contract", "Renewal", "Notice", "Update Contract"],
  ["probation-confirmation", "Probation / Confirmation", "HR & Payroll", "Probation review, supervisor feedback, confirmation letter, extension, and approval.", "Probation", "Review", "Decision", "Confirm Staff"],
  ["increment-history", "Increment History", "HR & Payroll", "Increment records, salary revisions, approval notes, effective dates, and letter generation.", "Increment", "Reason", "Increase", "Add Increment"],
  ["final-settlement", "Final Settlement", "HR & Payroll", "Exit settlement, dues, recoveries, asset returns, payment hold, and clearance status.", "Settlement", "Recovery", "Amount", "Process Settlement"],
  ["background-verification", "Background Verification", "HR & Payroll", "Police, address, reference, employment, identity, and document verification.", "Verification", "Agency", "Risk", "Verify Staff"],
  ["asset-allocation", "Asset Allocation", "Operations", "Uniforms, tools, keys, devices, vehicles, books, returns, and maintenance tracking.", "Asset", "Condition", "Value", "Issue Asset"],
  ["uniform-issue", "Uniform Issue", "Operations", "Uniform size, issue date, payment, exchange, return, inventory, and department-wise stock.", "Uniform", "Size", "Stock", "Issue Uniform"],
  ["tools-equipment", "Tools / Equipment Issue", "Operations", "Tools, equipment, maintenance kit, vehicle keys, return status, damage, and replacement.", "Equipment", "Condition", "Value", "Issue Tool"],
  ["task-management", "Staff Task Management", "Operations", "Assign tasks, priorities, deadlines, locations, owners, progress, and closure notes.", "Task", "Due / Owner", "Priority", "Add Task"],
  ["service-requests", "Service Requests", "Operations", "Maintenance, transport, housekeeping, library, admin requests, assignments, and closure.", "Request", "Location", "SLA", "Add Request"],
  ["maintenance-work-orders", "Maintenance Work Orders", "Operations", "Electrical, plumbing, cleaning, facility requests, assignment, materials, cost, and closure.", "Work Order", "Location", "SLA", "Create Work Order"],
  ["department-workload", "Department Workload", "Operations", "Department-wise workload, pending tasks, duty distribution, service load, and staffing gaps.", "Department", "Pending", "Load", "Review Workload"],
  ["training-development", "Training & Development", "Performance", "Staff training, safety sessions, certifications, skill upgrades, and feedback.", "Training", "Skill Area", "Score", "Add Training"],
  ["performance-reviews", "Performance Reviews", "Performance", "KPIs, supervisor reviews, punctuality, service quality, behavior, and improvement plans.", "Review Area", "Goal", "Rating", "Add Review"],
  ["supervisor-feedback", "Supervisor Feedback", "Performance", "Supervisor feedback, service quality, punctuality, teamwork, behavior, and follow-up actions.", "Feedback", "Theme", "Score", "Add Feedback"],
  ["appreciation-awards", "Appreciation / Awards", "Performance", "Appreciation notes, awards, recognition, service milestones, and certificates.", "Award", "Recognition", "Year", "Add Award"],
  ["improvement-plans", "Improvement Plans", "Performance", "Improvement targets, supervisor notes, review dates, support plan, and progress tracking.", "Plan", "Target", "Progress", "Add Plan"],
  ["discipline-grievance", "Discipline / Grievance", "Performance", "Warnings, complaints, appreciation, grievance, escalation, resolution, and closure.", "Case Type", "Summary", "Priority", "Add Case"],
  ["login-permissions", "Staff Login & Permissions", "Admin Controls", "Portal access, role permissions, department scope, MFA, and account status.", "Role", "Permission", "Security", "Update Access"],
  ["department-access", "Department Access Control", "Admin Controls", "Department-level access, restricted screens, approval scopes, and data visibility.", "Access Level", "Scope", "Security", "Update Scope"],
  ["staff-helpdesk", "Staff Helpdesk", "Admin Controls", "Staff complaints, HR requests, IT issues, service tickets, ownership, and resolution tracking.", "Ticket", "Owner", "Priority", "Add Ticket"],
  ["former-staff-records", "Former Staff Records", "Admin Controls", "Former staff directory, exit reason, final settlement, documents, rehire eligibility, and archive.", "Former Role", "Exit Reason", "Rehire", "Archive Staff"],
  ["audit-trail", "Audit Trail", "Admin Controls", "Staff module activity logs, edits, approvals, exports, login history, and compliance trail.", "Activity", "Scope", "Risk", "Review Audit"],
  ["reports", "Staff Reports", "Admin Controls", "Staff directory, attendance, payroll, duty roster, assets, performance, and audit reports.", "Report Type", "Scope", "Format", "Generate Report"],
] as const;

export const staffModules: StaffModule[] = moduleDefinitions.map(
  ([slug, title, group, description, primaryLabel, secondaryLabel, scoreLabel, actionLabel]) => ({
    slug,
    title,
    group,
    description,
    primaryLabel,
    secondaryLabel,
    scoreLabel,
    actionLabel,
    records: makeRecords(slug, primaryLabel, secondaryLabel, scoreLabel),
  }),
);

export const staffGroups = Array.from(new Set(staffModules.map((module) => module.group)));

export function getStaffModule(slug: string) {
  return staffModules.find((module) => module.slug === slug);
}

export function getStaffRecord(moduleSlug: string, recordId: string) {
  return getStaffModule(moduleSlug)?.records.find((record) => record.id === recordId);
}

function makeRecords(slug: string, primaryLabel: string, secondaryLabel: string, scoreLabel: string): StaffRecord[] {
  return staffMembers.map(([name, department, role], index) => ({
    id: `${slug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`,
    name,
    department,
    role,
    status: ["Active", "Pending", "Review", "Completed"][index],
    primary: `${primaryLabel} ${index + 1}`,
    secondary: `${secondaryLabel} ${index + 1}`,
    owner: ["Admin Office", "HR Desk", "Operations Lead", "Principal Office"][index],
    date: `2026-05-${String(index + 5).padStart(2, "0")}`,
    score: `${scoreLabel} ${["96%", "82%", "Medium", "Ready"][index]}`,
  }));
}
