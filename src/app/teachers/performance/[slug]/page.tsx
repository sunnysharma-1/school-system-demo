import { notFound } from "next/navigation";
import { TeacherCoreModulePage } from "@/components/teacher-core-module-page";
import {
  getTeacherPerformanceModule,
  teacherPerformanceModules,
} from "@/lib/teacher-performance-data";

export function generateStaticParams() {
  return teacherPerformanceModules.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const performanceModule = getTeacherPerformanceModule(slug);

  return {
    title: performanceModule
      ? `${performanceModule.title} | SchoolSphere Admin`
      : "Performance | SchoolSphere Admin",
  };
}

export default async function TeacherPerformancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const performanceModule = getTeacherPerformanceModule(slug);

  if (!performanceModule) {
    notFound();
  }

  return (
    <TeacherCoreModulePage
      module={performanceModule}
      categoryLabel="Performance"
    />
  );
}
