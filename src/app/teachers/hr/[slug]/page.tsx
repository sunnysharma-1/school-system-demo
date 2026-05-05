import { notFound } from "next/navigation";
import { TeacherCoreModulePage } from "@/components/teacher-core-module-page";
import { getTeacherHrModule, teacherHrModules } from "@/lib/teacher-hr-data";

export function generateStaticParams() {
  return teacherHrModules.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hrModule = getTeacherHrModule(slug);

  return {
    title: hrModule
      ? `${hrModule.title} | SchoolSphere Admin`
      : "HR & Payroll | SchoolSphere Admin",
  };
}

export default async function TeacherHrPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hrModule = getTeacherHrModule(slug);

  if (!hrModule) {
    notFound();
  }

  return (
    <TeacherCoreModulePage module={hrModule} categoryLabel="HR & Payroll" />
  );
}
