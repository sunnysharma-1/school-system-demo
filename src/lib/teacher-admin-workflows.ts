import type { AcademicWorkflow } from "@/lib/teacher-academic-workflows";

const teachers = ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"];

export const adminWorkflows: AcademicWorkflow[] = [
  {
    slug: "login-permissions",
    actionLabel: "Manage Access",
    title: "Manage Login & Permissions",
    description: "Configure teacher portal login, roles, permissions, MFA, account status, and access audit notes.",
    submitLabel: "Save Access",
    sections: [
      {
        title: "Access Control",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Username", placeholder: "teacher.username" },
          { label: "Role", type: "select", options: ["Teacher", "Department Lead", "Class Teacher", "IT Coordinator"] },
          { label: "Permission Scope", type: "textarea", placeholder: "Attendance, lesson plan, reports" },
          { label: "Account Status", type: "select", options: ["Active", "Limited", "Suspended", "Disabled"] },
          { label: "MFA Status", type: "select", options: ["MFA On", "MFA Pending", "Disabled"] },
          { label: "Password Reset Required", type: "select", options: ["No", "Yes"] },
          { label: "Access Notes", type: "textarea" },
        ],
      },
    ],
    checklist: ["Assign least-privilege role.", "Enable MFA.", "Review sensitive report access.", "Log access changes."],
  },
  {
    slug: "task-management",
    actionLabel: "Assign Task",
    title: "Assign Teacher Task",
    description: "Create teacher tasks with priority, due date, owner, status, reminders, and completion notes.",
    submitLabel: "Save Task",
    sections: [
      {
        title: "Task Details",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Task Title", placeholder: "Prepare revision plan" },
          { label: "Task Category", type: "select", options: ["Academic", "Admin", "Report", "Parent Follow-up", "Exam"] },
          { label: "Priority", type: "select", options: ["Low", "Medium", "High", "Urgent"] },
          { label: "Due Date", type: "date" },
          { label: "Assigned By", type: "select", options: ["Principal Office", "Academic Coordinator", "HR Desk"] },
          { label: "Status", type: "select", options: ["Open", "In Progress", "Completed", "Overdue"] },
          { label: "Task Notes", type: "textarea" },
        ],
      },
    ],
    checklist: ["Set clear due date.", "Assign owner.", "Track overdue tasks.", "Close with completion note."],
  },
  {
    slug: "complaints-grievance",
    actionLabel: "Add Grievance",
    title: "Add Complaint / Grievance",
    description: "Record complaints or grievances with category, priority, escalation, resolution owner, and closure notes.",
    submitLabel: "Save Grievance",
    sections: [
      {
        title: "Grievance Details",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Category", type: "select", options: ["HR", "Payroll", "Facilities", "IT", "Academic"] },
          { label: "Priority", type: "select", options: ["Low", "Medium", "High", "Urgent"] },
          { label: "Issue Summary", placeholder: "Short issue summary" },
          { label: "Detailed Description", type: "textarea" },
          { label: "Resolution Owner", type: "select", options: ["HR Desk", "Finance Desk", "Admin Office", "IT Desk"] },
          { label: "Escalation Status", type: "select", options: ["None", "Escalated", "Management Review"] },
          { label: "Status", type: "select", options: ["Open", "In Progress", "Review", "Closed"] },
          { label: "Resolution Notes", type: "textarea" },
        ],
      },
    ],
    checklist: ["Classify category.", "Assign resolution owner.", "Escalate high priority cases.", "Close with resolution notes."],
  },
  {
    slug: "reports",
    actionLabel: "Generate Report",
    title: "Generate Teacher Report",
    description: "Create teacher module reports with scope, date range, format, filters, recipients, and export status.",
    submitLabel: "Generate Report",
    sections: [
      {
        title: "Report Builder",
        fields: [
          { label: "Report Type", type: "select", options: ["Profile", "Attendance", "Academic", "Payroll", "Performance", "Audit"] },
          { label: "Teacher", type: "select", options: ["All Teachers", ...teachers] },
          { label: "Date From", type: "date" },
          { label: "Date To", type: "date" },
          { label: "Format", type: "select", options: ["PDF", "Excel", "CSV"] },
          { label: "Include Audit Trail", type: "select", options: ["Yes", "No"] },
          { label: "Recipients", placeholder: "principal@school.edu" },
          { label: "Report Notes", type: "textarea" },
        ],
      },
    ],
    checklist: ["Choose correct scope.", "Apply date range.", "Include audit trail for admin reports.", "Export or schedule delivery."],
  },
];

export function getAdminWorkflow(slug: string) {
  return adminWorkflows.find((workflow) => workflow.slug === slug);
}
