"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Download,
  FileText,
  Filter,
  Printer,
  Search,
  Sparkles,
} from "lucide-react";
import { reportModules, type ReportModule } from "@/lib/report-data";

export function ReportModulePage({ module }: { module: ReportModule }) {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("CSV");
  const [dateRange, setDateRange] = useState("May 2026");
  const [generated, setGenerated] = useState(false);

  const rows = useMemo(() => {
    const search = query.toLowerCase().trim();
    if (!search) return module.rows;
    return module.rows.filter((row) => row.some((cell) => cell.toLowerCase().includes(search)));
  }, [module.rows, query]);

  function exportRows() {
    const csv = [module.columns, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${module.slug}-report.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setGenerated(true);
  }

  return (
    <main className="min-h-screen text-slate-800">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-lg border border-white/80 bg-slate-950 p-6 text-white shadow-sm lg:p-8">
            <Link href="/reports" className="text-sm font-semibold text-cyan-200 hover:text-white">
              Report Management
            </Link>
            <div className="mt-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-cyan-200">
                <FileText size={24} />
              </span>
              <h1 className="mt-5 text-4xl font-bold sm:text-5xl">{module.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">{module.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => setGenerated(true)} className="flex h-10 items-center gap-2 rounded-lg bg-cyan-300 px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-cyan-200">
                  <Sparkles size={16} />
                  {module.actionLabel}
                </button>
                <button onClick={exportRows} className="flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100">
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Metric label="Rows" value={String(module.rows.length)} note="report data" tone="bg-slate-950 text-white" />
            <Metric label="Visible" value={String(rows.length)} note="after search" tone="bg-cyan-100 text-cyan-800" />
            <Metric label="Columns" value={String(module.columns.length)} note="export fields" tone="bg-amber-100 text-amber-800" />
            <Metric label="Format" value={format} note={generated ? "generated" : "ready"} tone="bg-lime-100 text-lime-800" />
          </div>
        </section>

        <section className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
            <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px_160px]">
              <label className="relative">
                <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search report rows" className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-100" />
              </label>
              <label className="relative">
                <Filter className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
                <select value={dateRange} onChange={(event) => setDateRange(event.target.value)} className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm">
                  {["May 2026", "April 2026", "Q1 2026", "Academic Year"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <select value={format} onChange={(event) => setFormat(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
                {["CSV", "PDF", "Excel", "Print"].map((item) => <option key={item}>{item}</option>)}
              </select>
              <button onClick={exportRows} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 text-sm font-bold text-white">
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Generated Report Preview</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950">{module.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{dateRange} / {format} / {rows.length} rows</p>
                </div>
                <button onClick={() => window.print()} className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700">
                  <Printer size={16} />
                  Print
                </button>
              </div>

              <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      {module.columns.map((column) => <th key={column} className="px-4 py-3 font-bold">{column}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {rows.map((row, rowIndex) => (
                      <tr key={`${row.join("-")}-${rowIndex}`}>
                        {row.map((cell, index) => (
                          <td key={`${cell}-${index}`} className={index === 0 ? "px-4 py-4 font-bold text-slate-950" : "px-4 py-4 text-slate-600"}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <section className="rounded-lg border border-white/80 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">Report Features</h2>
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
              <h2 className="text-lg font-bold text-slate-950">All Reports</h2>
              <div className="mt-4 grid max-h-96 gap-2 overflow-y-auto pr-1">
                {reportModules.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/reports/${item.slug}`}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm font-bold transition ${
                      item.slug === module.slug
                        ? "border-cyan-200 bg-cyan-50 text-cyan-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-200 hover:bg-white"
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
      </div>
    </main>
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

function csvCell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}
