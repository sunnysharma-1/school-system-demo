import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import {
  academicWorkflows,
  getAcademicWorkflow,
} from "@/lib/teacher-academic-workflows";

export function generateStaticParams() {
  return academicWorkflows.map((workflow) => ({
    slug: workflow.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getAcademicWorkflow(slug);

  return {
    title: workflow
      ? `${workflow.title} | SchoolSphere Admin`
      : "Academic Workflow | SchoolSphere Admin",
  };
}

export default async function AcademicManagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getAcademicWorkflow(slug);

  if (!workflow) {
    notFound();
  }

  return (
    <TeacherWorkflowForm
      title={workflow.title}
      description={workflow.description}
      backHref={`/teachers/academic/${workflow.slug}`}
      backLabel="Academic Operations"
      submitLabel={workflow.submitLabel}
      sections={workflow.sections}
      checklist={workflow.checklist}
    />
  );
}
