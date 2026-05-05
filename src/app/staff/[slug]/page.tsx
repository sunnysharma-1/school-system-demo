import { notFound } from "next/navigation";
import { StaffModulePage } from "@/components/staff-module-page";
import { getStaffModule, staffModules } from "@/lib/staff-data";

export function generateStaticParams() {
  return staffModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staffModule = getStaffModule(slug);
  return { title: staffModule ? `${staffModule.title} | Staff Management` : "Staff Module" };
}

export default async function StaffModuleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staffModule = getStaffModule(slug);
  if (!staffModule) notFound();

  return <StaffModulePage module={staffModule} />;
}
