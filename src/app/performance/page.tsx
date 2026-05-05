import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpenCheck,
  BriefcaseBusiness,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { performanceGroups, performanceModules } from "@/lib/performance-data";

const stats = [
  ["School Index", "91%", "overall health", TrendingUp, "bg-slate-950 text-white"],
  ["Student Average", "86.4", "academic score", BookOpenCheck, "bg-lime-100 text-lime-800"],
  ["Teacher Rating", "4.6", "latest review", GraduationCap, "bg-sky-100 text-sky-800"],
  ["Staff Quality", "88%", "task + service", BriefcaseBusiness, "bg-amber-100 text-amber-800"],
];

const groupDetails: Record<string, { description: string; icon: typeof TrendingUp; tone: string }> = {
  "Command Center": {
    description: "School-wide performance health, risks, recommendations, and recognition signals.",
    icon: TrendingUp,
    tone: "bg-slate-950 text-white",
  },
  "Student Performance": {
    description: "Academic growth, exam marks, attendance impact, weak students, remedial plans, and achievements.",
    icon: Users,
    tone: "bg-lime-100 text-lime-800",
  },
  "Teacher Performance": {
    description: "Result impact, observations, syllabus progress, feedback, KPIs, and awards.",
    icon: GraduationCap,
    tone: "bg-sky-100 text-sky-800",
  },
  "Staff Performance": {
    description: "Task quality, punctuality, supervisor reviews, service requests, training, and appreciation.",
    icon: BriefcaseBusiness,
    tone: "bg-amber-100 text-amber-800",
  },
  "Reports & Insights": {
    description: "Reports, recognition wall, risk alerts, improvement plans, and monthly review exports.",
    icon: BarChart3,
    tone: "bg-rose-100 text-rose-800",
  },
};

export const metadata = {
  title: "Performance Management | SchoolSphere Admin",
};

export default function PerformancePage() {
  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/" className="text-sm font-semibold text-lime-200 hover:text-white">Back to Dashboard</Link>
            <div className="mt-10 flex min-h-[230px] flex-col justify-end">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-lime-200">
                <TrendingUp size={24} />
              </span>
              <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl">Performance Management</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                A modern workspace for student growth, teacher impact, staff quality, recognition, risk alerts, and improvement plans.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/performance/dashboard" className="flex h-10 items-center gap-2 rounded-lg bg-lime-300 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-lime-200">
                  <Sparkles size={16} />
                  Open Dashboard
                </Link>
                <Link href="/performance/risk-alerts" className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100">
                  <ShieldAlert size={16} />
                  Review Risks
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

        <section className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {performanceGroups.map((group) => {
              const modules = performanceModules.filter((module) => module.group === group);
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
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">{modules.length} modules</span>
                  </div>
                  <div className="mt-5 grid auto-rows-[minmax(150px,auto)] gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {modules.map((module, index) => (
                      <Link
                        key={module.slug}
                        href={`/performance/${module.slug}`}
                        className={`group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-lime-200 hover:bg-white hover:shadow-md ${index === 0 ? "md:col-span-2 xl:col-span-1" : ""}`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="rounded-lg border border-lime-200 bg-lime-50 px-2.5 py-1 text-xs font-bold text-lime-700">{module.records.length} rows</span>
                            <ArrowUpRight size={16} className="text-slate-400 transition group-hover:text-slate-950" />
                          </div>
                          <h3 className="mt-4 text-sm font-bold text-slate-950 group-hover:text-lime-800">{module.title}</h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{module.description}</p>
                        </div>
                        <span className="mt-4 text-xs font-bold uppercase text-lime-700">{module.actionLabel}</span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <aside className="space-y-4">
            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">Fast Work</h2>
              <div className="mt-4 grid gap-2">
                {[
                  ["Open risk alerts", "/performance/risk-alerts", ShieldAlert],
                  ["Track improvement", "/performance/improvement-tracker", Target],
                  ["Recognition wall", "/performance/recognition-wall", Award],
                  ["Generate reports", "/performance/performance-reports", BarChart3],
                ].map(([label, href, Icon]) => (
                  <Link key={label as string} href={href as string} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-700 transition hover:border-lime-200 hover:bg-lime-50 hover:text-lime-800">
                    <span className="flex items-center gap-2"><Icon size={16} />{label as string}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
