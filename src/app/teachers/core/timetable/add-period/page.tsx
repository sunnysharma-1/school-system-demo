import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";

export const metadata = {
  title: "Add Timetable Period | SchoolSphere Admin",
};

export default function AddTimetablePeriodPage() {
  return (
    <TeacherWorkflowForm
      title="Add Timetable Period"
      description="Create or update a weekly timetable slot by teacher, class, subject, day, period, time, room, and slot type."
      backHref="/teachers/core/timetable"
      backLabel="Teacher Timetable"
      submitLabel="Save Period"
      sections={[
        {
          title: "Period Details",
          fields: [
            { label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
            { label: "Period", type: "select", options: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6"] },
            { label: "Start Time", type: "time" },
            { label: "End Time", type: "time" },
            {
              label: "Teacher",
              type: "select",
              options: ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"],
            },
            { label: "Class / Section", type: "select", options: ["Class 10-A", "Class 9-B", "Class 8-C", "Class 11-A"] },
            { label: "Subject", type: "select", options: ["Mathematics", "Physics", "English", "Computer Science"] },
            { label: "Room / Lab", placeholder: "Room 101" },
            {
              label: "Slot Type",
              type: "select",
              options: ["Lecture", "Lab", "Free", "Substitution", "Exam Duty"],
            },
            { label: "Notes", type: "textarea", placeholder: "Substitution reason or scheduling note" },
          ],
        },
      ]}
      checklist={[
        "Confirm the teacher is available for the selected period.",
        "Check class and subject assignment before saving.",
        "Avoid duplicate teacher or class slots at the same time.",
        "Save period so the weekly grid can update.",
      ]}
    />
  );
}
