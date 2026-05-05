import { notFound } from "next/navigation";
import { TeacherCoreModulePage } from "@/components/teacher-core-module-page";
import {
  getTeacherCoreModule,
  teacherCoreModules,
} from "@/lib/teacher-core-data";

export function generateStaticParams() {
  return teacherCoreModules.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const coreModule = getTeacherCoreModule(slug);

  if (!coreModule) {
    return {
      title: "Teacher Core Module",
    };
  }

  return {
    title: `${coreModule.title} | SchoolSphere Admin`,
    description: coreModule.description,
  };
}

export default async function TeacherCorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const coreModule = getTeacherCoreModule(slug);

  if (!coreModule) {
    notFound();
  }

  return <TeacherCoreModulePage module={coreModule} />;
}
