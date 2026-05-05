import { notFound } from "next/navigation";
import { PayrollModulePage } from "@/components/payroll-module-page";
import { getPayrollModule, payrollModules } from "@/lib/payroll-data";

export function generateStaticParams() {
  return payrollModules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const payrollModule = getPayrollModule(slug);
  return { title: payrollModule ? `${payrollModule.title} | Payroll Management` : "Payroll Management" };
}

export default async function PayrollModuleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const payrollModule = getPayrollModule(slug);
  if (!payrollModule) notFound();

  return <PayrollModulePage key={payrollModule.slug} module={payrollModule} />;
}
