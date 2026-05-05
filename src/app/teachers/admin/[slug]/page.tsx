import { notFound } from "next/navigation";
import { TeacherCoreModulePage } from "@/components/teacher-core-module-page";
import { getTeacherAdminModule, teacherAdminModules } from "@/lib/teacher-admin-data";

export function generateStaticParams() {
  return teacherAdminModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const adminModule = getTeacherAdminModule(slug);
  return {
    title: adminModule ? `${adminModule.title} | SchoolSphere Admin` : "Admin Controls | SchoolSphere Admin",
  };
}

export default async function TeacherAdminPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const adminModule = getTeacherAdminModule(slug);

  if (!adminModule) notFound();

  return <TeacherCoreModulePage module={adminModule} categoryLabel="Admin Controls" />;
}
