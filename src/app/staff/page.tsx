import Link from "next/link";
import { staffGroups, staffModules } from "@/lib/staff-data";

const stats = [
  ["Active Staff", "39", "Across 8 departments"],
  ["Attendance Today", "93%", "4 late marks"],
  ["Payroll Status", "88%", "May cycle"],
  ["Open Requests", "17", "Operations queue"],
];

const groupDetails: Record<string, { description: string; tone: string; summary: string[] }> = {
  "Core Staff Management": {
    description: "Staff profiles, onboarding, role assignment, documents, and operational overview.",
    tone: "blue",
    summary: ["Dashboard", "Profiles", "Registration", "Documents"],
  },
  "Attendance & Leave": {
    description: "Attendance, shift roster, leave, overtime, and daily duty coverage.",
    tone: "emerald",
    summary: ["Attendance", "Shifts", "Leave", "Overtime"],
  },
  "HR & Payroll": {
    description: "Payroll, contracts, verification, salary structure, and staff employment history.",
    tone: "violet",
    summary: ["Payroll", "Contracts", "Verification", "History"],
  },
  Operations: {
    description: "Assets, task allocation, service requests, maintenance, transport, and admin work.",
    tone: "amber",
    summary: ["Assets", "Tasks", "Requests", "Service"],
  },
  Performance: {
    description: "Training, reviews, discipline, grievance, appreciation, and improvement tracking.",
    tone: "rose",
    summary: ["Training", "Reviews", "Cases", "Goals"],
  },
  "Admin Controls": {
    description: "Staff access, permissions, reports, exports, audit trails, and management summaries.",
    tone: "slate",
    summary: ["Access", "Reports", "Audit", "Exports"],
  },
};

export const metadata = {
  title: "Staff Management | SchoolSphere Admin",
};

export default function StaffPage() {
  return (
    <main className="min-h-screen text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/" className="text-sm font-semibold text-blue-700 hover:text-blue-800">Back to Dashboard</Link>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Staff Management System</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Frontend workspace for non-teaching staff records, attendance,
              shift duty, HR, payroll, operations, performance, and reports.
            </p>
          </div>
          <Link href="/staff/staff-registration" className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-blue-700">
            Add Staff
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          {stats.map(([label, value, note]) => (
            <article key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-sm text-blue-700">{note}</p>
            </article>
          ))}
        </section>

        <div className="mt-6 space-y-6">
          {staffGroups.map((group) => {
            const modules = staffModules.filter((module) => module.group === group);
            const details = groupDetails[group] ?? groupDetails["Admin Controls"];
            return <StaffModuleGroupCard key={group} group={group} details={details} modules={modules} />;
          })}
        </div>
      </div>
    </main>
  );
}

function StaffModuleGroupCard({
  group,
  details,
  modules,
}: {
  group: string;
  details: { description: string; tone: string; summary: string[] };
  modules: typeof staffModules;
}) {
  const tone = groupTone(details.tone);
  const totalRecords = modules.reduce((sum, module) => sum + module.records.length, 0);

  return (
    <details open className={`group rounded-lg border bg-white shadow-sm ${tone.border}`}>
      <summary className="cursor-pointer list-none p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-4">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${tone.icon}`}>
              {group.split(" ").map((part) => part[0]).join("").slice(0, 2)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{group}</h2>
                <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${tone.badge}`}>{modules.length} pages</span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {totalRecords} demo records
                </span>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{details.description}</p>
            </div>
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold uppercase text-slate-600 transition group-open:bg-slate-50">
            Open / Close
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {details.summary.map((item) => (
            <span key={item} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${tone.soft}`}>
              {item}
            </span>
          ))}
        </div>
      </summary>

      <div className="border-t border-slate-100 px-5 pb-5">
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => (
            <Link
              key={module.slug}
              href={`/staff/${module.slug}`}
              className="group/module flex min-h-36 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${tone.badge}`}>Page {index + 1}</span>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-500">{module.records.length} rows</span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover/module:text-blue-700">{module.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{module.description}</p>
              </div>
              <span className="mt-4 text-xs font-bold uppercase text-blue-700">Open page</span>
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}

function groupTone(tone: string) {
  const tones: Record<string, { border: string; icon: string; badge: string; soft: string }> = {
    blue: { border: "border-blue-200", icon: "bg-blue-600 text-white", badge: "border-blue-200 bg-blue-50 text-blue-700", soft: "border-blue-100 bg-blue-50 text-blue-700" },
    emerald: { border: "border-emerald-200", icon: "bg-emerald-600 text-white", badge: "border-emerald-200 bg-emerald-50 text-emerald-700", soft: "border-emerald-100 bg-emerald-50 text-emerald-700" },
    violet: { border: "border-violet-200", icon: "bg-violet-600 text-white", badge: "border-violet-200 bg-violet-50 text-violet-700", soft: "border-violet-100 bg-violet-50 text-violet-700" },
    amber: { border: "border-amber-200", icon: "bg-amber-500 text-white", badge: "border-amber-200 bg-amber-50 text-amber-700", soft: "border-amber-100 bg-amber-50 text-amber-700" },
    rose: { border: "border-rose-200", icon: "bg-rose-600 text-white", badge: "border-rose-200 bg-rose-50 text-rose-700", soft: "border-rose-100 bg-rose-50 text-rose-700" },
    slate: { border: "border-slate-200", icon: "bg-slate-700 text-white", badge: "border-slate-200 bg-slate-50 text-slate-700", soft: "border-slate-200 bg-slate-50 text-slate-700" },
  };

  return tones[tone] ?? tones.blue;
}
