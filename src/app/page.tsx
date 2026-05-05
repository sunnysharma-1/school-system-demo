import Link from "next/link";

const modules = [
  {
    name: "Teacher Management",
    href: "/teachers",
    metric: "84",
    label: "active teachers",
    accent: "bg-blue-500",
    text: "text-blue-700",
    tint: "bg-blue-50 border-blue-100",
    details: ["Profiles", "Payroll", "Performance"],
  },
  {
    name: "Student Management",
    href: "/students",
    metric: "1,248",
    label: "enrolled students",
    accent: "bg-emerald-500",
    text: "text-emerald-700",
    tint: "bg-emerald-50 border-emerald-100",
    details: ["Admissions", "Profiles", "Sections"],
  },
  {
    name: "Staff Management",
    href: "/staff",
    metric: "39",
    label: "non-teaching staff",
    accent: "bg-indigo-500",
    text: "text-indigo-700",
    tint: "bg-indigo-50 border-indigo-100",
    details: ["Roles", "Shifts", "Records"],
  },
  {
    name: "Teacher & Staff Payroll",
    href: "#",
    metric: "92%",
    label: "payroll prepared",
    accent: "bg-violet-500",
    text: "text-violet-700",
    tint: "bg-violet-50 border-violet-100",
    details: ["Salary", "Deductions", "Payslips"],
  },
  {
    name: "Student Payroll",
    href: "#",
    metric: "78%",
    label: "fees collected",
    accent: "bg-amber-500",
    text: "text-amber-700",
    tint: "bg-amber-50 border-amber-100",
    details: ["Invoices", "Payments", "Dues"],
  },
  {
    name: "Student Performance",
    href: "#",
    metric: "86.4",
    label: "average score",
    accent: "bg-sky-500",
    text: "text-sky-700",
    tint: "bg-sky-50 border-sky-100",
    details: ["Marks", "Reports", "Progress"],
  },
  {
    name: "Staff & Teacher Performance",
    href: "#",
    metric: "4.6",
    label: "review rating",
    accent: "bg-rose-500",
    text: "text-rose-700",
    tint: "bg-rose-50 border-rose-100",
    details: ["Reviews", "Goals", "Feedback"],
  },
];

const activities = [
  ["09:00", "Teacher attendance review", "12 pending approvals"],
  ["11:30", "Student fee follow-up", "36 invoices due this week"],
  ["14:00", "Performance report cycle", "Class 9 and 10 reports ready"],
];

const topStats = [
  ["Total People", "1,371", "Teachers, students, and staff", "text-blue-700", "bg-blue-50"],
  ["Monthly Payroll", "INR 18.6L", "Salaries and fee collection", "text-amber-700", "bg-amber-50"],
  ["Performance Index", "91%", "Academic and workforce tracking", "text-emerald-700", "bg-emerald-50"],
];

const quickActions = [
  ["New Admission", "/students/admission-registration/manage"],
  ["Mark Attendance", "/teachers/core/attendance/mark"],
  ["Payroll Review", "#"],
  ["Generate Report", "#"],
];

export default function Home() {
  return (
    <main className="min-h-screen pb-16 text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-sky-200 bg-sky-50/75 p-6 shadow-sm backdrop-blur lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-blue-700">Live School ERP Overview</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                School Management Dashboard
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                A bright top-navigation dashboard for teacher, student, staff,
                payroll, performance, reports, and administration workflows.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50">
                Export Report
              </button>
              <button className="h-11 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">
                Add Record
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {topStats.map(([label, value, note, text, bg]) => (
            <article key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`mb-4 h-10 w-10 rounded-lg ${bg}`} />
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
              <p className={`mt-1 text-sm font-semibold ${text}`}>{note}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Modules</h2>
                <p className="mt-1 text-sm text-slate-500">Choose the area you want to manage</p>
              </div>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600">
                {modules.length} active modules
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {modules.map((module) => (
                <Link
                  key={module.name}
                  href={module.href}
                  className={`group rounded-lg border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg ${module.tint}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className={`mb-4 h-2 w-14 rounded-full ${module.accent}`} />
                      <h3 className="text-base font-bold text-slate-900">{module.name}</h3>
                      <p className="mt-2 text-sm text-slate-500">{module.label}</p>
                    </div>
                    <div className={`text-3xl font-bold ${module.text}`}>{module.metric}</div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {module.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-600"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
              <div className="mt-4 grid gap-2">
                {quickActions.map(([label, href]) => (
                  <Link
                    key={label}
                    href={href}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <span>{label}</span>
                    <span>Open</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Today</h2>
              <div className="mt-4 space-y-4">
                {activities.map(([time, title, note]) => (
                  <div key={title} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                    <div className="text-xs font-bold uppercase text-blue-700">{time}</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{title}</div>
                    <div className="mt-1 text-sm text-slate-500">{note}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-blue-200 bg-blue-600 p-5 text-white shadow-sm">
              <h2 className="text-lg font-bold">Next Build</h2>
              <p className="mt-3 text-sm leading-6 text-blue-50">
                The dashboard now follows the ERP Manager direction with a top
                nav, sky background, white panels, and blue/indigo accents.
              </p>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
