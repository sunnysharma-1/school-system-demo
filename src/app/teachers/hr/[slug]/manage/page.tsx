import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import { getHrWorkflow, hrWorkflows } from "@/lib/teacher-hr-workflows";

export function generateStaticParams() {
  return hrWorkflows.map((workflow) => ({
    slug: workflow.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getHrWorkflow(slug);

  return {
    title: workflow
      ? `${workflow.title} | SchoolSphere Admin`
      : "HR Workflow | SchoolSphere Admin",
  };
}

export default async function HrManagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getHrWorkflow(slug);

  if (!workflow) {
    notFound();
  }

  return (
    <TeacherWorkflowForm
      title={workflow.title}
      description={workflow.description}
      backHref={`/teachers/hr/${workflow.slug}`}
      backLabel="HR & Payroll"
      submitLabel={workflow.submitLabel}
      sections={workflow.sections}
      checklist={workflow.checklist}
    />
  );
}
