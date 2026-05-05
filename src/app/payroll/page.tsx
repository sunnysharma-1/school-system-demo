import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  BellRing,
  ClipboardCheck,
  FileText,
  Landmark,
  ReceiptText,
  Users,
  WalletCards,
} from "lucide-react";
import { payrollGroups, payrollModules } from "@/lib/payroll-data";

const stats = [
  ["Salary Run", "INR 18.6L", "92% prepared", WalletCards, "bg-slate-950 text-white"],
  ["Fee Collection", "INR 42.4L", "78% collected", ReceiptText, "bg-teal-100 text-teal-800"],
  ["Pending Dues", "INR 8.9L", "64 follow-ups", BellRing, "bg-amber-100 text-amber-800"],
  ["Approvals", "19", "Need review", ClipboardCheck, "bg-indigo-100 text-indigo-800"],
];

const groupDetails: Record<string, { description: string; icon: typeof Banknote; tone: string }> = {
  "Command Center": {
    description: "Live payroll and fee collection overview for management.",
    icon: Banknote,
    tone: "bg-slate-950 text-white",
  },
  "Teacher & Staff Payroll": {
    description: "Salary structures, attendance impact, processing, payslips, and bank payments.",
    icon: Users,
    tone: "bg-teal-100 text-teal-800",
  },
  "Student Fee Management": {
    description: "Fee structures, invoices, receipts, discounts, dues, and refunds.",
    icon: Landmark,
    tone: "bg-amber-100 text-amber-800",
  },
  "Reports & Audit": {
    description: "Finance reports, exports, tax summaries, and audit history.",
    icon: FileText,
    tone: "bg-indigo-100 text-indigo-800",
  },
};

export const metadata = {
  title: "Payroll Management | SchoolSphere Admin",
};

export default function PayrollPage() {
  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/" className="text-sm font-semibold text-teal-200 hover:text-white">
              Back to Dashboard
            </Link>
            <div className="mt-10 flex min-h-[230px] flex-col justify-end">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-teal-200">
                <Banknote size={24} />
              </span>
              <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl">
                Payroll Management
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                A practical finance workspace for teacher and staff salary plus student fees, receipts, dues, and reports.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/payroll/process-payroll" className="flex h-10 items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-teal-300">
                  <WalletCards size={16} />
                  Process Payroll
                </Link>
                <Link href="/payroll/payments-receipts" className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100">
                  <ReceiptText size={16} />
                  Collect Fee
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
            {payrollGroups.map((group) => {
              const modules = payrollModules.filter((module) => module.group === group);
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
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">
                      {modules.length} modules
                    </span>
                  </div>

                  <div className="mt-5 grid auto-rows-[minmax(150px,auto)] gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {modules.map((module, index) => (
                      <Link
                        key={module.slug}
                        href={`/payroll/${module.slug}`}
                        className={`group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white hover:shadow-md ${
                          index === 0 ? "md:col-span-2 xl:col-span-1" : ""
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700">
                              {module.records.length} rows
                            </span>
                            <ArrowUpRight size={16} className="text-slate-400 transition group-hover:text-slate-950" />
                          </div>
                          <h3 className="mt-4 text-sm font-bold text-slate-950 group-hover:text-teal-800">{module.title}</h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{module.description}</p>
                        </div>
                        <span className="mt-4 text-xs font-bold uppercase text-teal-700">{module.actionLabel}</span>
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
                  ["Run monthly salary", "/payroll/process-payroll"],
                  ["Generate payslips", "/payroll/payslips"],
                  ["Collect student fee", "/payroll/payments-receipts"],
                  ["View defaulters", "/payroll/dues-defaulters"],
                  ["Export reports", "/payroll/reports"],
                ].map(([label, href]) => (
                  <Link key={label} href={href} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800">
                    {label}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-white/80 bg-slate-950 p-5 text-white shadow-sm">
              <h2 className="text-lg font-bold">Recommended Flow</h2>
              <ol className="mt-4 space-y-3">
                {["Set salary and fee structures.", "Run salary or generate invoices.", "Review dues, exceptions, and approvals.", "Print receipts, payslips, and reports."].map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-300 text-xs font-bold text-slate-950">
                      {index + 1}
                    </span>
                    <span className="text-slate-300">{item}</span>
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
