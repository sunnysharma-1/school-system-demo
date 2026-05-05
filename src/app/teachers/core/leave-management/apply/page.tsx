import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";

export const metadata = {
  title: "Apply Teacher Leave | SchoolSphere Admin",
};

export default function ApplyTeacherLeavePage() {
  return (
    <TeacherWorkflowForm
      title="Apply Teacher Leave"
      description="Submit or review a teacher leave request with leave type, dates, balance, reason, status, approver, and remarks."
      backHref="/teachers/core/leave-management"
      backLabel="Leave Management"
      submitLabel="Submit Leave"
      sections={[
        {
          title: "Leave Request",
          fields: [
            {
              label: "Teacher",
              type: "select",
              options: ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"],
            },
            { label: "Leave Type", type: "select", options: ["Casual", "Sick", "Emergency", "Paid", "Unpaid", "Work From Home"] },
            { label: "From Date", type: "date" },
            { label: "To Date", type: "date" },
            { label: "Number of Days", type: "number" },
            { label: "Leave Balance", placeholder: "Example: 8 remaining" },
            {
              label: "Status",
              type: "select",
              options: ["Pending", "Approved", "Rejected"],
            },
            { label: "Approved By", type: "select", options: ["Principal Office", "HR Desk", "Academic Coordinator"] },
            { label: "Reason", type: "textarea", placeholder: "Reason for leave request" },
            { label: "Approver Remarks", type: "textarea", placeholder: "Approval or rejection note" },
          ],
        },
      ]}
      checklist={[
        "Check available leave balance.",
        "Review class and timetable impact.",
        "Approve or reject with remarks.",
        "If approved, update attendance and plan substitution.",
      ]}
    />
  );
}
