import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import { getStudentModule, studentModules } from "@/lib/student-data";

export function generateStaticParams() {
  return studentModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const studentModule = getStudentModule(slug);
  return { title: studentModule ? `${studentModule.actionLabel} | ${studentModule.title}` : "Student Workflow" };
}

export default async function StudentManagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const studentModule = getStudentModule(slug);
  if (!studentModule) notFound();

  return (
    <TeacherWorkflowForm
      title={studentModule.actionLabel}
      description={studentModule.description}
      backHref={`/students/${studentModule.slug}`}
      backLabel={studentModule.title}
      submitLabel="Save"
      sections={[
        {
          title: `${studentModule.title} Details`,
          fields: [
            { label: "Student", placeholder: "Student name" },
            { label: "Class / Section", type: "select", options: ["Class 8-C", "Class 9-B", "Class 10-A", "Class 11-A"] },
            { label: "Status", type: "select", options: ["Active", "Pending", "Review", "Completed"] },
            ...studentModule.fields.map((field) => ({ label: field, placeholder: field })),
            { label: "Notes", type: "textarea", placeholder: "Workflow notes, approvals, remarks, or follow-up details" },
          ],
        },
      ]}
      checklist={[
        "Verify student and class details.",
        "Complete required module-specific fields.",
        "Review status and approval owner.",
        "Save demo record and show confirmation.",
      ]}
    />
  );
}
