import { notFound } from "next/navigation";
import { PerformanceModulePage } from "@/components/performance-module-page";
import { getPerformanceModule, performanceModules } from "@/lib/performance-data";

export function generateStaticParams() {
  return performanceModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const performanceModule = getPerformanceModule(slug);
  return { title: performanceModule ? `${performanceModule.title} | Performance Management` : "Performance Management" };
}

export default async function PerformanceModuleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const performanceModule = getPerformanceModule(slug);
  if (!performanceModule) notFound();

  return <PerformanceModulePage key={performanceModule.slug} module={performanceModule} />;
}
