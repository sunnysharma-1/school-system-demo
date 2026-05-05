import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  Download,
  FileText,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { reportGroups, reportModules } from "@/lib/report-data";
import { formatINR, getFeeSummary, getPayrollRunSummary, getRiskAlerts } from "@/lib/erp-store";

const payroll = getPayrollRunSummary();
const fees = getFeeSummary();
const risks = getRiskAlerts();

const stats = [
  ["Report Library", String(reportModules.length), "available reports", FileText, "bg-slate-950 text-white"],
  ["Payroll Net", formatINR(payroll.net), "salary reports", ClipboardList, "bg-cyan-100 text-cyan-800"],
  ["Fee Due", formatINR(fees.due), "dues reports", Landmark, "bg-amber-100 text-amber-800"],
  ["Risk Alerts", String(risks.length), "insight reports", ShieldCheck, "bg-rose-100 text-rose-800"],
];

const groupDetails: Record<string, { description: string; icon: typeof FileText; tone: string }> = {
  "Command Center": {
    description: "Executive overview, report queue, export center, and live school summary.",
    icon: BarChart3,
    tone: "bg-slate-950 text-white",
  },
  "Finance Reports": {
    description: "Fee collection, pending dues, student ledgers, discounts, and refund-ready reporting.",
    icon: Landmark,
    tone: "bg-cyan-100 text-cyan-800",
  },
  "Payroll Reports": {
    description: "Teacher and staff salary, deductions, bank readiness, and payslip reporting.",
    icon: ClipboardList,
    tone: "bg-amber-100 text-amber-800",
  },
  "Performance Reports": {
    description: "Student, teacher, and staff performance scorecards, reviews, and comparison reports.",
    icon: TrendingUp,
    tone: "bg-lime-100 text-lime-800",
  },
  "Insights & Audit": {
    description: "Risk alerts, audit trail, management summary, and principal-ready exports.",
    icon: ShieldCheck,
    tone: "bg-rose-100 text-rose-800",
  },
};

export const metadata = {
  title: "Report Management | SchoolSphere Admin",
};

export default function ReportsPage() {
  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/" className="text-sm font-semibold text-cyan-200 hover:text-white">Back to Dashboard</Link>
            <div className="mt-10 flex min-h-[230px] flex-col justify-end">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-cyan-200">
                <FileText size={24} />
              </span>
              <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl">Report Management</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                A complete report center for finance, payroll, performance, risks, audit, management summaries, print, and export.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/reports/management-summary" className="flex h-10 items-center gap-2 rounded-lg bg-cyan-300 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-cyan-200">
                  <BarChart3 size={16} />
                  Management Summary
                </Link>
                <Link href="/reports/overview" className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100">
                  <Download size={16} />
                  Export Center
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map(([label, value, note, Icon, tone]) => (
              <article key={label as string} className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
                <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-lg ${tone as string}`}>
                  <Icon size={18} />
                </div>
                <p className="text-sm font-semibold text-slate-500">{label as string}</p>
                <p className="mt-3 text-3xl font-bold text-slate-950">{value as string}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{note as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 space-y-4">
          {reportGroups.map((group) => {
            const modules = reportModules.filter((module) => module.group === group);
            const detail = groupDetails[group];
            const Icon = detail.icon;
            return (
              <section key={group} className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex gap-4">
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${detail.tone}`}>
                      <Icon size={22} />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-slate-950">{group}</h2>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">{detail.description}</p>
                    </div>
                  </div>
                  <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">{modules.length} reports</span>
                </div>
                <div className="mt-5 grid auto-rows-[minmax(150px,auto)] gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {modules.map((module, index) => (
                    <Link
                      key={module.slug}
                      href={`/reports/${module.slug}`}
                      className={`group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-white hover:shadow-md ${index === 0 ? "md:col-span-2 xl:col-span-1" : ""}`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="rounded-lg border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-xs font-bold text-cyan-700">{module.rows.length} rows</span>
                          <ArrowUpRight size={16} className="text-slate-400 transition group-hover:text-slate-950" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold text-slate-950 group-hover:text-cyan-800">{module.title}</h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{module.description}</p>
                      </div>
                      <span className="mt-4 text-xs font-bold uppercase text-cyan-700">{module.actionLabel}</span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </section>
      </div>
    </main>
  );
}
