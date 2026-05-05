"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  Filter,
  Mail,
  Printer,
  ReceiptText,
  Search,
  Send,
} from "lucide-react";
import type { PayrollModule, PayrollRecord } from "@/lib/payroll-data";
import { payrollModules } from "@/lib/payroll-data";
import {
  employeePayrollSources,
  formatINR,
  getAuditEvents,
  getFeeSummary,
  getPayrollRunSummary,
  getStudentLedgers,
} from "@/lib/erp-store";

export function PayrollModulePage({ module }: { module: PayrollModule }) {
  const storageKey = `schoolsphere-payroll-${module.slug}`;
  const [localRecords, setLocalRecords] = useState<PayrollRecord[]>(module.records);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    category: "Teacher",
    department: "",
    status: "Draft",
    primary: "",
    secondary: "",
    amount: "",
    owner: "Accounts",
    date: "05 May 2026",
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(storageKey);
      setLocalRecords(saved ? JSON.parse(saved) as PayrollRecord[] : module.records);
      setStorageLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [module.records, storageKey]);

  useEffect(() => {
    if (storageLoaded) {
      window.localStorage.setItem(storageKey, JSON.stringify(localRecords));
    }
  }, [localRecords, storageKey, storageLoaded]);

  const categories = ["All", ...Array.from(new Set(localRecords.map((record) => record.category)))];
  const statuses = ["All", ...Array.from(new Set(localRecords.map((record) => record.status)))];

  const records = useMemo(() => {
    const search = query.toLowerCase().trim();
    return localRecords.filter((record) => {
      const matchesSearch = !search || Object.values(record).some((value) => value.toLowerCase().includes(search));
      const matchesCategory = category === "All" || record.category === category;
      const matchesStatus = status === "All" || record.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [category, localRecords, query, status]);

  function resetForm() {
    setForm({
      name: "",
      category: "Teacher",
      department: "",
      status: "Draft",
      primary: "",
      secondary: "",
      amount: "",
      owner: "Accounts",
      date: "05 May 2026",
    });
    setEditingId(null);
  }

  function openAddForm() {
    resetForm();
    setShowAddForm(true);
  }

  function editRecord(record: PayrollRecord) {
    setForm({
      name: record.name,
      category: record.category,
      department: record.department,
      status: record.status,
      primary: record.primary,
      secondary: record.secondary,
      amount: record.amount,
      owner: record.owner,
      date: record.date,
    });
    setEditingId(record.id);
    setShowAddForm(true);
  }

  function saveRecord() {
    const nextIndex = localRecords.length + 1;
    const nextRecord: PayrollRecord = {
      id: editingId ?? `${module.slug.slice(0, 3).toUpperCase()}-${String(nextIndex).padStart(3, "0")}`,
      name: form.name.trim() || "New Payroll Entry",
      category: form.category,
      department: form.department.trim() || "General",
      status: form.status,
      primary: form.primary.trim() || module.primaryLabel,
      secondary: form.secondary.trim() || module.secondaryLabel,
      amount: form.amount.trim() || "INR 0",
      owner: form.owner.trim() || "Accounts",
      date: form.date.trim() || "05 May 2026",
    };

    setLocalRecords((current) => editingId
      ? current.map((record) => record.id === editingId ? nextRecord : record)
      : [nextRecord, ...current]);
    setShowAddForm(false);
    resetForm();
  }

  function deleteRecord(recordId: string) {
    setLocalRecords((current) => current.filter((record) => record.id !== recordId));
    if (editingId === recordId) {
      setShowAddForm(false);
      resetForm();
    }
  }

  function resetModuleData() {
    setLocalRecords(module.records);
    window.localStorage.removeItem(storageKey);
    setShowAddForm(false);
    resetForm();
  }

  function exportRows() {
    const headers = [
      "ID",
      "Name",
      "Type",
      "Department/Class",
      "Status",
      module.primaryLabel,
      module.secondaryLabel,
      module.amountLabel,
      "Owner",
      "Date",
    ];
    const rows = records.map((record) => [
      record.id,
      record.name,
      record.category,
      record.department,
      record.status,
      record.primary,
      record.secondary,
      record.amount,
      record.owner,
      record.date,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${module.slug}-payroll-export.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/payroll" className="text-sm font-semibold text-teal-200 hover:text-white">
              Payroll Management
            </Link>
            <div className="mt-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-teal-200">
                <Banknote size={24} />
              </span>
              <h1 className="mt-5 text-4xl font-bold sm:text-5xl">{module.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">{module.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={openAddForm}
                  className="flex h-10 items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-teal-300"
                >
                  <CheckCircle2 size={16} />
                  Add Record
                </button>
                <button
                  onClick={exportRows}
                  className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100"
                >
                  <FileText size={16} />
                  Export
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Metric label="Records" value={String(localRecords.length)} note="module rows" tone="bg-slate-950 text-white" />
            <Metric label="Visible" value={String(records.length)} note="after filters" tone="bg-teal-100 text-teal-800" />
            <Metric label="Categories" value={String(categories.length - 1)} note="teacher, staff, student" tone="bg-amber-100 text-amber-800" />
            <Metric label="Status Types" value={String(statuses.length - 1)} note="workflow states" tone="bg-indigo-100 text-indigo-800" />
          </div>
        </section>

        <section className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Workspace</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Practical controls and preview for {module.title.toLowerCase()}.
                </p>
              </div>
              <StatusPill status={module.group} />
            </div>
            <PayrollSpecialView module={module} />
          </div>

          <aside className="space-y-4">
            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">Useful Features</h2>
              <div className="mt-4 grid gap-2">
                {module.features.map((feature) => (
                  <div key={feature} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">
                    <span className="text-sm font-bold text-slate-700">{feature}</span>
                    <ArrowUpRight size={15} className="text-slate-400" />
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-950">All Modules</h2>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {payrollModules.length}
                </span>
              </div>
              <div className="mt-4 grid max-h-96 gap-2 overflow-y-auto pr-1">
                {payrollModules.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/payroll/${item.slug}`}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm font-bold transition ${
                      item.slug === module.slug
                        ? "border-teal-200 bg-teal-50 text-teal-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-200 hover:bg-white"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
              </div>
            </section>
            <section className="rounded-lg border border-white/80 bg-slate-950 p-5 text-white shadow-sm">
              <h2 className="text-lg font-bold">Workflow</h2>
              <ol className="mt-4 space-y-3">
                {["Prepare entries", "Review exceptions", "Approve or collect", "Print, export, and audit"].map((item, index) => (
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

        <section className="mt-4 rounded-lg border border-white/80 bg-white p-5 shadow-sm">
          {showAddForm ? (
            <div className="mb-5 rounded-lg border border-teal-200 bg-teal-50 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{editingId ? "Edit Payroll Record" : "Add Payroll Record"}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {editingId ? "Update this row and the table will refresh immediately." : "This adds a new row to the current payroll module table."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={resetModuleData} className="h-9 rounded-lg border border-amber-200 bg-amber-50 px-3 text-sm font-bold text-amber-800">
                    Reset Module
                  </button>
                  <button onClick={() => { setShowAddForm(false); resetForm(); }} className="h-9 rounded-lg border border-teal-200 bg-white px-3 text-sm font-bold text-slate-700">
                    Close
                  </button>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="h-11 rounded-lg border border-teal-200 px-3 text-sm">
                  {["Teacher", "Staff", "Student"].map((item) => <option key={item}>{item}</option>)}
                </select>
                <input value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })} placeholder="Department / Class" className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="h-11 rounded-lg border border-teal-200 px-3 text-sm">
                  {["Draft", "Review", "Approved", "Paid", "Partial", "Overdue", "Ready"].map((item) => <option key={item}>{item}</option>)}
                </select>
                <input value={form.primary} onChange={(event) => setForm({ ...form, primary: event.target.value })} placeholder={module.primaryLabel} className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <input value={form.secondary} onChange={(event) => setForm({ ...form, secondary: event.target.value })} placeholder={module.secondaryLabel} className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <input value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} placeholder="INR 0" className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <input value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} placeholder="Owner" className="h-11 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <input value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} placeholder="Date" className="h-10 rounded-lg border border-teal-200 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-100" />
                <button onClick={saveRecord} className="h-10 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white">
                  {editingId ? "Update Record" : "Save Record"}
                </button>
                <button onClick={exportRows} className="h-10 rounded-lg border border-teal-200 bg-white px-4 text-sm font-bold text-teal-800">
                  Export Current Rows
                </button>
              </div>
            </div>
          ) : null}

          <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px]">
            <label className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, department, owner, status, amount"
                className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-100"
              />
            </label>
            <label className="relative">
              <Filter className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm">
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[1080px] border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  {["ID", "Name", "Type", "Department/Class", "Status", module.primaryLabel, module.secondaryLabel, module.amountLabel, "Owner", "Date", "Actions"].map((head) => (
                    <th key={head} className="px-4 py-3 font-bold">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="px-4 py-4 font-bold text-slate-500">{record.id}</td>
                    <td className="px-4 py-4 font-bold text-slate-950">{record.name}</td>
                    <td className="px-4 py-4 text-slate-600">{record.category}</td>
                    <td className="px-4 py-4 text-slate-600">{record.department}</td>
                    <td className="px-4 py-4"><StatusPill status={record.status} /></td>
                    <td className="px-4 py-4 text-slate-600">{record.primary}</td>
                    <td className="px-4 py-4 text-slate-600">{record.secondary}</td>
                    <td className="px-4 py-4 font-bold text-slate-950">{record.amount}</td>
                    <td className="px-4 py-4 text-slate-600">{record.owner}</td>
                    <td className="px-4 py-4 text-slate-600">{record.date}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => editRecord(record)} className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700">View/Edit</button>
                        <button onClick={() => deleteRecord(record.id)} className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">Delete</button>
                        <button className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">Print</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

function PayrollSpecialView({ module }: { module: PayrollModule }) {
  if (module.slug === "overview") return <OverviewPreview />;
  if (module.slug === "process-payroll") return <PayrollRunPreview />;
  if (module.slug === "payslips") return <PayslipPreview />;
  if (module.slug === "bank-payments") return <BankFilePreview />;
  if (module.slug === "invoices" || module.slug === "payments-receipts") return <InvoiceReceiptPreview />;
  if (module.slug === "dues-defaulters") return <DuesPreview />;
  if (module.slug === "reports") return <ReportsPreview />;
  if (module.group === "Student Fee Management") return <StudentFeePreview module={module} />;
  return <EmployeePayrollPreview module={module} />;
}

function OverviewPreview() {
  const payroll = getPayrollRunSummary();
  const fees = getFeeSummary();

  return (
    <div className="mt-5 space-y-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Net Salary", formatINR(payroll.net), `${payroll.employees} employees`],
          ["Fees Collected", formatINR(fees.collected), `${Math.round(fees.collected / fees.expected * 100)}% collected`],
          ["Pending Dues", formatINR(fees.due), `${fees.overdueCount} overdue ledgers`],
          ["Exceptions", String(payroll.exceptions), "bank/attendance review"],
        ].map(([label, value, note]) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{note}</p>
          </div>
        ))}
      </div>
      <AuditTrail />
    </div>
  );
}

function EmployeePayrollPreview({ module }: { module: PayrollModule }) {
  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="grid gap-3 md:grid-cols-2">
        {module.features.map((feature, index) => (
          <div key={feature} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase text-slate-500">Control {index + 1}</p>
            <p className="mt-2 text-sm font-bold text-slate-950">{feature}</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Editable setup, approval notes, history, and export hooks.</p>
          </div>
        ))}
      </div>
      <CalculationCard title="Salary Calculation" rows={[["Basic", "INR 38,000"], ["Allowances", "INR 9,500"], ["Deductions", "INR 3,200"], ["Net Pay", "INR 44,300"]]} />
    </div>
  );
}

function StudentFeePreview({ module }: { module: PayrollModule }) {
  const firstLedger = getStudentLedgers()[0];

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[300px_1fr]">
      <CalculationCard title="Student Ledger" rows={[["Student", firstLedger.name], ["Plan", firstLedger.feePlan], ["Discount", formatINR(firstLedger.discount)], ["Balance", formatINR(firstLedger.balance)]]} />
      <div className="grid gap-3 md:grid-cols-2">
        {module.features.map((feature) => (
          <div key={feature} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-bold text-slate-950">{feature}</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Parent follow-up, receipt trail, approval, and audit detail included.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PayrollRunPreview() {
  const summary = getPayrollRunSummary();
  const [month, setMonth] = useState("May 2026");
  const [step, setStep] = useState(1);
  const [includeOvertime, setIncludeOvertime] = useState(true);
  const [includeLoans, setIncludeLoans] = useState(true);
  const [locked, setLocked] = useState(false);

  const totalOvertime = employeePayrollSources.reduce((sum, item) => sum + item.overtime, 0);
  const totalLoans = employeePayrollSources.reduce((sum, item) => sum + item.loanDeduction, 0);
  const gross = includeOvertime ? summary.gross : summary.gross - totalOvertime;
  const overtime = includeOvertime ? totalOvertime : 0;
  const deductions = includeLoans ? summary.deductions : summary.deductions - totalLoans;
  const net = gross - deductions;
  const exceptions = includeOvertime ? summary.exceptions : summary.exceptions + 2;
  const steps = ["Load Employees", "Fetch Attendance", "Review Exceptions", "Approve & Lock"];

  return (
    <div className="mt-5 space-y-4">
      <div className="grid gap-3 lg:grid-cols-[220px_1fr]">
        <select value={month} onChange={(event) => setMonth(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
          {["May 2026", "June 2026", "July 2026"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={includeOvertime} onChange={(event) => setIncludeOvertime(event.target.checked)} />
            Include overtime
          </label>
          <label className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={includeLoans} onChange={(event) => setIncludeLoans(event.target.checked)} />
            Apply loan deductions
          </label>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((item, index) => {
          const current = index + 1;
          const status = locked && current === 4 ? "Locked" : current < step ? "Ready" : current === step ? "Active" : "Pending";
          return (
            <button
              key={item}
              onClick={() => setStep(current)}
              className={`rounded-lg border p-4 text-left transition ${
                current === step ? "border-teal-300 bg-teal-50" : "border-slate-200 bg-slate-50 hover:bg-white"
              }`}
            >
              <p className="text-xs font-bold uppercase text-slate-500">Step {current}</p>
              <p className="mt-2 text-sm font-bold text-slate-950">{item}</p>
              <div className="mt-3"><StatusPill status={status} /></div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-sm font-bold text-slate-950">{month} Payroll Run</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <CalcTile label="Employees loaded" value={String(summary.employees)} />
            <CalcTile label="Attendance exceptions" value={String(exceptions)} />
            <CalcTile label="Approval status" value={locked ? "Locked" : step >= 4 ? "Ready to lock" : "In review"} />
            <CalcTile label="Payment batch" value={locked ? "Created" : "Draft"} />
          </div>
        </div>
        <CalculationCard title="Run Summary" rows={[["Gross salary", formatINR(gross)], ["Overtime", formatINR(overtime)], ["Deductions", formatINR(deductions)], ["Net payable", formatINR(net)]]} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setStep(Math.min(step + 1, 4))} className="flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white">
          <CheckCircle2 size={16} />
          Next Step
        </button>
        <button onClick={() => { setStep(4); setLocked(true); }} className="flex h-10 items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950">
          <ClipboardList size={16} />
          Approve & Lock
        </button>
      </div>
    </div>
  );
}

function PayslipPreview() {
  const employees = [
    { name: "Anita Sharma", role: "Mathematics", gross: 56500, deduction: 5800, ref: "UTR-90218" },
    { name: "Rahul Mehta", role: "Science", gross: 52200, deduction: 5100, ref: "UTR-90219" },
    { name: "Ramesh Kumar", role: "Administration", gross: 38600, deduction: 3400, ref: "UTR-90220" },
  ];
  const [selected, setSelected] = useState(employees[0].name);
  const [month, setMonth] = useState("May 2026");
  const [generated, setGenerated] = useState(false);
  const [sent, setSent] = useState(false);
  const employee = employees.find((item) => item.name === selected) ?? employees[0];
  const net = employee.gross - employee.deduction;

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <select value={selected} onChange={(event) => { setSelected(event.target.value); setGenerated(false); setSent(false); }} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
            {employees.map((item) => <option key={item.name}>{item.name}</option>)}
          </select>
          <select value={month} onChange={(event) => { setMonth(event.target.value); setGenerated(false); setSent(false); }} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
            {["May 2026", "June 2026", "July 2026"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="mt-5 rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase text-slate-500">Payslip Preview</p>
              <p className="mt-2 text-xl font-bold text-slate-950">{employee.name}</p>
              <p className="text-sm text-slate-500">{month} / {employee.role}</p>
            </div>
            <ReceiptText size={34} className="text-teal-700" />
          </div>
          <CalculationRows rows={[["Gross earnings", formatINR(employee.gross)], ["Total deductions", formatINR(employee.deduction)], ["Net salary", formatINR(net)], ["Payment ref", employee.ref]]} />
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-bold text-slate-950">Payslip Actions</h3>
        <div className="mt-4 grid gap-2">
          <button onClick={() => setGenerated(true)} className="flex h-10 items-center justify-between rounded-lg bg-slate-950 px-3 text-sm font-bold text-white">
            Generate PDF <Download size={16} />
          </button>
          <button onClick={() => setGenerated(true)} className="flex h-10 items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-700">
            Print payslip <Printer size={16} />
          </button>
          <button onClick={() => { setGenerated(true); setSent(true); }} className="flex h-10 items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-3 text-sm font-bold text-teal-800">
            Email payslip <Mail size={16} />
          </button>
        </div>
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase text-slate-500">Status</p>
          <p className="mt-2 text-sm font-bold text-slate-950">{sent ? "Generated and emailed" : generated ? "Generated, ready to share" : "Draft preview"}</p>
        </div>
      </div>
    </div>
  );
}

function BankFilePreview() {
  return <StageBoard items={["Validate Accounts", "Prepare Bank File", "Upload to Bank", "Mark Paid"]} />;
}

function InvoiceReceiptPreview() {
  const students = getStudentLedgers();
  const [studentName, setStudentName] = useState(students[0].name);
  const [amount, setAmount] = useState("12000");
  const [mode, setMode] = useState("UPI");
  const [receipt, setReceipt] = useState("Draft");
  const student = students.find((item) => item.name === studentName) ?? students[0];
  const paidNow = Number.parseInt(amount, 10) || 0;
  const balance = Math.max(student.balance - paidNow, 0);

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h3 className="text-sm font-bold text-slate-950">Payment Collection</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="grid gap-1 text-xs font-bold uppercase text-slate-500">
            Student
            <select value={studentName} onChange={(event) => { setStudentName(event.target.value); setReceipt("Draft"); }} className="h-11 rounded-lg border border-slate-200 px-3 text-sm font-medium normal-case text-slate-700">
              {students.map((item) => <option key={item.name}>{item.name}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-bold uppercase text-slate-500">
            Payment Mode
            <select value={mode} onChange={(event) => setMode(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm font-medium normal-case text-slate-700">
              {["UPI", "Cash", "Card", "Bank Transfer", "Cheque"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-bold uppercase text-slate-500">
            Amount
            <input value={amount} onChange={(event) => { setAmount(event.target.value); setReceipt("Draft"); }} className="h-11 rounded-lg border border-slate-200 px-3 text-sm font-medium normal-case text-slate-700" />
          </label>
          <label className="grid gap-1 text-xs font-bold uppercase text-slate-500">
            Transaction ID
            <input defaultValue="TXN-1024" className="h-11 rounded-lg border border-slate-200 px-3 text-sm font-medium normal-case text-slate-700" />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => setReceipt(`RCPT-${1024 + paidNow % 90}`)} className="flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white">
            <ReceiptText size={16} />
            Generate Receipt
          </button>
          <button onClick={() => setReceipt(`SENT-${1024 + paidNow % 90}`)} className="flex h-10 items-center gap-2 rounded-lg bg-teal-400 px-4 text-sm font-bold text-slate-950">
            <Send size={16} />
            Send to Parent
          </button>
        </div>
      </div>
      <CalculationCard title="Receipt Preview" rows={[["Student", student.name], ["Plan", student.feePlan], ["Paid now", formatINR(paidNow)], ["Mode", mode], ["Receipt", receipt], ["Balance", formatINR(balance)]]} />
    </div>
  );
}

function DuesPreview() {
  const dues = getStudentLedgers();
  const [bucket, setBucket] = useState("All");
  const [promiseDate, setPromiseDate] = useState("10 May 2026");
  const [reminded, setReminded] = useState<string[]>([]);
  const visible = bucket === "All" ? dues : dues.filter((item) => item.bucket === bucket);

  return (
    <div className="mt-5 space-y-4">
      <div className="grid gap-3 md:grid-cols-4">
        {["0-30 days", "31-60 days", "61-90 days", "90+ days"].map((item, index) => (
          <button key={item} onClick={() => setBucket(item)} className={`rounded-lg border p-4 text-left ${bucket === item ? "border-teal-300 bg-teal-50" : "border-slate-200 bg-slate-50"}`}>
            <p className="text-xs font-bold uppercase text-slate-500">{item}</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">INR {2 + index * 3}.4L</p>
            <p className="mt-1 text-xs text-slate-500">{12 + index * 8} students</p>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setBucket("All")} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700">Show All</button>
        <input value={promiseDate} onChange={(event) => setPromiseDate(event.target.value)} className="h-10 rounded-lg border border-slate-200 px-3 text-sm" />
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-200">
        {visible.map((item) => {
          const isReminded = reminded.includes(item.name);
          return (
            <div key={item.name} className="grid gap-3 border-b border-slate-200 bg-white p-4 last:border-b-0 lg:grid-cols-[1fr_150px_170px_180px] lg:items-center">
              <div>
                <p className="font-bold text-slate-950">{item.name}</p>
                <p className="text-sm text-slate-500">{item.classSection} / Parent: {item.parent}</p>
              </div>
              <StatusPill status={item.bucket} />
              <p className="font-bold text-slate-950">{formatINR(item.balance)}</p>
              <button
                onClick={() => setReminded((current) => current.includes(item.name) ? current : [...current, item.name])}
                className="h-10 rounded-lg bg-amber-50 px-3 text-sm font-bold text-amber-800"
              >
                {isReminded ? `Promise: ${promiseDate}` : "Send Reminder"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReportsPreview() {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {["Salary Summary", "Daily Collection", "Due Report", "Tax Export"].map((item) => (
        <button key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-left">
          <ClipboardList size={18} className="text-teal-700" />
          <p className="mt-3 text-sm font-bold text-slate-950">{item}</p>
          <p className="mt-1 text-xs text-slate-500">PDF, Excel, print, and audit-ready.</p>
        </button>
      ))}
    </div>
  );
}

function AuditTrail() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-bold text-slate-950">Audit Trail</p>
      <div className="mt-3 grid gap-2 md:grid-cols-2">
        {getAuditEvents().map(([date, owner, action]) => (
          <div key={`${date}-${owner}-${action}`} className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs font-bold uppercase text-slate-500">{date} / {owner}</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">{action}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StageBoard({ items }: { items: string[] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase text-slate-500">Step {index + 1}</p>
          <p className="mt-2 text-sm font-bold text-slate-950">{item}</p>
          <div className="mt-3"><StatusPill status={index < 2 ? "Ready" : "Review"} /></div>
        </div>
      ))}
    </div>
  );
}

function CalculationCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-bold text-slate-950">{title}</p>
      <CalculationRows rows={rows} />
    </div>
  );
}

function CalculationRows({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-4 grid gap-2">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-3">
          <span className="text-sm text-slate-500">{label}</span>
          <span className="text-sm font-bold text-slate-950">{value}</span>
        </div>
      ))}
    </div>
  );
}

function CalcTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-bold text-slate-950">{value}</p>
    </div>
  );
}

function Metric({ label, value, note, tone }: { label: string; value: string; note: string; tone: string }) {
  return (
    <article className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
      <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-lg ${tone}`}>
        <Banknote size={18} />
      </div>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-semibold text-slate-600">{note}</p>
    </article>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone = ["Paid", "Approved", "Ready", "Locked", "Active"].includes(status)
    ? "border-emerald-100 bg-emerald-50 text-emerald-700"
    : ["Overdue", "Draft", "Review", "90+ days", "61-90 days"].includes(status)
      ? "border-amber-100 bg-amber-50 text-amber-700"
      : ["Partial", "0-30 days", "31-60 days"].includes(status)
        ? "border-sky-100 bg-sky-50 text-sky-700"
        : "border-slate-200 bg-slate-50 text-slate-600";

  return <span className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-bold ${tone}`}>{status}</span>;
}

function csvCell(value: string) {
  const escaped = value.replaceAll('"', '""');
  return `"${escaped}"`;
}
