import type { AcademicWorkflow } from "@/lib/teacher-academic-workflows";

const teachers = ["Anita Sharma", "Rahul Mehta", "Priya Nair", "Imran Khan"];
const classes = ["Class 8-C", "Class 9-B", "Class 10-A", "Class 11-A"];

export const performanceWorkflows: AcademicWorkflow[] = [
  {
    slug: "performance-management",
    actionLabel: "Start Review",
    title: "Start Performance Review",
    description: "Create a performance review with goals, KPIs, ratings, student outcomes, improvement plan, and approval status.",
    submitLabel: "Save Review",
    sections: [
      {
        title: "Performance Review",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Review Cycle", type: "select", options: ["Quarterly", "Half Yearly", "Annual"] },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Goal / KPI", placeholder: "Student result improvement" },
          { label: "Teaching Quality Score", type: "number" },
          { label: "Student Outcome Score", type: "number" },
          { label: "Professional Conduct Score", type: "number" },
          { label: "Overall Rating", placeholder: "4.6 / 5" },
          { label: "Improvement Plan", type: "textarea" },
          { label: "Reviewer Remarks", type: "textarea" },
          { label: "Status", type: "select", options: ["Draft", "Submitted", "Approved", "Revision Required"] },
        ],
      },
    ],
    checklist: [
      "Review goals and classroom outcomes.",
      "Compare rating with feedback and observation.",
      "Add improvement plan where required.",
      "Approve review for HR history.",
    ],
  },
  {
    slug: "teacher-feedback",
    actionLabel: "Collect Feedback",
    title: "Collect Teacher Feedback",
    description: "Capture student, parent, peer, coordinator, or principal feedback with score, sentiment, theme, and action items.",
    submitLabel: "Save Feedback",
    sections: [
      {
        title: "Feedback Record",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Feedback Source", type: "select", options: ["Student", "Parent", "Peer", "Coordinator", "Principal"] },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Feedback Theme", placeholder: "Communication, clarity, engagement" },
          { label: "Score", type: "number" },
          { label: "Sentiment", type: "select", options: ["Positive", "Neutral", "Review", "Concern"] },
          { label: "Feedback Notes", type: "textarea" },
          { label: "Action Item", type: "textarea" },
          { label: "Status", type: "select", options: ["Draft", "Reviewed", "Action Required", "Closed"] },
        ],
      },
    ],
    checklist: [
      "Capture source and theme clearly.",
      "Separate appreciation from action items.",
      "Escalate concern feedback when needed.",
      "Include reviewed feedback in performance cycle.",
    ],
  },
  {
    slug: "observation-inspection",
    actionLabel: "Add Observation",
    title: "Add Observation / Inspection",
    description: "Record classroom observation, teaching practices, compliance checks, inspection notes, scores, and follow-up actions.",
    submitLabel: "Save Observation",
    sections: [
      {
        title: "Observation Record",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Observation Type", type: "select", options: ["Classroom Observation", "Lab Inspection", "Teaching Observation", "Compliance Check"] },
          { label: "Class / Section", type: "select", options: classes },
          { label: "Observation Date", type: "date" },
          { label: "Teaching Method Score", type: "number" },
          { label: "Class Engagement Score", type: "number" },
          { label: "Compliance Score", type: "number" },
          { label: "Finding", type: "textarea" },
          { label: "Follow-up Action", type: "textarea" },
          { label: "Inspector", type: "select", options: ["Principal Office", "Academic Coordinator", "Department Head"] },
          { label: "Status", type: "select", options: ["Scheduled", "Completed", "Follow-up", "Closed"] },
        ],
      },
    ],
    checklist: [
      "Score teaching method and engagement.",
      "Record inspection evidence.",
      "Assign follow-up action.",
      "Close only after follow-up is verified.",
    ],
  },
  {
    slug: "awards-achievements",
    actionLabel: "Add Achievement",
    title: "Add Award / Achievement",
    description: "Record awards, nominations, certificates, academic contributions, recognitions, and achievement evidence.",
    submitLabel: "Save Achievement",
    sections: [
      {
        title: "Award / Achievement",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Achievement Type", type: "select", options: ["Award", "Certificate", "Nomination", "Publication", "Event Contribution"] },
          { label: "Achievement Title", placeholder: "Best Result Mentor" },
          { label: "Recognition Level", type: "select", options: ["School", "District", "State", "National"] },
          { label: "Award Date", type: "date" },
          { label: "Evidence / Certificate", placeholder: "Certificate file name" },
          { label: "Contribution Summary", type: "textarea" },
          { label: "Approved By", type: "select", options: ["Principal Office", "Management", "Academic Coordinator"] },
          { label: "Status", type: "select", options: ["Draft", "Nominated", "Approved", "Archived"] },
        ],
      },
    ],
    checklist: [
      "Verify achievement evidence.",
      "Capture recognition level.",
      "Approve before adding to profile.",
      "Use achievements in appraisal history.",
    ],
  },
  {
    slug: "disciplinary-remarks",
    actionLabel: "Add Remark",
    title: "Add Disciplinary / Remark",
    description: "Create warnings, complaints, appreciation notes, internal remarks, priorities, follow-up owners, and closure status.",
    submitLabel: "Save Remark",
    sections: [
      {
        title: "Remark Record",
        fields: [
          { label: "Teacher", type: "select", options: teachers },
          { label: "Remark Type", type: "select", options: ["Appreciation", "Warning", "Complaint", "Internal Remark"] },
          { label: "Priority", type: "select", options: ["Low", "Medium", "High"] },
          { label: "Date", type: "date" },
          { label: "Summary", placeholder: "Short summary" },
          { label: "Detailed Note", type: "textarea" },
          { label: "Follow-up Owner", type: "select", options: ["Principal Office", "HR Desk", "Academic Coordinator"] },
          { label: "Closure Note", type: "textarea" },
          { label: "Status", type: "select", options: ["Open", "Review", "Closed"] },
        ],
      },
    ],
    checklist: [
      "Separate appreciation and disciplinary notes.",
      "Set priority and follow-up owner.",
      "Keep sensitive remarks access-controlled later.",
      "Close with documented resolution.",
    ],
  },
];

export function getPerformanceWorkflow(slug: string) {
  return performanceWorkflows.find((workflow) => workflow.slug === slug);
}
