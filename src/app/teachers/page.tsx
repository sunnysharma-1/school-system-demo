import Link from "next/link";
import { teacherAdminModules } from "@/lib/teacher-admin-data";
import { teacherAcademicModules } from "@/lib/teacher-academic-data";
import { teacherCoreModules } from "@/lib/teacher-core-data";
import { teacherHrModules } from "@/lib/teacher-hr-data";
import { teacherPerformanceModules } from "@/lib/teacher-performance-data";
import { getTeacherSlugByName } from "@/lib/teachers";

const moduleGroups = [
  {
    title: "Core Management",
    description: "Daily records and essential teacher administration.",
    tone: "blue",
    summary: ["Attendance", "Profiles", "Timetable", "Documents"],
    modules: teacherCoreModules.map((module) => ({
      name: module.title,
      description: module.description,
      records: module.records.length,
      href: `/teachers/core/${module.slug}`,
    })),
  },
  {
    title: "Academic Operations",
    description: "Classroom planning, coverage, duties, and teaching workload.",
    tone: "emerald",
    summary: ["Workload", "Substitution", "Lesson Plans", "Communication"],
    modules: teacherAcademicModules.map((module) => ({
      name: module.title,
      description: module.description,
      records: module.records.length,
      href: `/teachers/academic/${module.slug}`,
    })),
  },
  {
    title: "HR & Payroll",
    description: "Employment lifecycle, salary processing, and staff history.",
    tone: "violet",
    summary: ["Payroll", "Contracts", "Training", "Exit Records"],
    modules: teacherHrModules.map((module) => ({
      name: module.title,
      description: module.description,
      records: module.records.length,
      href: `/teachers/hr/${module.slug}`,
    })),
  },
  {
    title: "Performance",
    description: "Quality tracking, feedback, reviews, and recognition.",
    tone: "rose",
    summary: ["Reviews", "Feedback", "Observation", "Awards"],
    modules: teacherPerformanceModules.map((module) => ({
      name: module.title,
      description: module.description,
      records: module.records.length,
      href: `/teachers/performance/${module.slug}`,
    })),
  },
  {
    title: "Admin Controls",
    description: "Access, reporting, requests, and school-level oversight.",
    tone: "amber",
    summary: ["Permissions", "Tasks", "Grievance", "Reports"],
    modules: teacherAdminModules.map((module) => ({
      name: module.title,
      description: module.description,
      records: module.records.length,
      href: `/teachers/admin/${module.slug}`,
    })),
  },
];

const stats = [
  ["Active Teachers", "84", "7 departments"],
  ["Attendance Today", "96%", "3 leave requests"],
  ["Payroll Status", "92%", "May cycle"],
  ["Avg Performance", "4.6", "Latest review"],
];

const teachers = [
  ["Anita Sharma", "Mathematics", "Class 10-A", "Full-time", "Excellent"],
  ["Rahul Mehta", "Science", "Class 9-B", "Full-time", "Good"],
  ["Priya Nair", "English", "Class 8-C", "Contract", "Excellent"],
  ["Imran Khan", "Computer Science", "Class 11-A", "Full-time", "Good"],
];

const workflows = [
  "Add teacher and collect personal, qualification, emergency, and verification details.",
  "Assign department, class, subject, timetable, workload, and class teacher duty.",
  "Track attendance, leave, substitution, exam duties, lesson plans, and syllabus coverage.",
  "Manage payroll, contracts, increments, assets, documents, and exit records.",
  "Review performance through observations, feedback, remarks, achievements, and reports.",
];

export default function TeachersPage() {
  return (
    <main className="min-h-screen text-slate-800">
      <div className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              href="/"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Back to Dashboard
            </Link>
            <h1 className="mt-3 text-2xl font-bold tracking-normal text-slate-900 sm:text-3xl">
              Teacher Management System
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Complete frontend workspace for teacher records, academic duties,
              HR, payroll, performance, communication, reporting, and lifecycle
              management.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50">
              Import Teachers
            </button>
            <Link
              href="/teachers/add"
              className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              Add Teacher
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          {stats.map(([label, value, note]) => (
            <article
              key={label}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-sm text-blue-700">{note}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            {moduleGroups.map((group) => (
              <TeacherModuleGroupCard key={group.title} group={group} />
            ))}
          </div>

          <aside className="space-y-6">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Teacher Directory</h2>
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-3 py-3 font-semibold">Teacher</th>
                      <th className="px-3 py-3 font-semibold">Subject</th>
                      <th className="px-3 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe4ee] bg-white">
                    {teachers.map(([name, subject, section, type, rating]) => (
                      <tr key={name}>
                        <td className="px-3 py-3">
                          <TeacherDirectoryName name={name} />
                          <div className="text-xs text-slate-500">{section}</div>
                        </td>
                        <td className="px-3 py-3 text-slate-600">{subject}</td>
                        <td className="px-3 py-3">
                          <div className="text-xs font-semibold text-emerald-700">
                            {rating}
                          </div>
                          <div className="text-xs text-slate-500">{type}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-lg border border-blue-200 bg-blue-600 p-5 text-white shadow-sm">
              <h2 className="text-lg font-bold">Workflow</h2>
              <ol className="mt-4 space-y-3">
                {workflows.map((workflow, index) => (
                  <li key={workflow} className="flex gap-3 text-sm leading-6">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <span className="text-blue-50">{workflow}</span>
                  </li>
                ))}
              </ol>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}

function TeacherModuleGroupCard({ group }: { group: (typeof moduleGroups)[number] }) {
  const tone = groupTone(group.tone);
  const totalRecords = group.modules.reduce((sum, module) => sum + module.records, 0);

  return (
    <details open className={`group rounded-lg border bg-white shadow-sm ${tone.border}`}>
      <summary className="cursor-pointer list-none p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-4">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${tone.icon}`}>
              {group.title.split(" ").map((part) => part[0]).join("").slice(0, 2)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{group.title}</h2>
                <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${tone.badge}`}>
                  {group.modules.length} pages
                </span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {totalRecords} demo records
                </span>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{group.description}</p>
            </div>
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold uppercase text-slate-600 transition group-open:bg-slate-50">
            Open / Close
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {group.summary.map((item) => (
            <span key={item} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${tone.soft}`}>
              {item}
            </span>
          ))}
        </div>
      </summary>

      <div className="border-t border-slate-100 px-5 pb-5">
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {group.modules.map((module, index) => (
            <Link
              key={module.name}
              href={module.href}
              className="group/module flex min-h-36 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${tone.badge}`}>Page {index + 1}</span>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-500">{module.records} rows</span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover/module:text-blue-700">{module.name}</h3>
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
    blue: {
      border: "border-blue-200",
      icon: "bg-blue-600 text-white",
      badge: "border-blue-200 bg-blue-50 text-blue-700",
      soft: "border-blue-100 bg-blue-50 text-blue-700",
    },
    emerald: {
      border: "border-emerald-200",
      icon: "bg-emerald-600 text-white",
      badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
      soft: "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
    violet: {
      border: "border-violet-200",
      icon: "bg-violet-600 text-white",
      badge: "border-violet-200 bg-violet-50 text-violet-700",
      soft: "border-violet-100 bg-violet-50 text-violet-700",
    },
    rose: {
      border: "border-rose-200",
      icon: "bg-rose-600 text-white",
      badge: "border-rose-200 bg-rose-50 text-rose-700",
      soft: "border-rose-100 bg-rose-50 text-rose-700",
    },
    amber: {
      border: "border-amber-200",
      icon: "bg-amber-500 text-white",
      badge: "border-amber-200 bg-amber-50 text-amber-700",
      soft: "border-amber-100 bg-amber-50 text-amber-700",
    },
  };

  return tones[tone] ?? tones.blue;
}

function TeacherDirectoryName({ name }: { name: string }) {
  const slug = getTeacherSlugByName(name);

  if (!slug) {
    return <span className="font-semibold">{name}</span>;
  }

  return (
    <Link
      href={`/teachers/profile/${slug}`}
      className="font-semibold text-blue-700 hover:text-blue-800"
    >
      {name}
    </Link>
  );
}
