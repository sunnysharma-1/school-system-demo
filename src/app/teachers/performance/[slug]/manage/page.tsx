import { notFound } from "next/navigation";
import { TeacherWorkflowForm } from "@/components/teacher-workflow-form";
import {
  getPerformanceWorkflow,
  performanceWorkflows,
} from "@/lib/teacher-performance-workflows";

export function generateStaticParams() {
  return performanceWorkflows.map((workflow) => ({
    slug: workflow.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getPerformanceWorkflow(slug);

  return {
    title: workflow
      ? `${workflow.title} | SchoolSphere Admin`
      : "Performance Workflow | SchoolSphere Admin",
  };
}

export default async function PerformanceManagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflow = getPerformanceWorkflow(slug);

  if (!workflow) {
    notFound();
  }

  return (
    <TeacherWorkflowForm
      title={workflow.title}
      description={workflow.description}
      backHref={`/teachers/performance/${workflow.slug}`}
      backLabel="Performance"
      submitLabel={workflow.submitLabel}
      sections={workflow.sections}
      checklist={workflow.checklist}
    />
  );
}
