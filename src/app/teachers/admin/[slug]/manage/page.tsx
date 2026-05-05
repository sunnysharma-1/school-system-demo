import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import { adminWorkflows, getAdminWorkflow } from "@/lib/teacher-admin-workflows";

export function generateStaticParams() {
  return adminWorkflows.map((workflow) => ({ slug: workflow.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workflow = getAdminWorkflow(slug);
  return {
    title: workflow ? `${workflow.title} | SchoolSphere Admin` : "Admin Workflow | SchoolSphere Admin",
  };
}

export default async function AdminManagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workflow = getAdminWorkflow(slug);

  if (!workflow) notFound();

  return (
    <TeacherWorkflowForm
      title={workflow.title}
      description={workflow.description}
      backHref={`/teachers/admin/${workflow.slug}`}
      backLabel="Admin Controls"
      submitLabel={workflow.submitLabel}
      sections={workflow.sections}
      checklist={workflow.checklist}
    />
  );
}
