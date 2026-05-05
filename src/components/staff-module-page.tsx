"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { StaffModule } from "@/lib/staff-data";

export function StaffModulePage({ module }: { module: StaffModule }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");

  const departments = ["All", ...Array.from(new Set(module.records.map((record) => record.department)))];
  const statuses = ["All", ...Array.from(new Set(module.records.map((record) => record.status)))];

  const records = useMemo(() => {
    const search = query.toLowerCase().trim();
    return module.records.filter((record) => {
      const matchesSearch = !search || Object.values(record).some((value) => value.toLowerCase().includes(search));
      const matchesDepartment = department === "All" || record.department === department;
      const matchesStatus = status === "All" || record.status === status;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [department, module.records, query, status]);

  return (
    <main className="min-h-screen text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/staff" className="text-sm font-semibold text-blue-700 hover:text-blue-800">Staff Management</Link>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{module.title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{module.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm hover:border-blue-200 hover:bg-blue-50">Export</button>
            <Link href={`/staff/${module.slug}/manage`} className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-blue-700">
              {module.actionLabel}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          <Metric label="Total Records" value={String(module.records.length)} />
          <Metric label="Visible" value={String(records.length)} />
          <Metric label="Departments" value={String(departments.length - 1)} />
          <Metric label="Demo Status" value="Ready" />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Module Workspace</h2>
            <p className="mt-1 text-sm text-slate-500">Presentation-ready staff workflow preview for {module.title.toLowerCase()}.</p>
            <StaffSpecialView module={module} />
            <ReportPreview visibleCount={records.length} />
          </div>

          <aside className="rounded-lg border border-blue-200 bg-blue-600 p-5 text-white shadow-sm">
            <h2 className="text-lg font-bold">Workflow Checks</h2>
            <ol className="mt-4 space-y-3">
              {["Verify staff identity and department.", "Complete module-specific information.", "Review status, owner, and approval.", "Prepare report or export for school office."].map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-6">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-blue-700">{index + 1}</span>
                  <span className="text-blue-50">{item}</span>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px]">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search staff, department, role, status, owner" className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100" />
            <select value={department} onChange={(event) => setDepartment(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
              {departments.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  {["ID", "Staff", "Department", "Role", "Status", module.primaryLabel, module.secondaryLabel, "Owner", "Date", module.scoreLabel, "Actions"].map((head) => (
                    <th key={head} className="px-4 py-3 font-bold">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="px-4 py-4 font-bold text-slate-500">{record.id}</td>
                    <td className="px-4 py-4 font-bold text-slate-900">{record.name}</td>
                    <td className="px-4 py-4 text-slate-600">{record.department}</td>
                    <td className="px-4 py-4 text-slate-600">{record.role}</td>
                    <td className="px-4 py-4"><StatusPill status={record.status} /></td>
                    <td className="px-4 py-4 text-slate-600">{record.primary}</td>
                    <td className="px-4 py-4 text-slate-600">{record.secondary}</td>
                    <td className="px-4 py-4 text-slate-600">{record.owner}</td>
                    <td className="px-4 py-4 text-slate-600">{record.date}</td>
                    <td className="px-4 py-4 font-bold text-blue-700">{record.score}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <Link href={`/staff/${module.slug}/records/${record.id}`} className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">View</Link>
                        <Link href={`/staff/${module.slug}/manage`} className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">Edit</Link>
                        <button className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">Print</button>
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

function StaffSpecialView({ module }: { module: StaffModule }) {
  if (module.group === "Core Staff Management") return <CoreStaffView module={module} />;
  if (module.group === "Attendance & Leave") return <AttendanceView module={module} />;
  if (module.group === "HR & Payroll") return <PayrollView module={module} />;
  if (module.group === "Operations") return <OperationsView module={module} />;
  if (module.group === "Performance") return <PerformanceView module={module} />;
  return <AdminView module={module} />;
}

function CoreStaffView({ module }: { module: StaffModule }) {
  if (module.slug === "staff-id-card") {
    return <IdCardPreview />;
  }
  if (module.slug === "staff-documents" || module.slug === "emergency-health") {
    return <Checklist title={module.slug === "emergency-health" ? "Health & Emergency File" : "Document Vault"} items={["ID proof", "Address proof", "Police verification", "Emergency contact"]} />;
  }
  return <BoardView items={["Profile", "Department", "Role", "Verification"]} />;
}

function AttendanceView({ module }: { module: StaffModule }) {
  if (module.slug.includes("attendance") || module.slug.includes("biometric")) return <MiniCalendar />;
  if (module.slug.includes("shift")) return <RosterGrid />;
  return <BoardView items={["Requested", "Supervisor", "HR", "Approved"]} />;
}

function PayrollView({ module }: { module: StaffModule }) {
  if (module.slug.includes("payroll") || module.slug.includes("salary") || module.slug.includes("payslip") || module.slug.includes("settlement")) {
    return (
      <ScoreCard title={module.slug.includes("settlement") ? "Final Settlement Preview" : "Payroll Calculation"} rows={[["Gross salary", "INR 42,000"], ["Overtime", "INR 3,400"], ["Deductions", "INR 2,100"], ["Net payable", "INR 43,300"]]} />
    );
  }
  return <BoardView items={["Contract", "Review", "Approval", "Letter"]} />;
}

function OperationsView({ module }: { module: StaffModule }) {
  if (module.slug.includes("asset") || module.slug.includes("uniform") || module.slug.includes("tools")) {
    return <Checklist title="Asset Issue Register" items={["Uniform set", "Tool kit", "Gate keys", "Return condition"]} />;
  }
  if (module.slug.includes("workload")) {
    return <ProgressList items={["Administration", "Transport", "Maintenance", "Library"]} />;
  }
  return <KanbanView columns={["New", "Assigned", "In Progress", "Closed"]} cards={["Fan repair", "Bus route update", "Library support", "Office filing"]} />;
}

function PerformanceView({ module }: { module: StaffModule }) {
  if (module.slug.includes("award")) {
    return (
      <div className="mt-5 rounded-lg border-2 border-amber-300 bg-amber-50 p-5 text-center">
        <p className="text-xs font-bold uppercase text-amber-700">Certificate Preview</p>
        <p className="mt-3 text-xl font-bold text-slate-900">Service Excellence Award</p>
        <p className="mt-2 text-sm text-slate-600">Recognition, approval, print, and archive controls.</p>
      </div>
    );
  }
  return <ProgressList items={["Punctuality", "Task quality", "Supervisor review", "Improvement plan"]} />;
}

function AdminView({ module }: { module: StaffModule }) {
  if (module.slug.includes("reports") || module.slug.includes("audit")) {
    return <BoardView items={["Directory Report", "Attendance Report", "Payroll Report", "Audit Export"]} />;
  }
  if (module.slug.includes("helpdesk")) {
    return <KanbanView columns={["Open", "Assigned", "Waiting", "Resolved"]} cards={["Login issue", "Salary query", "Uniform request", "Leave concern"]} />;
  }
  return <BoardView items={["Access", "Scope", "Approval", "Audit"]} />;
}

function ReportPreview({ visibleCount }: { visibleCount: number }) {
  return (
    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Report Preview</h3>
          <p className="mt-1 text-xs text-slate-500">{visibleCount} filtered staff rows ready for PDF, Excel, print, and audit export.</p>
        </div>
        <StatusPill status="Ready" />
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {["PDF export", "Excel export", "Audit trail"].map((item) => (
          <button key={item} className="rounded-lg border border-slate-200 bg-white p-3 text-left text-xs font-bold text-slate-700">{item}</button>
        ))}
      </div>
    </div>
  );
}

function BoardView({ items }: { items: string[] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase text-slate-500">Stage {index + 1}</p>
          <p className="mt-2 text-sm font-bold text-slate-900">{item}</p>
          <div className="mt-3"><StatusPill status={index < 2 ? "Active" : "Pending"} /></div>
        </div>
      ))}
    </div>
  );
}

function MiniCalendar() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
      {Array.from({ length: 14 }, (_, index) => (
        <div key={index} className="min-h-24 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-lg font-bold text-slate-900">{index + 1}</p>
          <p className="mt-2 text-xs text-slate-500">{index % 6 === 0 ? "Late" : index % 5 === 0 ? "Leave" : "Present"}</p>
        </div>
      ))}
    </div>
  );
}

function RosterGrid() {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-4">
      {["Morning", "Afternoon", "Evening", "Backup"].map((shift) => (
        <div key={shift} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-bold text-slate-900">{shift}</p>
          <p className="mt-1 text-xs text-slate-500">Duty station, backup, and coverage status.</p>
        </div>
      ))}
    </div>
  );
}

function KanbanView({ columns, cards }: { columns: string[]; cards: string[] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {columns.map((column, index) => (
        <div key={column} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-bold uppercase text-slate-500">{column}</p>
          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-sm font-bold text-slate-900">{cards[index]}</p>
            <p className="mt-1 text-xs text-slate-500">Owner, due date, SLA, notes, and closure visible.</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((item, index) => (
          <div key={item} className="rounded-lg border border-dashed border-slate-300 bg-white p-4">
            <p className="text-sm font-bold text-slate-900">{item}</p>
            <p className="mt-1 text-xs text-slate-500">{index < 2 ? "Verified" : "Pending review"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function IdCardPreview() {
  return (
    <div className="mt-5 max-w-sm rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p className="text-xs font-bold uppercase text-slate-500">Staff ID Preview</p>
      <p className="mt-3 text-xl font-bold text-slate-900">Ramesh Kumar</p>
      <p className="mt-1 text-sm text-slate-600">Administration / Office Assistant</p>
      <div className="mt-5 grid h-20 place-items-center rounded-lg bg-white text-xs font-bold text-slate-500">QR / Barcode</div>
    </div>
  );
}

function ProgressList({ items }: { items: string[] }) {
  return (
    <div className="mt-5 space-y-3">
      {items.map((item, index) => (
        <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-slate-900">{item}</p>
            <span className="text-sm font-bold text-blue-700">{88 - index * 8}%</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-200">
            <div className="h-2 rounded-full bg-blue-600" style={{ width: `${88 - index * 8}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ScoreCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-bold text-slate-900">{title}</p>
      <div className="mt-4 grid gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <span className="text-sm text-slate-500">{label}</span>
            <span className="text-sm font-bold text-slate-900">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone = ["Active", "Completed", "Ready"].includes(status)
    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
    : status === "Review"
      ? "bg-amber-50 text-amber-700 border-amber-100"
      : "bg-slate-50 text-slate-600 border-slate-200";

  return <span className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-bold ${tone}`}>{status}</span>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
    </article>
  );
}
