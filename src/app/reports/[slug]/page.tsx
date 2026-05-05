import { notFound } from "next/navigation";
import { ReportModulePage } from "@/components/report-module-page";
import { getReportModule, reportModules } from "@/lib/report-data";

export function generateStaticParams() {
  return reportModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const reportModule = getReportModule(slug);
  return { title: reportModule ? `${reportModule.title} | Report Management` : "Report Management" };
}

export default async function ReportModuleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const reportModule = getReportModule(slug);
  if (!reportModule) notFound();

  return <ReportModulePage module={reportModule} />;
}
