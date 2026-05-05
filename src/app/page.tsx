import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  GraduationCap,
  Landmark,
  Plus,
  TrendingUp,
  Users,
  WalletCards,
} from "lucide-react";

const modules = [
  {
    name: "Teacher Management",
    href: "/teachers",
    metric: "84",
    label: "active teachers",
    icon: GraduationCap,
    className: "md:col-span-2 xl:col-span-1",
    accent: "bg-sky-500",
    tint: "bg-sky-50 text-sky-700 border-sky-100",
    details: ["Profiles", "Payroll", "Performance"],
  },
  {
    name: "Student Management",
    href: "/students",
    metric: "1,248",
    label: "enrolled students",
    icon: Users,
    className: "xl:row-span-2",
    accent: "bg-teal-500",
    tint: "bg-teal-50 text-teal-700 border-teal-100",
    details: ["Admissions", "Profiles", "Sections"],
  },
  {
    name: "Staff Management",
    href: "/staff",
    metric: "39",
    label: "non-teaching staff",
    icon: BriefcaseBusiness,
    className: "",
    accent: "bg-indigo-500",
    tint: "bg-indigo-50 text-indigo-700 border-indigo-100",
    details: ["Roles", "Shifts", "Records"],
  },
  {
    name: "Teacher & Staff Payroll",
    href: "/payroll/process-payroll",
    metric: "92%",
    label: "payroll prepared",
    icon: WalletCards,
    className: "",
    accent: "bg-violet-500",
    tint: "bg-violet-50 text-violet-700 border-violet-100",
    details: ["Salary", "Deductions", "Payslips"],
  },
  {
    name: "Student Payroll",
    href: "/payroll/payments-receipts",
    metric: "78%",
    label: "fees collected",
    icon: Landmark,
    className: "",
    accent: "bg-amber-500",
    tint: "bg-amber-50 text-amber-700 border-amber-100",
    details: ["Invoices", "Payments", "Dues"],
  },
  {
    name: "Student Performance",
    href: "/performance/student-overview",
    metric: "86.4",
    label: "average score",
    icon: BookOpenCheck,
    className: "md:col-span-2 xl:col-span-1",
    accent: "bg-lime-500",
    tint: "bg-lime-50 text-lime-700 border-lime-100",
    details: ["Marks", "Reports", "Progress"],
  },
  {
    name: "Staff & Teacher Performance",
    href: "/performance/teacher-overview",
    metric: "4.6",
    label: "review rating",
    icon: TrendingUp,
    className: "",
    accent: "bg-rose-500",
    tint: "bg-rose-50 text-rose-700 border-rose-100",
    details: ["Reviews", "Goals", "Feedback"],
  },
];

const activities = [
  ["09:00", "Teacher attendance review", "12 pending approvals", "bg-sky-500"],
  ["11:30", "Student fee follow-up", "36 invoices due this week", "bg-amber-500"],
  ["14:00", "Performance report cycle", "Class 9 and 10 reports ready", "bg-lime-500"],
];

const topStats = [
  ["Total People", "1,371", "Teachers, students, and staff", Users, "bg-slate-950 text-white"],
  ["Monthly Flow", "INR 18.6L", "Payroll and fee collection", WalletCards, "bg-amber-100 text-amber-800"],
  ["Performance Index", "91%", "Academic and workforce tracking", BadgeCheck, "bg-teal-100 text-teal-800"],
];

const quickActions = [
  ["New Admission", "/students/admission-registration/manage", Plus],
  ["Mark Attendance", "/teachers/core/attendance/mark", ClipboardCheck],
  ["Payroll Review", "/payroll", WalletCards],
  ["Generate Report", "/reports", TrendingUp],
];

export default function Home() {
  return (
    <main className="min-h-screen pb-16 text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <div className="flex min-h-[280px] flex-col justify-between gap-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold uppercase text-sky-100">
                  Live ERP Overview
                </span>
                <span className="rounded-lg bg-teal-300 px-3 py-1.5 text-xs font-bold uppercase text-slate-950">
                  2026-27
                </span>
              </div>
              <div>
                <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
                  School Management Dashboard
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
                  Teacher, student, staff, payroll, performance, and reports are grouped into a fast operational workspace.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="flex h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-slate-100">
                  <TrendingUp size={17} />
                  Export Report
                </button>
                <button className="flex h-11 items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-teal-300">
                  <Plus size={17} />
                  Add Record
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            {topStats.map(([label, value, note, Icon, tone]) => (
              <article key={label as string} className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
                <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg ${tone as string}`}>
                  <Icon size={20} />
                </div>
                <p className="text-sm font-semibold text-slate-500">{label as string}</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">{value as string}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{note as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="grid auto-rows-[minmax(190px,auto)] gap-4 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <Link
                  key={module.name}
                  href={module.href}
                  className={`group flex flex-col justify-between rounded-lg border border-white/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl ${module.className}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg border ${module.tint}`}>
                        <Icon size={22} />
                      </div>
                      <ArrowUpRight size={18} className="text-slate-400 transition group-hover:text-slate-950" />
                    </div>
                    <div className={`mt-6 h-1.5 w-14 rounded-full ${module.accent}`} />
                    <h2 className="mt-4 text-lg font-bold text-slate-950">{module.name}</h2>
                    <p className="mt-2 text-sm text-slate-500">{module.label}</p>
                  </div>
                  <div>
                    <div className="mt-6 text-4xl font-bold text-slate-950">{module.metric}</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {module.details.map((detail) => (
                        <span
                          key={detail}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <aside className="space-y-4">
            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-950">Quick Actions</h2>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">4</span>
              </div>
              <div className="mt-4 grid gap-2">
                {quickActions.map(([label, href, Icon]) => (
                  <Link
                    key={label as string}
                    href={href as string}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={16} />
                      {label as string}
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-950">Today</h2>
                <BellRing size={18} className="text-amber-600" />
              </div>
              <div className="mt-4 space-y-3">
                {activities.map(([time, title, note, dot]) => (
                  <div key={title} className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
                    <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
                    <div>
                      <div className="text-xs font-bold uppercase text-slate-500">{time}</div>
                      <div className="mt-1 text-sm font-bold text-slate-950">{title}</div>
                      <div className="mt-1 text-sm text-slate-500">{note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
