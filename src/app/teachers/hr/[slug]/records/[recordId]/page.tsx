import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getTeacherHrModule,
  getTeacherHrRecord,
  teacherHrModules,
} from "@/lib/teacher-hr-data";

export function generateStaticParams() {
  return teacherHrModules.flatMap((module) =>
    module.records.map((record) => ({
      slug: module.slug,
      recordId: record.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const hrModule = getTeacherHrModule(slug);
  const record = getTeacherHrRecord(slug, recordId);

  return {
    title:
      hrModule && record
        ? `${record.id} | ${hrModule.title}`
        : "HR Record | SchoolSphere Admin",
  };
}

export default async function HrRecordDetailPage({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const hrModule = getTeacherHrModule(slug);
  const record = getTeacherHrRecord(slug, recordId);

  if (!hrModule || !record) {
    notFound();
  }

  const details = [
    ["Record ID", record.id],
    ["Teacher", record.name],
    ["Department", record.department],
    ["Employee Type", record.classSection],
    ["Status", record.status],
    [hrModule.primaryLabel, record.primary],
    [hrModule.secondaryLabel, record.secondary],
    ["Owner", record.owner],
    ["Date", record.date],
    [hrModule.scoreLabel, record.score],
  ];

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              href={`/teachers/hr/${slug}`}
              className="text-sm font-semibold text-[#2563eb]"
            >
              {hrModule.title}
            </Link>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
              {record.id} HR Detail
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">
              Full HR/payroll record with approvals, audit trail, documents,
              settlement, export, and print controls for demo presentation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm">
              Print
            </button>
            <Link
              href={`/teachers/hr/${slug}/manage`}
              className="flex h-10 items-center rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm"
            >
              Edit
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 sm:px-8 xl:grid-cols-[1fr_340px]">
        <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">HR Record Information</h2>
          <dl className="mt-5 grid gap-4 md:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-md bg-[#fbfcfe] p-4">
                <dt className="text-xs font-semibold uppercase text-[#68758a]">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="space-y-6">
          <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Approval Actions</h2>
            <div className="mt-4 grid gap-2">
              <button className="h-10 rounded-md bg-[#059669] px-4 text-sm font-semibold text-white">
                Approve
              </button>
              <button className="h-10 rounded-md bg-[#d97706] px-4 text-sm font-semibold text-white">
                Hold / Review
              </button>
              <button className="h-10 rounded-md border border-[#fecaca] bg-[#fef2f2] px-4 text-sm font-semibold text-[#b91c1c]">
                Reject
              </button>
            </div>
          </section>

          <section className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
            <h2 className="text-lg font-semibold">Audit Trail</h2>
            <div className="mt-4 space-y-3 text-sm text-[#dbe3ef]">
              <p>Owned by {record.owner}</p>
              <p>Last updated on {record.date}</p>
              <p>Current status: {record.status}</p>
              <p>Ready for PDF, Excel, or payslip export</p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
