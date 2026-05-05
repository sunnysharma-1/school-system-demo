type Field =
  | {
      label: string;
      type?: "text" | "date" | "time" | "number" | "textarea";
      placeholder?: string;
    }
  | {
      label: string;
      type: "select";
      options: string[];
    };

export type AcademicWorkflow = {
  slug: string;
  actionLabel: string;
  title: string;
  description: string;
  submitLabel: string;
  sections: {
    title: string;
    fields: Field[];
  }[];
  checklist: string[];
};

const teachers = ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"];
const classes = ["Class 8-C", "Class 9-B", "Class 10-A", "Class 11-A"];
const subjects = ["Mathematics", "Physics", "English", "Computer Science"];
const departments = ["Mathematics", "Science", "English", "Computer Science"];

export const academicWorkflows: AcademicWorkflow[] = [
  {
    slug: "workload-management",
    actionLabel: "Manage Workload",
    title: "Manage Teacher Workload",
    description: "Assign, balance, and review teaching periods, non-teaching duties, class teacher duty, exam duty, club duty, and workload score.",
    submitLabel: "Save Workload",
    sections: [
      {
        title: "Workload Assignment",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Department", type: "select", options: departments },
          { label: "Subject", type: "select", options: subjects },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Academic Year", type: "select", options: ["2026-27", "2025-26"] },
          { label: "Weekly Teaching Periods", type: "number" },
          { label: "Non-teaching Duties", placeholder: "Clubs, assemblies, discipline duty" },
          { label: "Extra Duties", placeholder: "Exam duty, substitution, mentoring" },
          { label: "Free Periods", type: "number" },
          { label: "Maximum Allowed Periods", type: "number" },
          { label: "Workload Score", placeholder: "Balanced, Heavy, Overloaded" },
        ],
      },
    ],
    checklist: [
      "Check teacher timetable conflicts.",
      "Compare current load with maximum allowed periods.",
      "Balance department workload before saving.",
      "Export workload report after major changes.",
    ],
  },
  {
    slug: "substitution-management",
    actionLabel: "Assign Substitute",
    title: "Assign Substitute Teacher",
    description: "Create a substitute assignment using absent teacher, available teacher, day, period, room, reason, approval status, and timetable conflict checks.",
    submitLabel: "Save Substitution",
    sections: [
      {
        title: "Substitution Assignment",
        fields: [
          { label: "Absent Teacher", type: "select", options: teachers },
          { label: "Substitute Teacher", type: "select", options: teachers },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Subject", type: "select", options: subjects },
          { label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
          { label: "Period", type: "select", options: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6"] },
          { label: "Room", placeholder: "Room 201" },
          { label: "Reason", type: "textarea", placeholder: "Absent, leave, late arrival, training, or exam duty" },
          { label: "Original Timetable Slot", placeholder: "Teacher, subject, day, period" },
          { label: "Approval Status", type: "select", options: ["Pending", "Assigned", "Completed", "Cancelled"] },
          { label: "Assigned By", type: "select", options: ["Timetable Desk", "Academic Coordinator", "Principal Office"] },
        ],
      },
    ],
    checklist: [
      "Check free-period availability.",
      "Prefer subject or department match.",
      "Warn when substitute is overloaded.",
      "Notify substitute teacher after assignment.",
    ],
  },
  {
    slug: "class-teacher-management",
    actionLabel: "Assign Class Teacher",
    title: "Assign Class Teacher",
    description: "Manage class teacher mapping, student count, parent communication responsibility, attendance follow-up, and class-level duties.",
    submitLabel: "Save Class Teacher",
    sections: [
      {
        title: "Class Teacher Mapping",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Class", type: "select", options: ["Class 8", "Class 9", "Class 10", "Class 11"] },
          { label: "Section", type: "select", options: ["A", "B", "C"] },
          { label: "Academic Year", type: "select", options: ["2026-27", "2025-26"] },
          { label: "Student Count", type: "number" },
          { label: "Start Date", type: "date" },
          { label: "Responsibilities", type: "textarea", placeholder: "Attendance, PTM, discipline, student follow-up" },
          { label: "Parent Meeting Count", type: "number" },
          { label: "Attendance Follow-up Count", type: "number" },
          { label: "Status", type: "select", options: ["Active", "Transfer Pending", "Inactive"] },
        ],
      },
    ],
    checklist: [
      "Ensure one class-section has only one class teacher.",
      "Check teacher workload impact.",
      "Transfer responsibility before replacing a class teacher.",
      "Update parent communication ownership.",
    ],
  },
  {
    slug: "exam-duty-assignment",
    actionLabel: "Assign Exam Duty",
    title: "Assign Exam Duty",
    description: "Create invigilation, checking, moderation, result entry, room duty, and reporting-time assignments.",
    submitLabel: "Save Exam Duty",
    sections: [
      {
        title: "Exam Duty Details",
        fields: [
          { label: "Exam Name", placeholder: "Mid Term Exam" },
          { label: "Date", type: "date" },
          { label: "Start Time", type: "time" },
          { label: "End Time", type: "time" },
          { label: "Teacher", type: "select", options: teachers },
          { label: "Duty Type", type: "select", options: ["Invigilation", "Paper Checking", "Moderation", "Result Entry", "Room Duty"] },
          { label: "Room Number", placeholder: "Room 201" },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Subject", type: "select", options: subjects },
          { label: "Student Count", type: "number" },
          { label: "Reporting Time", type: "time" },
          { label: "Status", type: "select", options: ["Pending", "Assigned", "Completed"] },
          { label: "Remarks", type: "textarea" },
        ],
      },
    ],
    checklist: [
      "Check leave and timetable conflicts.",
      "Balance duty load by teacher.",
      "Verify exam room capacity.",
      "Print or export duty slip.",
    ],
  },
  {
    slug: "lesson-planning",
    actionLabel: "Create Lesson Plan",
    title: "Create Lesson Plan",
    description: "Plan daily or weekly teaching with chapter, topic, objective, method, resources, homework, assessment, and approval workflow.",
    submitLabel: "Save Lesson Plan",
    sections: [
      {
        title: "Lesson Plan",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Subject", type: "select", options: subjects },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Chapter", placeholder: "Quadratic Equations" },
          { label: "Topic", placeholder: "Solving by factorization" },
          { label: "Date", type: "date" },
          { label: "Period", type: "select", options: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6"] },
          { label: "Learning Objective", type: "textarea" },
          { label: "Teaching Method", placeholder: "Lecture, activity, lab, discussion" },
          { label: "Resources", placeholder: "Worksheet, projector, lab material" },
          { label: "Homework", type: "textarea" },
          { label: "Assessment Method", placeholder: "Quiz, oral check, worksheet" },
          { label: "Status", type: "select", options: ["Draft", "Submitted", "Approved", "Revision Required"] },
          { label: "Reviewer Remarks", type: "textarea" },
        ],
      },
    ],
    checklist: [
      "Map lesson to syllabus chapter.",
      "Include objective, homework, and assessment.",
      "Submit for coordinator approval.",
      "Compare planned vs actual teaching later.",
    ],
  },
  {
    slug: "syllabus-tracking",
    actionLabel: "Update Syllabus",
    title: "Update Syllabus Progress",
    description: "Track completed chapters, pending chapters, current chapter, delay reason, target date, revision status, and completion percentage.",
    submitLabel: "Save Progress",
    sections: [
      {
        title: "Syllabus Progress",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Subject", type: "select", options: subjects },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Total Chapters", type: "number" },
          { label: "Completed Chapters", type: "number" },
          { label: "Pending Chapters", type: "number" },
          { label: "Current Chapter", placeholder: "Algebra" },
          { label: "Completion Percentage", type: "number" },
          { label: "Target Completion Date", type: "date" },
          { label: "Delay Reason", type: "textarea" },
          { label: "Revision Status", type: "select", options: ["Not Started", "In Progress", "Completed"] },
          { label: "Last Updated", type: "date" },
        ],
      },
    ],
    checklist: [
      "Compare progress across sections.",
      "Flag classes behind target.",
      "Record delay reason when behind schedule.",
      "Update revision status before exams.",
    ],
  },
  {
    slug: "parent-meeting-records",
    actionLabel: "Record PTM",
    title: "Record Parent Meeting",
    description: "Schedule and record PTM discussions, parent concerns, teacher remarks, student follow-up, owner, status, and next meeting date.",
    submitLabel: "Save Meeting",
    sections: [
      {
        title: "Meeting Record",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Student", placeholder: "Student name" },
          { label: "Parent Name", placeholder: "Parent or guardian" },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Meeting Date", type: "date" },
          { label: "Meeting Type", type: "select", options: ["PTM", "Parent Call", "Counselling", "Follow-up"] },
          { label: "Discussion Points", type: "textarea" },
          { label: "Teacher Remarks", type: "textarea" },
          { label: "Parent Concerns", type: "textarea" },
          { label: "Follow-up Required", type: "select", options: ["Yes", "No"] },
          { label: "Follow-up Owner", type: "select", options: ["Class Teacher", "Academic Coordinator", "Principal Office"] },
          { label: "Next Meeting Date", type: "date" },
          { label: "Status", type: "select", options: ["Scheduled", "Completed", "Pending Follow-up"] },
        ],
      },
    ],
    checklist: [
      "Track parent attendance.",
      "Capture teacher remarks and parent concerns.",
      "Assign follow-up owner when needed.",
      "Schedule next meeting for unresolved issues.",
    ],
  },
  {
    slug: "communication",
    actionLabel: "Compose Message",
    title: "Compose Communication",
    description: "Send announcements, reminders, class updates, and parent/student messages by audience, channel, schedule, template, and delivery status.",
    submitLabel: "Save Message",
    sections: [
      {
        title: "Message Composer",
        fields: [
          { label: "Sender", type: "select", options: ["Admin Desk", "Principal Office", "Academic Coordinator", "Class Teacher"] },
          { label: "Audience", type: "select", options: ["Class", "Section", "Parents", "Students", "Teachers", "Staff"] },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Channel", type: "select", options: ["SMS", "Email", "App Notification", "WhatsApp Placeholder"] },
          { label: "Subject", placeholder: "Announcement subject" },
          { label: "Template", type: "select", options: ["Exam Reminder", "Homework", "PTM Notice", "Fee Reminder", "Custom"] },
          { label: "Attachment", placeholder: "Worksheet.pdf" },
          { label: "Schedule Date", type: "date" },
          { label: "Schedule Time", type: "time" },
          { label: "Message", type: "textarea" },
          { label: "Delivery Status", type: "select", options: ["Draft", "Scheduled", "Sent", "Failed"] },
        ],
      },
    ],
    checklist: [
      "Select correct audience and channel.",
      "Use template when possible.",
      "Review scheduled date and time.",
      "Track sent, delivered, read, and failed counts.",
    ],
  },
];

export function getAcademicWorkflow(slug: string) {
  return academicWorkflows.find((workflow) => workflow.slug === slug);
}
