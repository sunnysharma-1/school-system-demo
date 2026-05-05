import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentModule, getStudentRecord, studentModules, type StudentModule, type StudentRecord } from "@/lib/student-data";

export function generateStaticParams() {
  return studentModules.flatMap((module) =>
    module.records.map((record) => ({ slug: module.slug, recordId: record.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const studentModule = getStudentModule(slug);
  const record = getStudentRecord(slug, recordId);
  return { title: studentModule && record ? `${record.id} | ${studentModule.title}` : "Student Record" };
}

export default async function StudentRecordPage({
  params,
}: {
  params: Promise<{ slug: string; recordId: string }>;
}) {
  const { slug, recordId } = await params;
  const studentModule = getStudentModule(slug);
  const record = getStudentRecord(slug, recordId);
  if (!studentModule || !record) notFound();

  const details = [
    ["Record ID", record.id],
    ["Student", record.name],
    ["Class / Section", record.classSection],
    ["Category", record.category],
    ["Status", record.status],
    [studentModule.primaryLabel, record.primary],
    [studentModule.secondaryLabel, record.secondary],
    ["Owner", record.owner],
    ["Date", record.date],
    [studentModule.scoreLabel, record.score],
  ];

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href={`/students/${slug}`} className="text-sm font-semibold text-[#2563eb]">{studentModule.title}</Link>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{record.id} Detail</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">Student module detail with approval actions, audit trail, print/export controls, and full demo record context.</p>
          </div>
          <Link href={`/students/${slug}/manage`} className="flex h-10 items-center rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm">Edit</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 sm:px-8 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <StudentFileHero module={studentModule} record={record} />

          <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Record Information</h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label} className="rounded-md bg-[#fbfcfe] p-4">
                  <dt className="text-xs font-semibold uppercase text-[#68758a]">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <StudentRecordExperience module={studentModule} record={record} />
        </div>
        <aside className="space-y-6">
          <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Actions</h2>
            <div className="mt-4 grid gap-2">
              <button className="h-10 rounded-md bg-[#059669] px-4 text-sm font-semibold text-white">Approve</button>
              <button className="h-10 rounded-md bg-[#d97706] px-4 text-sm font-semibold text-white">Review</button>
              <button className="h-10 rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-semibold">Print</button>
              <button className="h-10 rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-semibold">Export PDF</button>
            </div>
          </section>
          <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Record Controls</h2>
            <div className="mt-4 space-y-3">
              {["Guardian verified", "Document check", "Privacy consent", "Class teacher review"].map((item, index) => (
                <div key={item} className="flex items-center justify-between rounded-md bg-[#fbfcfe] px-3 py-2">
                  <span className="text-sm text-[#526074]">{item}</span>
                  <span className={`rounded-md px-2 py-1 text-xs font-semibold ${index < 2 ? "bg-[#ecfdf5] text-[#047857]" : "bg-[#fff7ed] text-[#c2410c]"}`}>{index < 2 ? "Done" : "Pending"}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
            <h2 className="text-lg font-semibold">Audit Trail</h2>
            <div className="mt-4 space-y-3 text-sm text-[#dbe3ef]">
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

function StudentFileHero({ module, record }: { module: StudentModule; record: StudentRecord }) {
  return (
    <section className="grid gap-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm lg:grid-cols-[280px_1fr]">
      <div className="rounded-lg border border-[#dfe4ee] bg-[#fbfcfe] p-5">
        <div className="grid h-24 w-24 place-items-center rounded-lg bg-[#eff6ff] text-2xl font-semibold text-[#2563eb]">
          {record.name.split(" ").map((part) => part[0]).join("")}
        </div>
        <h2 className="mt-4 text-xl font-semibold">{record.name}</h2>
        <p className="mt-1 text-sm text-[#526074]">{record.classSection} / {record.category}</p>
        <div className="mt-4 inline-flex rounded-md bg-[#ecfdf5] px-2.5 py-1 text-xs font-semibold text-[#047857]">{record.status}</div>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase text-[#68758a]">Complete Student File</p>
        <h2 className="mt-2 text-2xl font-semibold">{module.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">
          One screen for identity, guardian access, module data, approvals, print records,
          and audit history. This is the detail view a school office can use during daily work.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[
            ["Admission No.", record.id],
            ["Roll No.", record.id.slice(-2)],
            ["Session", "2026-27"],
            ["Owner", record.owner],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-3">
              <p className="text-xs font-semibold uppercase text-[#68758a]">{label}</p>
              <p className="mt-1 text-sm font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentRecordExperience({ module, record }: { module: StudentModule; record: StudentRecord }) {
  if (module.group === "Student Records") {
    return <StudentRecordsDetail module={module} record={record} />;
  }

  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Module Timeline</h2>
      <Timeline items={["Record created", "Details verified", "Owner reviewed", "Ready for export"]} />
    </section>
  );
}

function StudentRecordsDetail({ module, record }: { module: StudentModule; record: StudentRecord }) {
  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Guardian & Emergency Contact" rows={[["Father / Guardian", guardianFor(record.name)], ["Primary phone", "+91 90000 10001"], ["Emergency contact", "+91 90000 20002"], ["Portal access", "Enabled"]]} />
        <Panel title="School Assignment" rows={[["Class teacher", "Anita Sharma"], ["House", houseFor(record.name)], ["Transport", record.category === "Transport" ? "Route assigned" : "Optional"], ["Hostel", record.category === "Hostel" ? "Room allocated" : "Not applied"]]} />
      </div>

      {module.slug === "profile-management" && (
        <div className="grid gap-4 md:grid-cols-3">
          {["Personal details", "Address history", "Photo and ID proof"].map((item) => (
            <MiniPanel key={item} title={item} note="Editable student profile section with verification status." />
          ))}
        </div>
      )}

      {module.slug === "parent-guardian" && (
        <div className="grid gap-4 md:grid-cols-3">
          {["Mother profile", "Father profile", "Local guardian"].map((item) => (
            <MiniPanel key={item} title={item} note="Contact, relation, occupation, pickup authority, and portal login." />
          ))}
        </div>
      )}

      {module.slug === "student-documents" && <DocumentVault />}
      {module.slug === "health-medical" && <HealthCard />}
      {module.slug === "special-needs" && <SupportPlan />}
      {module.slug === "student-portfolio" && <PortfolioWall />}

      <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Record Timeline</h2>
        <Timeline items={["Profile created", "Guardian verified", `${module.primaryLabel} updated`, `${module.secondaryLabel} reviewed`, "Printable record ready"]} />
      </section>
    </section>
  );
}

function DocumentVault() {
  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Document Vault</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {["Birth certificate", "Transfer certificate", "ID proof", "Medical record", "Previous report card", "Category certificate"].map((item, index) => (
          <div key={item} className="rounded-md border border-dashed border-[#ccd5e2] bg-[#fbfcfe] p-4">
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">{index < 4 ? "Uploaded and verified" : "Pending upload"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HealthCard() {
  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Health & Medical Detail</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel title="Medical Summary" rows={[["Blood group", "B+"], ["Allergy", "Peanuts"], ["Condition", "Asthma watch"], ["Doctor note", "Keep inhaler accessible"]]} />
        <Panel title="Emergency Protocol" rows={[["Nurse alert", "Enabled"], ["Parent call", "Immediate"], ["Sports restriction", "Moderate"], ["Vaccination", "Up to date"]]} />
      </div>
    </section>
  );
}

function SupportPlan() {
  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Learning Support Plan</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {["Accommodation", "Resource teacher", "Review meeting"].map((item) => (
          <MiniPanel key={item} title={item} note="Confidential support notes, classroom adjustment, and review schedule." />
        ))}
      </div>
    </section>
  );
}

function PortfolioWall() {
  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Portfolio Evidence</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {["Science exhibition", "Art submission", "Debate certificate"].map((item, index) => (
          <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
            <div className="grid h-24 place-items-center rounded-md bg-white text-xs font-semibold text-[#68758a]">Evidence {index + 1}</div>
            <p className="mt-3 text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">Skill tag, teacher remark, and growth history attached.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Panel({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 grid gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 rounded-md bg-[#fbfcfe] px-3 py-2">
            <span className="text-sm text-[#68758a]">{label}</span>
            <span className="text-sm font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MiniPanel({ title, note }: { title: string; note: string }) {
  return (
    <article className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-2 text-xs leading-5 text-[#68758a]">{note}</p>
      <span className="mt-4 inline-flex rounded-md bg-[#eff6ff] px-2.5 py-1 text-xs font-semibold text-[#2563eb]">Ready</span>
    </article>
  );
}

function Timeline({ items }: { items: string[] }) {
  return (
    <div className="mt-4 space-y-3">
      {items.map((item, index) => (
        <div key={item} className="flex gap-3 rounded-md bg-[#fbfcfe] p-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eff6ff] text-xs font-semibold text-[#2563eb]">{index + 1}</span>
          <div>
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">04 May 2026, recorded by school office</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function guardianFor(name: string) {
  if (name.includes("Diya")) return "Neha Sharma";
  if (name.includes("Kabir")) return "Sameer Khan";
  if (name.includes("Meera")) return "Lakshmi Iyer";
  return "Rohit Patel";
}

function houseFor(name: string) {
  if (name.includes("Diya")) return "Emerald";
  if (name.includes("Kabir")) return "Sapphire";
  if (name.includes("Meera")) return "Topaz";
  return "Ruby";
}
