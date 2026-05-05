import { notFound } from "next/navigation";
import { StudentModulePage } from "@/components/student-module-page";
import { getStudentModule, studentModules } from "@/lib/student-data";

export function generateStaticParams() {
  return studentModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const studentModule = getStudentModule(slug);
  return { title: studentModule ? `${studentModule.title} | Student Management` : "Student Management" };
}

export default async function StudentModuleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const studentModule = getStudentModule(slug);
  if (!studentModule) notFound();
  return <StudentModulePage module={studentModule} />;
}
