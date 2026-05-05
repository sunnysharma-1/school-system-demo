import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";

export const metadata = {
  title: "Mark Attendance | SchoolSphere Admin",
};

export default function MarkAttendancePage() {
  return (
    <TeacherWorkflowForm
      title="Mark Teacher Attendance"
      description="Record daily attendance, late marks, leave, absence, check-in, check-out, and approval remarks."
      backHref="/teachers/core/attendance"
      backLabel="Teacher Attendance"
      submitLabel="Save Attendance"
      sections={[
        {
          title: "Attendance Record",
          fields: [
            {
              label: "Teacher",
              type: "select",
              options: ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"],
            },
            { label: "Attendance Date", type: "date" },
            {
              label: "Status",
              type: "select",
              options: ["Present", "Late", "Absent", "Leave"],
            },
            { label: "Class / Section", type: "select", options: ["Class 10-A", "Class 9-B", "Class 8-C", "Class 11-A"] },
            { label: "Check-in Time", type: "time" },
            { label: "Check-out Time", type: "time" },
            { label: "Remarks", type: "textarea", placeholder: "Reason, late note, or approval details" },
          ],
        },
      ]}
      checklist={[
        "Confirm teacher and assigned class.",
        "Choose correct date and attendance status.",
        "Add late, absence, or leave remarks when needed.",
        "Save record so reports and timetable availability can update.",
      ]}
    />
  );
}
