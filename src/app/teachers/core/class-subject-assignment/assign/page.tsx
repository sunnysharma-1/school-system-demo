import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";

export const metadata = {
  title: "Assign Class & Subject | SchoolSphere Admin",
};

export default function AssignClassSubjectPage() {
  return (
    <TeacherWorkflowForm
      title="Assign Class & Subject"
      description="Map a teacher to academic year, class, section, subject, role, weekly periods, room, and effective dates."
      backHref="/teachers/core/class-subject-assignment"
      backLabel="Class & Subject Assignment"
      submitLabel="Save Assignment"
      sections={[
        {
          title: "Teacher Assignment",
          fields: [
            {
              label: "Teacher",
              type: "select",
              options: ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"],
            },
            { label: "Academic Year", type: "select", options: ["2026-27", "2025-26"] },
            { label: "Class", type: "select", options: ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"] },
            { label: "Section", type: "select", options: ["A", "B", "C"] },
            { label: "Subject", type: "select", options: ["Mathematics", "Physics", "English", "Computer Science"] },
            {
              label: "Teacher Role",
              type: "select",
              options: ["Subject Teacher", "Class Teacher", "Lab Teacher", "Substitute Teacher"],
            },
            { label: "Weekly Periods", type: "number" },
            { label: "Room / Lab", placeholder: "Room 204 or Computer Lab" },
            { label: "Start Date", type: "date" },
          ],
        },
      ]}
      checklist={[
        "Select teacher and academic year.",
        "Choose class, section, and subject.",
        "Mark whether this is class teacher or subject teacher duty.",
        "Save assignment so timetable and teacher profile can reflect it.",
      ]}
    />
  );
}
