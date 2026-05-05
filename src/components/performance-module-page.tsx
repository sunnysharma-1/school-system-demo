"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  FileText,
  Filter,
  Search,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import type { PerformanceModule, PerformanceRecord } from "@/lib/performance-data";
import { performanceModules } from "@/lib/performance-data";
import { getAuditEvents, getPerformanceScorecards, getRiskAlerts } from "@/lib/erp-store";

export function PerformanceModulePage({ module }: { module: PerformanceModule }) {
  const storageKey = `schoolsphere-performance-${module.slug}`;
  const [localRecords, setLocalRecords] = useState<PerformanceRecord[]>(module.records);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    role: "Student",
    group: "",
    status: "Review",
    primary: "",
    secondary: "",
    score: "80%",
    owner: "Class Teacher",
    date: "05 May 2026",
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(storageKey);
      setLocalRecords(saved ? JSON.parse(saved) as PerformanceRecord[] : module.records);
      setStorageLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [module.records, storageKey]);

  useEffect(() => {
    if (storageLoaded) {
      window.localStorage.setItem(storageKey, JSON.stringify(localRecords));
    }
  }, [localRecords, storageKey, storageLoaded]);

  const roles = ["All", ...Array.from(new Set(localRecords.map((record) => record.role)))];
  const statuses = ["All", ...Array.from(new Set(localRecords.map((record) => record.status)))];

  const records = useMemo(() => {
    const search = query.toLowerCase().trim();
    return localRecords.filter((record) => {
      const matchesSearch = !search || Object.values(record).some((value) => value.toLowerCase().includes(search));
      const matchesRole = role === "All" || record.role === role;
      const matchesStatus = status === "All" || record.status === status;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [localRecords, query, role, status]);

  function resetForm() {
    setForm({
      name: "",
      role: "Student",
      group: "",
      status: "Review",
      primary: "",
      secondary: "",
      score: "80%",
      owner: "Class Teacher",
      date: "05 May 2026",
    });
    setEditingId(null);
  }

  function openAddForm() {
    resetForm();
    setShowForm(true);
  }

  function editRecord(record: PerformanceRecord) {
    setForm({
      name: record.name,
      role: record.role,
      group: record.group,
      status: record.status,
      primary: record.primary,
      secondary: record.secondary,
      score: record.score,
      owner: record.owner,
      date: record.date,
    });
    setEditingId(record.id);
    setShowForm(true);
  }

  function saveRecord() {
    const nextIndex = localRecords.length + 1;
    const record: PerformanceRecord = {
      id: editingId ?? `${module.slug.slice(0, 3).toUpperCase()}-${String(nextIndex).padStart(3, "0")}`,
      name: form.name.trim() || "New Performance Entry",
      role: form.role,
      group: form.group.trim() || "General",
      status: form.status,
      primary: form.primary.trim() || module.primaryLabel,
      secondary: form.secondary.trim() || module.secondaryLabel,
      score: form.score.trim() || "80%",
      owner: form.owner.trim() || "Class Teacher",
      date: form.date.trim() || "05 May 2026",
    };

    setLocalRecords((current) => editingId
      ? current.map((item) => item.id === editingId ? record : item)
      : [record, ...current]);
    setShowForm(false);
    resetForm();
  }

  function deleteRecord(recordId: string) {
    setLocalRecords((current) => current.filter((record) => record.id !== recordId));
  }

  function resetModuleData() {
    setLocalRecords(module.records);
    window.localStorage.removeItem(storageKey);
    setShowForm(false);
    resetForm();
  }

  function exportRows() {
    const headers = ["ID", "Name", "Role", "Group", "Status", module.primaryLabel, module.secondaryLabel, module.scoreLabel, "Owner", "Date"];
    const rows = records.map((record) => [record.id, record.name, record.role, record.group, record.status, record.primary, record.secondary, record.score, record.owner, record.date]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${module.slug}-performance-export.csv`;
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
            <Link href="/performance" className="text-sm font-semibold text-lime-200 hover:text-white">
              Performance Management
            </Link>
            <div className="mt-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-lime-200">
                <TrendingUp size={24} />
              </span>
              <h1 className="mt-5 text-4xl font-bold sm:text-5xl">{module.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">{module.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={openAddForm} className="flex h-10 items-center gap-2 rounded-lg bg-lime-300 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-lime-200">
                  <CheckCircle2 size={16} />
                  Add Record
                </button>
                <button onClick={exportRows} className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100">
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Metric label="Records" value={String(localRecords.length)} note="module rows" tone="bg-slate-950 text-white" />
            <Metric label="Visible" value={String(records.length)} note="after filters" tone="bg-lime-100 text-lime-800" />
            <Metric label="Roles" value={String(roles.length - 1)} note="student, teacher, staff" tone="bg-sky-100 text-sky-800" />
            <Metric label="Signals" value={String(statuses.length - 1)} note="health states" tone="bg-rose-100 text-rose-800" />
          </div>
        </section>

        <section className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Performance Workspace</h2>
                <p className="mt-1 text-sm text-slate-500">Modern preview and controls for {module.title.toLowerCase()}.</p>
              </div>
              <StatusPill status={module.group} />
            </div>
            <PerformanceSpecialView module={module} />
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
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">{performanceModules.length}</span>
              </div>
              <div className="mt-4 grid max-h-96 gap-2 overflow-y-auto pr-1">
                {performanceModules.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/performance/${item.slug}`}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm font-bold transition ${
                      item.slug === module.slug
                        ? "border-lime-200 bg-lime-50 text-lime-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-lime-200 hover:bg-white"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="mt-4 rounded-lg border border-white/80 bg-white p-5 shadow-sm">
          {showForm ? (
            <div className="mb-5 rounded-lg border border-lime-200 bg-lime-50 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{editingId ? "Edit Performance Record" : "Add Performance Record"}</h2>
                  <p className="mt-1 text-sm text-slate-600">Add or alter performance data and it updates the table immediately.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={resetModuleData} className="h-9 rounded-lg border border-amber-200 bg-amber-50 px-3 text-sm font-bold text-amber-800">Reset Module</button>
                  <button onClick={() => { setShowForm(false); resetForm(); }} className="h-9 rounded-lg border border-lime-200 bg-white px-3 text-sm font-bold text-slate-700">Close</button>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="h-11 rounded-lg border border-lime-200 px-3 text-sm">
                  {["Student", "Teacher", "Staff"].map((item) => <option key={item}>{item}</option>)}
                </select>
                <input value={form.group} onChange={(event) => setForm({ ...form, group: event.target.value })} placeholder="Class / Department" className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="h-11 rounded-lg border border-lime-200 px-3 text-sm">
                  {["Excellent", "Improving", "Needs Support", "Stable", "At Risk", "Review"].map((item) => <option key={item}>{item}</option>)}
                </select>
                <input value={form.primary} onChange={(event) => setForm({ ...form, primary: event.target.value })} placeholder={module.primaryLabel} className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <input value={form.secondary} onChange={(event) => setForm({ ...form, secondary: event.target.value })} placeholder={module.secondaryLabel} className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <input value={form.score} onChange={(event) => setForm({ ...form, score: event.target.value })} placeholder="80%" className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <input value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} placeholder="Owner" className="h-11 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <input value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} className="h-10 rounded-lg border border-lime-200 px-3 text-sm outline-none focus:ring-2 focus:ring-lime-100" />
                <button onClick={saveRecord} className="h-10 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white">{editingId ? "Update Record" : "Save Record"}</button>
                <button onClick={exportRows} className="h-10 rounded-lg border border-lime-200 bg-white px-4 text-sm font-bold text-lime-800">Export Current Rows</button>
              </div>
            </div>
          ) : null}

          <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px]">
            <label className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, role, group, owner, score" className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-lime-300 focus:ring-2 focus:ring-lime-100" />
            </label>
            <label className="relative">
              <Filter className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
              <select value={role} onChange={(event) => setRole(event.target.value)} className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm">
                {roles.map((item) => <option key={item}>{item}</option>)}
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
                  {["ID", "Name", "Role", "Class/Department", "Status", module.primaryLabel, module.secondaryLabel, module.scoreLabel, "Owner", "Date", "Actions"].map((head) => <th key={head} className="px-4 py-3 font-bold">{head}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="px-4 py-4 font-bold text-slate-500">{record.id}</td>
                    <td className="px-4 py-4 font-bold text-slate-950">{record.name}</td>
                    <td className="px-4 py-4 text-slate-600">{record.role}</td>
                    <td className="px-4 py-4 text-slate-600">{record.group}</td>
                    <td className="px-4 py-4"><StatusPill status={record.status} /></td>
                    <td className="px-4 py-4 text-slate-600">{record.primary}</td>
                    <td className="px-4 py-4 text-slate-600">{record.secondary}</td>
                    <td className="px-4 py-4 font-bold text-slate-950">{record.score}</td>
                    <td className="px-4 py-4 text-slate-600">{record.owner}</td>
                    <td className="px-4 py-4 text-slate-600">{record.date}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => editRecord(record)} className="rounded-lg bg-lime-50 px-2.5 py-1 text-xs font-bold text-lime-700">View/Edit</button>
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

function PerformanceSpecialView({ module }: { module: PerformanceModule }) {
  if (module.slug === "dashboard") return <HealthDashboard />;
  if (module.slug === "recognition-wall" || module.slug.includes("achievement") || module.slug.includes("award") || module.slug.includes("appreciation")) return <RecognitionWall />;
  if (module.slug === "risk-alerts" || module.slug.includes("weak")) return <RiskPanel />;
  if (module.slug.includes("improvement") || module.slug.includes("goal")) return <GoalTracker />;
  if (module.slug.includes("report")) return <ReportGrid />;
  if (module.group === "Student Performance") return <StudentGrowthPreview />;
  if (module.group === "Teacher Performance") return <TeacherImpactPreview />;
  if (module.group === "Staff Performance") return <StaffQualityPreview />;
  return <HeatmapPreview />;
}

function HealthDashboard() {
  const scorecards = getPerformanceScorecards();
  const studentAverage = averageScore(scorecards.filter((item) => item.role === "Student").map((item) => item.index));
  const teacherAverage = averageScore(scorecards.filter((item) => item.role === "Teacher").map((item) => item.index));
  const staffAverage = averageScore(scorecards.filter((item) => item.role === "Staff").map((item) => item.index));

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-3 md:grid-cols-3">
        {[
          ["Students", `${studentAverage}%`, "Academic + attendance", "bg-lime-500"],
          ["Teachers", `${teacherAverage}%`, "Feedback + result impact", "bg-sky-500"],
          ["Staff", `${staffAverage}%`, "Tasks + punctuality", "bg-amber-500"],
        ].map(([label, value, note, color]) => <HealthRing key={label} label={label} value={value} note={note} color={color} />)}
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-bold text-slate-950">AI-style Recommendations</p>
        <div className="mt-4 space-y-3">
          {["Math remedial suggested for 8 students.", "Class 10 Science result impact is excellent.", "Transport staff punctuality needs review."].map((item) => (
            <div key={item} className="rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700">{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentGrowthPreview() {
  const student = getPerformanceScorecards().find((item) => item.role === "Student");

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[300px_1fr]">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-bold uppercase text-slate-500">Growth Story</p>
        <p className="mt-3 text-xl font-bold text-slate-950">{student?.name ?? "Student"}</p>
        <p className="mt-1 text-sm text-slate-500">Growth score {student?.growth ?? 0}% / index {student?.index ?? 0}%</p>
        <div className="mt-4 h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-lime-500" style={{ width: `${student?.index ?? 0}%` }} /></div>
      </div>
      <HeatmapPreview />
    </div>
  );
}

function TeacherImpactPreview() {
  const teacher = getPerformanceScorecards().find((item) => item.role === "Teacher");
  return <ProgressCards items={[["Result Impact", `${teacher?.academicOrQuality ?? 0}%`], ["Attendance", `${teacher?.attendance ?? 0}%`], ["Feedback", `${teacher?.feedback ?? 0}%`], ["Index", `${teacher?.index ?? 0}%`]]} />;
}

function StaffQualityPreview() {
  const staff = getPerformanceScorecards().find((item) => item.role === "Staff");
  return <ProgressCards items={[["Task Quality", `${staff?.academicOrQuality ?? 0}%`], ["Punctuality", `${staff?.attendance ?? 0}%`], ["Feedback", `${staff?.feedback ?? 0}%`], ["Index", `${staff?.index ?? 0}%`]]} />;
}

function RecognitionWall() {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {["Top Student", "Best Teacher", "Best Staff", "Most Improved"].map((item, index) => (
        <div key={item} className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <Award size={20} className="text-amber-700" />
          <p className="mt-3 text-sm font-bold text-slate-950">{item}</p>
          <p className="mt-1 text-xs text-slate-600">{["Aarav Patel", "Anita Sharma", "Kavita Rao", "Diya Sharma"][index]}</p>
        </div>
      ))}
    </div>
  );
}

function RiskPanel() {
  const alerts = getRiskAlerts();

  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {alerts.map((item) => (
        <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ShieldAlert size={18} className={item.priority === "High" ? "text-rose-700" : "text-amber-700"} />
          <p className="mt-3 text-sm font-bold text-slate-950">{item.name}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{item.reason}</p>
          <p className="mt-2 text-xs font-bold uppercase text-slate-500">{item.owner} / {item.dueDate}</p>
        </div>
      ))}
    </div>
  );
}

function GoalTracker() {
  return <ProgressCards items={[["Current Score", "68%"], ["Target Score", "82%"], ["Owner Check", "Friday"], ["Next Review", "15 May"]]} />;
}

function ReportGrid() {
  return (
    <div className="mt-5 space-y-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {["Student Report", "Teacher Report", "Staff Report", "Monthly Review"].map((item) => (
          <button key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-left">
            <FileText size={18} className="text-lime-700" />
            <p className="mt-3 text-sm font-bold text-slate-950">{item}</p>
            <p className="mt-1 text-xs text-slate-500">PDF, Excel, print, and insight export.</p>
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-bold text-slate-950">Recent Audit</p>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {getAuditEvents().map(([date, owner, action]) => (
            <div key={`${date}-${owner}-${action}`} className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs font-bold uppercase text-slate-500">{date} / {owner}</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeatmapPreview() {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {["Class 8 Math", "Class 10 Science", "Transport", "Library"].map((item, index) => (
        <div key={item} className={`rounded-lg border p-4 ${index === 0 ? "border-rose-200 bg-rose-50" : index === 2 ? "border-amber-200 bg-amber-50" : "border-lime-200 bg-lime-50"}`}>
          <p className="text-sm font-bold text-slate-950">{item}</p>
          <p className="mt-2 text-xs text-slate-600">{["Needs support", "Excellent", "Watch", "Stable"][index]}</p>
        </div>
      ))}
    </div>
  );
}

function ProgressCards({ items }: { items: string[][] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, value], index) => (
        <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
          <div className="mt-3 h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-lime-500" style={{ width: `${86 - index * 9}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

function HealthRing({ label, value, note, color }: { label: string; value: string; note: string; color: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className={`grid h-20 w-20 place-items-center rounded-full ${color} text-xl font-bold text-white`}>{value}</div>
      <p className="mt-4 text-sm font-bold text-slate-950">{label}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </div>
  );
}

function Metric({ label, value, note, tone }: { label: string; value: string; note: string; tone: string }) {
  return (
    <article className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
      <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-lg ${tone}`}>
        <BarChart3 size={18} />
      </div>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-semibold text-slate-600">{note}</p>
    </article>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone = ["Excellent", "Improving", "Stable", "Command Center", "Reports & Insights"].includes(status)
    ? "border-lime-100 bg-lime-50 text-lime-700"
    : ["At Risk", "Needs Support"].includes(status)
      ? "border-rose-100 bg-rose-50 text-rose-700"
      : "border-slate-200 bg-slate-50 text-slate-600";

  return <span className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-bold ${tone}`}>{status}</span>;
}

function csvCell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

function averageScore(values: number[]) {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}
