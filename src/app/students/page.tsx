import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, ClipboardCheck, Plus, UserRoundPlus, Users, WalletCards } from "lucide-react";
import { studentGroups, studentModules } from "@/lib/student-data";

const stats = [
  ["Total Students", "1,248", "Across 45 workflows", Users, "bg-slate-950 text-white"],
  ["Admissions", "146", "Enquiry to enrollment", UserRoundPlus, "bg-teal-100 text-teal-800"],
  ["Fee Collection", "78%", "Current month", WalletCards, "bg-amber-100 text-amber-800"],
  ["Attendance", "94%", "Today", ClipboardCheck, "bg-lime-100 text-lime-800"],
];

const groupDetails: Record<string, { description: string; tone: string; summary: string[] }> = {
  "Core Student Management": {
    description: "Overall student overview, alerts, lifecycle health, and school-wide student actions.",
    tone: "blue",
    summary: ["Dashboard", "Alerts", "Lifecycle", "Reports"],
  },
  Admissions: {
    description: "Enquiry, testing, admission registration, category verification, and family mapping.",
    tone: "emerald",
    summary: ["Enquiry", "Interview", "Registration", "Sibling Mapping"],
  },
  "Student Records": {
    description: "Profile, guardian, documents, medical, special needs, and portfolio files.",
    tone: "violet",
    summary: ["Profile", "Guardian", "Documents", "Health"],
  },
  Academics: {
    description: "Attendance, leave, homework, exam results, analytics, LMS, and remedial support.",
    tone: "sky",
    summary: ["Attendance", "Results", "Homework", "Analytics"],
  },
  "Finance & Services": {
    description: "Fees, scholarship, transport, hostel, library, meals, cards, and inventory.",
    tone: "amber",
    summary: ["Fees", "Transport", "Hostel", "ID Cards"],
  },
  "Student Life": {
    description: "Discipline, counselling, house, activities, achievements, trips, and gate pass workflows.",
    tone: "rose",
    summary: ["Discipline", "Wellness", "Activities", "Gate Pass"],
  },
  Admin: {
    description: "Promotion, communication, helpdesk, certificates, alumni, reports, and privacy controls.",
    tone: "slate",
    summary: ["Promotion", "Helpdesk", "Certificates", "Privacy"],
  },
};

export const metadata = {
  title: "Student Management | SchoolSphere Admin",
};

export default function StudentsPage() {
  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/" className="text-sm font-semibold text-teal-200 hover:text-white">Back to Dashboard</Link>
            <div className="mt-10 flex min-h-[220px] flex-col justify-end">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-teal-200">
                <BookOpenCheck size={24} />
              </span>
              <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl">Student Management</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                Enquiry, admission, records, academics, fees, services, student life, privacy, and reports.
              </p>
              <div className="mt-6">
                <Link href="/students/admission-registration/manage" className="flex h-10 w-fit items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-teal-300">
                  <Plus size={16} />
                  Add Student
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

        <div className="mt-4 space-y-6">
          {studentGroups.map((group) => {
            const modules = studentModules.filter((module) => module.group === group);
            const details = groupDetails[group] ?? groupDetails.Admin;
            return <StudentModuleGroupCard key={group} group={group} details={details} modules={modules} />;
          })}
        </div>
      </div>
    </main>
  );
}

function StudentModuleGroupCard({
  group,
  details,
  modules,
}: {
  group: string;
  details: { description: string; tone: string; summary: string[] };
  modules: typeof studentModules;
}) {
  const tone = groupTone(details.tone);
  const totalRecords = modules.reduce((sum, module) => sum + module.records.length, 0);

  return (
    <details open className={`group rounded-lg border bg-white/95 shadow-sm ${tone.border}`}>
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
          <span className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold uppercase text-slate-600 transition group-open:bg-slate-50">
            Toggle <ArrowUpRight size={13} />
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
        <div className="mt-5 grid auto-rows-[minmax(140px,auto)] gap-3 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => (
            <Link
              key={module.slug}
              href={`/students/${module.slug}`}
              className={`group/module flex min-h-36 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white hover:shadow-md ${
                index === 0 ? "md:col-span-2 xl:col-span-1" : ""
              }`}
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
    sky: {
      border: "border-sky-200",
      icon: "bg-sky-600 text-white",
      badge: "border-sky-200 bg-sky-50 text-sky-700",
      soft: "border-sky-100 bg-sky-50 text-sky-700",
    },
    amber: {
      border: "border-amber-200",
      icon: "bg-amber-500 text-white",
      badge: "border-amber-200 bg-amber-50 text-amber-700",
      soft: "border-amber-100 bg-amber-50 text-amber-700",
    },
    rose: {
      border: "border-rose-200",
      icon: "bg-rose-600 text-white",
      badge: "border-rose-200 bg-rose-50 text-rose-700",
      soft: "border-rose-100 bg-rose-50 text-rose-700",
    },
    slate: {
      border: "border-slate-200",
      icon: "bg-slate-700 text-white",
      badge: "border-slate-200 bg-slate-50 text-slate-700",
      soft: "border-slate-200 bg-slate-50 text-slate-700",
    },
  };

  return tones[tone] ?? tones.blue;
}
