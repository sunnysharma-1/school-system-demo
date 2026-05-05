import Link from "next/link";
import { studentGroups, studentModules } from "@/lib/student-data";
import { Users, GraduationCap, Wallet, Activity, ArrowRight, BookOpen, User, Shield, Briefcase, FileText, BarChart3, ChevronRight } from "lucide-react";

const stats = [
  { label: "Total Students", value: "1,248", note: "Across 45 student workflows", icon: Users, color: "from-blue-500 to-indigo-600", bg: "bg-blue-50", text: "text-blue-600" },
  { label: "Admissions", value: "146", note: "Enquiry to enrollment", icon: GraduationCap, color: "from-emerald-400 to-teal-500", bg: "bg-emerald-50", text: "text-emerald-600" },
  { label: "Fee Collection", value: "78%", note: "Current month", icon: Wallet, color: "from-violet-500 to-purple-600", bg: "bg-violet-50", text: "text-violet-600" },
  { label: "Attendance", value: "94%", note: "Today", icon: Activity, color: "from-amber-400 to-orange-500", bg: "bg-amber-50", text: "text-amber-600" },
];

const groupDetails: Record<string, { description: string; tone: string; summary: string[]; icon: any }> = {
  "Core Student Management": {
    description: "Overall student overview, alerts, lifecycle health, and school-wide student actions.",
    tone: "blue",
    summary: ["Dashboard", "Alerts", "Lifecycle", "Reports"],
    icon: User,
  },
  Admissions: {
    description: "Enquiry, testing, admission registration, category verification, and family mapping.",
    tone: "emerald",
    summary: ["Enquiry", "Interview", "Registration", "Sibling Mapping"],
    icon: FileText,
  },
  "Student Records": {
    description: "Profile, guardian, documents, medical, special needs, and portfolio files.",
    tone: "violet",
    summary: ["Profile", "Guardian", "Documents", "Health"],
    icon: BookOpen,
  },
  Academics: {
    description: "Attendance, leave, homework, exam results, analytics, LMS, and remedial support.",
    tone: "sky",
    summary: ["Attendance", "Results", "Homework", "Analytics"],
    icon: BarChart3,
  },
  "Finance & Services": {
    description: "Fees, scholarship, transport, hostel, library, meals, cards, and inventory.",
    tone: "amber",
    summary: ["Fees", "Transport", "Hostel", "ID Cards"],
    icon: Briefcase,
  },
  "Student Life": {
    description: "Discipline, counselling, house, activities, achievements, trips, and gate pass workflows.",
    tone: "rose",
    summary: ["Discipline", "Wellness", "Activities", "Gate Pass"],
    icon: Activity,
  },
  Admin: {
    description: "Promotion, communication, helpdesk, certificates, alumni, reports, and privacy controls.",
    tone: "slate",
    summary: ["Promotion", "Helpdesk", "Certificates", "Privacy"],
    icon: Shield,
  },
};

export const metadata = {
  title: "Student Management | SchoolSphere Admin",
};

export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-slate-50/50 text-slate-800 selection:bg-blue-100 selection:text-blue-900 pb-20">
      {/* Dynamic Header */}
      <div className="relative overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"></div>
        
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
                <ChevronRight className="h-4 w-4 rotate-180" />
                Back to Dashboard
              </Link>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Management</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Complete student lifecycle: enquiry, admission, records, academics, fees, services, student life, administration, privacy, and reports.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link 
              href="/students/admission-registration/manage" 
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0"></span>
              <span className="relative flex items-center gap-2">
                Add Student
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Stats Section */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1">
                <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${stat.color} opacity-[0.03] transition-transform duration-500 group-hover:scale-150`}></div>
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.text} ring-1 ring-inset ring-slate-100`}>
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <p className="text-2xl font-bold tracking-tight text-slate-900">{stat.value}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${stat.bg} ${stat.text} ring-${stat.text.split('-')[1]}-200/50`}>
                    {stat.note}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Modules Section */}
        <div className="mt-12 space-y-10">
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
  details: { description: string; tone: string; summary: string[]; icon: any };
  modules: typeof studentModules;
}) {
  const tone = groupTone(details.tone);
  const totalRecords = modules.reduce((sum, module) => sum + module.records.length, 0);
  const GroupIcon = details.icon;

  return (
    <section className="relative rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden">
      {/* Top Banner */}
      <div className={`absolute top-0 left-0 w-1.5 h-full ${tone.borderBar}`}></div>
      
      <div className="p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-5">
            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ring-1 ring-inset ${tone.iconWrapper}`}>
              <GroupIcon className={`h-7 w-7 ${tone.iconColor}`} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">{group}</h2>
                <div className="flex gap-2">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tone.badge}`}>
                    {modules.length} modules
                  </span>
                  <span className="inline-flex items-center rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                    {totalRecords} records
                  </span>
                </div>
              </div>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-500">{details.description}</p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {details.summary.map((item) => (
                  <span key={item} className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200/60">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => (
            <Link
              key={module.slug}
              href={`/students/${module.slug}`}
              className="group/card relative flex flex-col justify-between rounded-xl bg-slate-50 p-5 ring-1 ring-slate-200/60 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 hover:ring-slate-300"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-semibold text-slate-900 transition-colors group-hover/card:text-blue-600">
                  {module.title}
                </h3>
                <span className="flex-shrink-0 inline-flex items-center rounded-full bg-white px-2 py-1 text-[10px] font-bold text-slate-500 ring-1 ring-inset ring-slate-200 group-hover/card:bg-slate-50">
                  {module.records.length}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-500">
                {module.description}
              </p>
              <div className="mt-5 flex items-center text-xs font-semibold text-blue-600 opacity-0 transition-opacity group-hover/card:opacity-100">
                Open Module <ArrowRight className="ml-1 h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function groupTone(tone: string) {
  const tones: Record<string, any> = {
    blue: {
      borderBar: "bg-blue-500",
      iconWrapper: "bg-blue-50 ring-blue-100/50",
      iconColor: "text-blue-600",
      badge: "bg-blue-50 text-blue-700 ring-blue-200",
    },
    emerald: {
      borderBar: "bg-emerald-500",
      iconWrapper: "bg-emerald-50 ring-emerald-100/50",
      iconColor: "text-emerald-600",
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    },
    violet: {
      borderBar: "bg-violet-500",
      iconWrapper: "bg-violet-50 ring-violet-100/50",
      iconColor: "text-violet-600",
      badge: "bg-violet-50 text-violet-700 ring-violet-200",
    },
    sky: {
      borderBar: "bg-sky-500",
      iconWrapper: "bg-sky-50 ring-sky-100/50",
      iconColor: "text-sky-600",
      badge: "bg-sky-50 text-sky-700 ring-sky-200",
    },
    amber: {
      borderBar: "bg-amber-500",
      iconWrapper: "bg-amber-50 ring-amber-100/50",
      iconColor: "text-amber-600",
      badge: "bg-amber-50 text-amber-700 ring-amber-200",
    },
    rose: {
      borderBar: "bg-rose-500",
      iconWrapper: "bg-rose-50 ring-rose-100/50",
      iconColor: "text-rose-600",
      badge: "bg-rose-50 text-rose-700 ring-rose-200",
    },
    slate: {
      borderBar: "bg-slate-500",
      iconWrapper: "bg-slate-50 ring-slate-100/50",
      iconColor: "text-slate-600",
      badge: "bg-slate-100 text-slate-700 ring-slate-200",
    },
  };

  return tones[tone] ?? tones.blue;
}
