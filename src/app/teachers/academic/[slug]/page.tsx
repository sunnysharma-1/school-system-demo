import { notFound } from "next/navigation";
import { TeacherCoreModulePage } from "@/components/teacher-core-module-page";
import {
  getTeacherAcademicModule,
  teacherAcademicModules,
} from "@/lib/teacher-academic-data";

export function generateStaticParams() {
  return teacherAcademicModules.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const academicModule = getTeacherAcademicModule(slug);

  if (!academicModule) {
    return {
      title: "Academic Operations | SchoolSphere Admin",
    };
  }

  return {
    title: `${academicModule.title} | SchoolSphere Admin`,
    description: academicModule.description,
  };
}

export default async function TeacherAcademicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const academicModule = getTeacherAcademicModule(slug);

  if (!academicModule) {
    notFound();
  }

  return (
    <TeacherCoreModulePage
      module={academicModule}
      categoryLabel="Academic Operations"
    />
  );
}
