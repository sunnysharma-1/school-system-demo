import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import { getStaffModule, staffModules } from "@/lib/staff-data";

export function generateStaticParams() {
  return staffModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staffModule = getStaffModule(slug);
  return { title: staffModule ? `${staffModule.actionLabel} | ${staffModule.title}` : "Staff Workflow" };
}

export default async function StaffManagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staffModule = getStaffModule(slug);
  if (!staffModule) notFound();

  return (
    <TeacherWorkflowForm
      title={staffModule.actionLabel}
      description={staffModule.description}
      backHref={`/staff/${staffModule.slug}`}
      backLabel={staffModule.title}
      submitLabel="Save"
      sections={[
        {
          title: `${staffModule.title} Details`,
          fields: [
            { label: "Staff Member", placeholder: "Staff name" },
            { label: "Department", type: "select", options: ["Administration", "Transport", "Maintenance", "Library"] },
            { label: "Role", placeholder: "Staff role or designation" },
            { label: "Status", type: "select", options: ["Active", "Pending", "Review", "Completed"] },
            { label: staffModule.primaryLabel, placeholder: staffModule.primaryLabel },
            { label: staffModule.secondaryLabel, placeholder: staffModule.secondaryLabel },
            { label: staffModule.scoreLabel, placeholder: staffModule.scoreLabel },
            { label: "Notes", type: "textarea", placeholder: "Workflow notes, approvals, remarks, or follow-up details" },
          ],
        },
      ]}
      checklist={[
        "Verify staff member and department details.",
        "Complete required module-specific fields.",
        "Review status, owner, and approval route.",
        "Save demo record and show confirmation.",
      ]}
    />
  );
}
