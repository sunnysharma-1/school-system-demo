import Link from "next/link";
import { notFound } from "next/navigation";
import { getStaffModule, getStaffRecord, staffModules, type StaffModule, type StaffRecord } from "@/lib/staff-data";

export function generateStaticParams() {
  return staffModules.flatMap((module) =>
    module.records.map((record) => ({ slug: module.slug, recordId: record.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const staffModule = getStaffModule(slug);
  const record = getStaffRecord(slug, recordId);
  return { title: staffModule && record ? `${record.id} | ${staffModule.title}` : "Staff Record" };
}

export default async function StaffRecordPage({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const staffModule = getStaffModule(slug);
  const record = getStaffRecord(slug, recordId);
  if (!staffModule || !record) notFound();

  const details = [
    ["Record ID", record.id],
    ["Staff", record.name],
    ["Department", record.department],
    ["Role", record.role],
    ["Status", record.status],
    [staffModule.primaryLabel, record.primary],
    [staffModule.secondaryLabel, record.secondary],
    ["Owner", record.owner],
    ["Date", record.date],
    [staffModule.scoreLabel, record.score],
  ];

  return (
    <main className="min-h-screen text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href={`/staff/${slug}`} className="text-sm font-semibold text-blue-700 hover:text-blue-800">{staffModule.title}</Link>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{record.id} Detail</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Staff module record with approval actions, audit trail, print/export controls, and full operational context.</p>
          </div>
          <Link href={`/staff/${slug}/manage`} className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-blue-700">Edit</Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 sm:px-8 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <StaffFileHero module={staffModule} record={record} />
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Record Information</h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-50 p-4">
                  <dt className="text-xs font-bold uppercase text-slate-500">{label}</dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <StaffRecordExperience module={staffModule} record={record} />
        </div>

        <aside className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Actions</h2>
            <div className="mt-4 grid gap-2">
              <button className="h-10 rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white">Approve</button>
              <button className="h-10 rounded-lg bg-amber-500 px-4 text-sm font-bold text-white">Review</button>
              <button className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold">Print</button>
              <button className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold">Export PDF</button>
            </div>
          </section>
          <section className="rounded-lg border border-blue-200 bg-blue-600 p-5 text-white shadow-sm">
            <h2 className="text-lg font-bold">Audit Trail</h2>
            <div className="mt-4 space-y-3 text-sm text-blue-50">
              <p>Owned by {record.owner}</p>
              <p>Last updated on {record.date}</p>
              <p>Status: {record.status}</p>
              <p>Ready for report export</p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}

function StaffFileHero({ module, record }: { module: StaffModule; record: StaffRecord }) {
  return (
    <section className="grid gap-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[280px_1fr]">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="grid h-24 w-24 place-items-center rounded-lg bg-blue-50 text-2xl font-bold text-blue-700">
          {record.name.split(" ").map((part) => part[0]).join("")}
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900">{record.name}</h2>
        <p className="mt-1 text-sm text-slate-600">{record.department} / {record.role}</p>
        <div className="mt-4 inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">{record.status}</div>
      </div>
      <div>
        <p className="text-xs font-bold uppercase text-slate-500">Complete Staff File</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">{module.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          One screen for staff identity, department, duty record, approvals,
          print controls, audit history, and daily operations context.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[
            ["Staff ID", record.id],
            ["Shift", "Morning"],
            ["Session", "2026-27"],
            ["Owner", record.owner],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StaffRecordExperience({ module, record }: { module: StaffModule; record: StaffRecord }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Record Timeline</h2>
      <div className="mt-4 space-y-3">
        {["Record created", `${module.primaryLabel} updated`, `${module.secondaryLabel} reviewed`, `${record.owner} approved`, "Ready for export"].map((item, index) => (
          <div key={item} className="flex gap-3 rounded-lg bg-slate-50 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">{index + 1}</span>
            <div>
              <p className="text-sm font-bold text-slate-900">{item}</p>
              <p className="mt-1 text-xs text-slate-500">05 May 2026, recorded by school office</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
