"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { StudentModule } from "@/lib/student-data";

export function StudentModulePage({ module }: { module: StudentModule }) {
  const [query, setQuery] = useState("");
  const [classSection, setClassSection] = useState("All");
  const [status, setStatus] = useState("All");

  const classes = ["All", ...Array.from(new Set(module.records.map((record) => record.classSection)))];
  const statuses = ["All", ...Array.from(new Set(module.records.map((record) => record.status)))];

  const records = useMemo(() => {
    const search = query.toLowerCase().trim();
    return module.records.filter((record) => {
      const matchesSearch = !search || Object.values(record).some((value) => value.toLowerCase().includes(search));
      const matchesClass = classSection === "All" || record.classSection === classSection;
      const matchesStatus = status === "All" || record.status === status;
      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [classSection, module.records, query, status]);

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/students" className="text-sm font-semibold text-[#2563eb]">Student Management</Link>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{module.title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">{module.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm">Export</button>
            <Link href={`/students/${module.slug}/manage`} className="flex h-10 items-center rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm">
              {module.actionLabel}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          <Metric label="Total Records" value={String(module.records.length)} />
          <Metric label="Visible" value={String(records.length)} />
          <Metric label="Classes" value={String(classes.length - 1)} />
          <Metric label="Features" value={String(module.features.length)} />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">{module.visual}</h2>
            <p className="mt-1 text-sm text-[#68758a]">Presentation-ready demo section for {module.title.toLowerCase()}.</p>
            <StudentSpecialView module={module} />
            <ReportPreview module={module} visibleCount={records.length} />
          </div>
          <aside className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
            <h2 className="text-lg font-semibold">Workflow Checks</h2>
            <ol className="mt-4 space-y-3">
              {module.fields.map((field, index) => (
                <li key={field} className="flex gap-3 text-sm leading-6">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-[#172033]">{index + 1}</span>
                  <span className="text-[#dbe3ef]">{field}</span>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px]">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search student, class, status, owner, detail" className="h-11 rounded-md border border-[#ccd5e2] px-3 text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]" />
            <select value={classSection} onChange={(event) => setClassSection(event.target.value)} className="h-11 rounded-md border border-[#ccd5e2] px-3 text-sm">
              {classes.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-11 rounded-md border border-[#ccd5e2] px-3 text-sm">
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="mt-5 overflow-x-auto rounded-md border border-[#dfe4ee]">
            <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
              <thead className="bg-[#eef2f7] text-xs uppercase text-[#526074]">
                <tr>
                  {["ID", "Student", "Class", "Category", "Status", module.primaryLabel, module.secondaryLabel, "Owner", "Date", module.scoreLabel, "Actions"].map((head) => (
                    <th key={head} className="px-4 py-3 font-semibold">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dfe4ee] bg-white">
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="px-4 py-4 font-semibold text-[#526074]">{record.id}</td>
                    <td className="px-4 py-4 font-semibold">{record.name}</td>
                    <td className="px-4 py-4">{record.classSection}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.category}</td>
                    <td className="px-4 py-4"><StudentStatus status={record.status} /></td>
                    <td className="px-4 py-4 text-[#526074]">{record.primary}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.secondary}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.owner}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.date}</td>
                    <td className="px-4 py-4 font-semibold text-[#2563eb]">{record.score}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <Link href={`/students/${module.slug}/records/${record.id}`} className="rounded-md bg-[#eff6ff] px-2.5 py-1 text-xs font-semibold text-[#2563eb]">View</Link>
                        <Link href={`/students/${module.slug}/manage`} className="rounded-md bg-[#f1f5f9] px-2.5 py-1 text-xs font-semibold text-[#526074]">Edit</Link>
                        <button className="rounded-md bg-[#ecfdf5] px-2.5 py-1 text-xs font-semibold text-[#047857]">Print</button>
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

function StudentSpecialView({ module }: { module: StudentModule }) {
  if (module.group === "Core Student Management") {
    return <StudentDashboardView module={module} />;
  }

  if (module.group === "Admissions") {
    return <AdmissionsView module={module} />;
  }

  if (module.group === "Student Records") {
    return <StudentRecordsView module={module} />;
  }

  if (module.group === "Academics") {
    return <AcademicsView module={module} />;
  }

  if (module.group === "Finance & Services") {
    return <ServicesView module={module} />;
  }

  if (module.group === "Student Life") {
    return <StudentLifeView module={module} />;
  }

  return <AdminStudentView module={module} />;
}

function StudentDashboardView({ module }: { module: StudentModule }) {
  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_280px]">
      <div className="grid gap-3 md:grid-cols-2">
        {[
          ["Admissions", "42 new applications", "18 awaiting document checks"],
          ["Attendance", "94% average", "6 students need follow-up"],
          ["Fees", "INR 8.4L collected", "12 pending receipts"],
          ["Performance", "78% class average", "9 remedial plans active"],
        ].map(([label, value, note]) => (
          <div key={label} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
            <p className="text-xs font-semibold uppercase text-[#68758a]">{label}</p>
            <p className="mt-2 text-lg font-semibold">{value}</p>
            <p className="mt-1 text-xs text-[#68758a]">{note}</p>
          </div>
        ))}
      </div>
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
        <p className="text-xs font-semibold uppercase text-[#68758a]">Quick Actions</p>
        <div className="mt-3 space-y-2">
          {module.fields.map((field) => (
            <button key={field} className="flex h-9 w-full items-center justify-between rounded-md border border-[#ccd5e2] bg-white px-3 text-xs font-semibold">
              <span>{field}</span>
              <span className="text-[#2563eb]">Open</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdmissionsView({ module }: { module: StudentModule }) {
  const stages = ["Enquiry", "Test", "Verified", "Approved", "Enrolled"];

  if (module.slug === "admission-test-interview") {
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="grid gap-3 md:grid-cols-2">
          {["Written test", "Interview", "Document check", "Principal approval"].map((item, index) => (
            <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
              <p className="text-xs font-semibold uppercase text-[#68758a]">Round {index + 1}</p>
              <p className="mt-2 text-sm font-semibold">{item}</p>
              <ProgressBar value={88 - index * 9} tone={index === 3 ? "#059669" : "#2563eb"} />
            </div>
          ))}
        </div>
        <ScoreCard title="Selection Summary" rows={[["Test marks", "86/100"], ["Interview", "Strong"], ["Recommended class", "Class 9"], ["Decision", "Shortlisted"]]} />
      </div>
    );
  }

  if (module.slug === "sibling-mapping") {
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-[300px_1fr]">
        <ScoreCard title="Family Account" rows={[["Family ID", "FAM-2048"], ["Shared guardian", "Rohit Patel"], ["Linked students", "2"], ["Discount rule", "Sibling concession"]]} />
        <div className="grid gap-3 md:grid-cols-3">
          {["Parent portal", "Fee discount", "Common pickup"].map((item) => (
            <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
              <p className="text-sm font-semibold">{item}</p>
              <p className="mt-2 text-xs leading-5 text-[#68758a]">Linked to the same family profile, consent, and communication preferences.</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-4">
      <div className="grid gap-3 md:grid-cols-5">
        {stages.map((stage, index) => (
          <div key={stage} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
            <p className="text-xs font-semibold uppercase text-[#68758a]">Step {index + 1}</p>
            <p className="mt-2 text-sm font-semibold">{stage}</p>
            <div className="mt-3 h-2 rounded-full bg-[#e5eaf2]">
              <div className="h-2 rounded-full bg-[#059669]" style={{ width: `${(index + 1) * 18}%` }} />
            </div>
          </div>
        ))}
      </div>
      <FeatureGrid items={module.slug === "sibling-mapping" ? ["Family ID", "Sibling discount", "Shared parent login", "Fee link"] : module.features} />
    </div>
  );
}

function StudentRecordsView({ module }: { module: StudentModule }) {
  if (module.slug === "student-documents" || module.slug === "health-medical" || module.slug === "special-needs") {
    const title = module.slug === "health-medical" ? "Emergency Health Card" : module.slug === "special-needs" ? "Learning Support Plan" : "Document Vault";
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-[280px_1fr]">
        <ScoreCard title={title} rows={[["Access", module.slug === "special-needs" ? "Restricted" : "Office + class teacher"], ["Last update", "04 May 2026"], ["Alert", "1 pending review"], ["Status", "Active"]]} />
        <div className="grid gap-3 md:grid-cols-2">
          {["Required file", "Verification", "Confidential note", "Renewal alert"].map((item, index) => (
            <div key={item} className="rounded-md border border-dashed border-[#ccd5e2] bg-[#fbfcfe] p-4">
              <p className="text-sm font-semibold">{item}</p>
              <p className="mt-1 text-xs text-[#68758a]">{index % 2 === 0 ? "Uploaded" : "Pending review"}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (module.slug === "student-portfolio") {
    return (
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {["Science project", "Art portfolio", "Debate certificate"].map((item, index) => (
          <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
            <div className="grid h-24 place-items-center rounded-md bg-white text-xs font-semibold text-[#68758a]">Evidence {index + 1}</div>
            <p className="mt-3 text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">Teacher remark and skill tag attached.</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[280px_1fr]">
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-5">
        <p className="text-xs font-semibold uppercase text-[#68758a]">Student Card</p>
        <p className="mt-3 text-xl font-semibold">Aarav Patel</p>
        <p className="mt-1 text-sm text-[#526074]">Class 10-A / Roll 14</p>
        <div className="mt-4 grid gap-2 text-sm">
          <CalcLine label="Guardian" value="Rohit Patel" />
          <CalcLine label="Contact" value="+91 90000 10001" />
          <CalcLine label="Status" value="Active" />
        </div>
      </div>
      <FeatureGrid items={module.features} />
    </div>
  );
}

function AcademicsView({ module }: { module: StudentModule }) {
  if (module.slug.includes("attendance") || module.slug === "leave-management") {
    return <MiniCalendar />;
  }

  if (module.slug === "homework-assignments") {
    return <KanbanView columns={["Assigned", "Submitted", "Reviewed", "Late"]} cards={["Math worksheet", "Science lab note", "English essay", "History map work"]} />;
  }

  if (module.slug.includes("performance") || module.slug === "exam-results") {
    return (
      <div className="mt-5 space-y-3">
        {["Mathematics", "Science", "English", "Computer"].map((subject, index) => (
          <ProgressRow key={subject} label={subject} value={`${92 - index * 6}%`} note="Subject progress and report-card preview" />
        ))}
      </div>
    );
  }

  if (module.slug === "remedial-extra-classes") {
    return (
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {["Math basics", "Reading fluency", "Science revision"].map((item, index) => (
          <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">Teacher assigned, weekly target, attendance, and outcome tracking.</p>
            <ProgressBar value={62 + index * 12} tone="#059669" />
          </div>
        ))}
      </div>
    );
  }

  if (module.slug === "lms-tracking") {
    return <BoardView items={["Login activity", "Recording watched", "Assignment uploaded", "Teacher feedback"]} />;
  }

  return <BoardView items={["Assigned", "Submitted", "Reviewed", "Improvement Plan"]} />;
}

function ServicesView({ module }: { module: StudentModule }) {
  if (module.slug === "student-fees" || module.slug === "scholarship-concession") {
    return (
      <div className="mt-5 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-5">
        <h3 className="text-sm font-semibold">Invoice / Receipt Preview</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <CalcLine label="Tuition Fee" value="INR 48,000" />
          <CalcLine label="Transport" value="INR 12,000" />
          <CalcLine label="Discount" value="INR 5,000" />
          <CalcLine label="Net Payable" value="INR 55,000" strong />
        </div>
      </div>
    );
  }

  if (module.slug === "transport-management") {
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
          <p className="text-sm font-semibold">Route 4 / North Campus</p>
          <div className="mt-4 space-y-3">
            {["Stop 1: Green Park", "Stop 2: Civil Lines", "Stop 3: School Gate"].map((stop, index) => (
              <div key={stop} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#eff6ff] text-xs font-semibold text-[#2563eb]">{index + 1}</span>
                <span className="text-sm text-[#526074]">{stop}</span>
              </div>
            ))}
          </div>
        </div>
        <ScoreCard title="Vehicle Details" rows={[["Driver", "Mahesh Kumar"], ["Vehicle", "DL 04 AB 2211"], ["Pickup", "07:20 AM"], ["Fee", "INR 12,000"]]} />
      </div>
    );
  }

  if (module.slug === "hostel-management") {
    return <KanbanView columns={["Allocated", "Check-in", "Warden note", "Complaint"]} cards={["Room A-204", "Evening attendance", "Laundry request", "Maintenance ticket"]} />;
  }

  if (module.slug === "library-records") {
    return <ScoreCard title="Library Ledger" rows={[["Issued book", "The Blue Umbrella"], ["Due date", "12 May 2026"], ["Fine", "INR 0"], ["Reading count", "18 books"]]} />;
  }

  if (module.slug === "meal-canteen") {
    return <ScoreCard title="Meal Wallet" rows={[["Plan", "Monthly veg meal"], ["Balance", "INR 1,240"], ["Diet note", "No peanuts"], ["Today", "Lunch marked"]]} />;
  }

  if (module.slug === "uniform-inventory") {
    return <BoardView items={["Size selected", "Stock checked", "Payment linked", "Issued / exchange"]} />;
  }

  if (module.slug.includes("id-card") || module.slug.includes("smart-card")) {
    return (
      <div className="mt-5 max-w-sm rounded-lg border border-[#dfe4ee] bg-[#fbfcfe] p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase text-[#68758a]">Card Preview</p>
        <p className="mt-3 text-xl font-semibold">Aarav Patel</p>
        <p className="mt-1 text-sm text-[#526074]">Class 10-A / ID STU-1001</p>
        <div className="mt-5 grid h-20 place-items-center rounded-md bg-white text-xs font-semibold text-[#526074]">QR / RFID</div>
      </div>
    );
  }

  return <BoardView items={["Assigned", "Active", "Due", "Completed"]} />;
}

function StudentLifeView({ module }: { module: StudentModule }) {
  if (module.slug.includes("discipline") || module.slug.includes("counselling")) {
    return <ConfidentialBoard />;
  }

  if (module.slug.includes("achievement")) {
    return (
      <div className="mt-5 rounded-md border-2 border-[#d97706] bg-[#fff7ed] p-5 text-center">
        <p className="text-xs font-semibold uppercase text-[#b45309]">Certificate Preview</p>
        <p className="mt-3 text-xl font-semibold">Certificate of Achievement</p>
        <p className="mt-2 text-sm text-[#526074]">Awarded to Aarav Patel</p>
      </div>
    );
  }

  if (module.slug === "house-management") {
    return (
      <div className="mt-5 grid gap-3 md:grid-cols-4">
        {["Ruby", "Emerald", "Sapphire", "Topaz"].map((house, index) => (
          <div key={house} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4 text-center">
            <p className="text-sm font-semibold">{house}</p>
            <p className="mt-2 text-2xl font-semibold text-[#2563eb]">{420 - index * 34}</p>
            <p className="mt-1 text-xs text-[#68758a]">House points</p>
          </div>
        ))}
      </div>
    );
  }

  if (module.slug === "field-trips-events") {
    return <BoardView items={["Trip registration", "Parent consent", "Payment", "Bus assignment"]} />;
  }

  if (module.slug === "gate-pass-visitor") {
    return <ScoreCard title="Gate Pass Preview" rows={[["Pickup person", "Rohit Patel"], ["Authorized by", "Class Teacher"], ["Time", "01:30 PM"], ["Security status", "Ready to verify"]]} />;
  }

  if (module.slug === "lost-found") {
    return <KanbanView columns={["Reported", "Matched", "Claimed", "Returned"]} cards={["Blue bottle", "Math notebook", "Sports shoes", "Library card"]} />;
  }

  return <BoardView items={["Registered", "Consent", "Participation", "Follow-up"]} />;
}

function AdminStudentView({ module }: { module: StudentModule }) {
  if (module.slug === "communication") {
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_260px]">
        <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
          <p className="text-sm font-semibold">Message Composer</p>
          <div className="mt-3 rounded-md border border-[#ccd5e2] bg-white p-3 text-sm text-[#526074]">Dear parent, your ward has an important update from school.</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["SMS", "Email", "App", "WhatsApp"].map((item) => <span key={item} className="rounded-md bg-[#eff6ff] px-2.5 py-1 text-xs font-semibold text-[#2563eb]">{item}</span>)}
          </div>
        </div>
        <ScoreCard title="Delivery" rows={[["Audience", "Class 10-A"], ["Schedule", "Today 05:00 PM"], ["Template", "Attendance alert"], ["Approval", "Required"]]} />
      </div>
    );
  }

  if (module.slug === "student-helpdesk") {
    return <KanbanView columns={["New", "Assigned", "Waiting", "Resolved"]} cards={["Fee query", "Bus route change", "Document request", "Portal login"]} />;
  }

  if (module.slug === "certificates") {
    return (
      <div className="mt-5 rounded-md border-2 border-[#2563eb] bg-[#eff6ff] p-5 text-center">
        <p className="text-xs font-semibold uppercase text-[#2563eb]">Certificate Builder</p>
        <p className="mt-3 text-xl font-semibold">Bonafide Certificate</p>
        <p className="mt-2 text-sm text-[#526074]">Approval, serial number, QR, print and archive controls.</p>
      </div>
    );
  }

  if (module.slug === "promotion-transfer") {
    return <BoardView items={["Eligibility checked", "New class selected", "TC approval", "Record archived"]} />;
  }

  if (module.slug === "alumni-former-students") {
    return <ScoreCard title="Alumni Profile" rows={[["Leaving year", "2024"], ["Current contact", "Verified"], ["TC history", "Generated"], ["Re-admission", "Eligible"]]} />;
  }

  if (module.slug === "reports") {
    return <BoardView items={["Admission Report", "Attendance Report", "Fee Report", "Performance Report"]} />;
  }

  if (module.slug === "privacy-consent") {
    return <BoardView items={["Medical consent", "Media consent", "Document access", "Profile visibility"]} />;
  }

  return <BoardView items={["Request", "Approval", "Generated", "Archived"]} />;
}

function ReportPreview({ module, visibleCount }: { module: StudentModule; visibleCount: number }) {
  return (
    <div className="mt-5 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold">Report Preview</h3>
          <p className="mt-1 text-xs text-[#68758a]">{visibleCount} filtered rows ready for export with audit history.</p>
        </div>
        <StudentStatus status="Ready" />
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          ["PDF export", `${module.title} summary`],
          ["Excel export", "Filtered table with columns"],
          ["Audit trail", "Created, edited, printed logs"],
        ].map(([item, note]) => (
          <button key={item} className="rounded-md border border-[#ccd5e2] bg-white p-3 text-left">
            <span className="block text-xs font-semibold">{item}</span>
            <span className="mt-1 block text-xs text-[#68758a]">{note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function FeatureGrid({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4 text-sm font-semibold">{item}</div>
      ))}
    </div>
  );
}

function BoardView({ items }: { items: string[] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <div key={item} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
          <p className="text-xs font-semibold uppercase text-[#68758a]">Stage {index + 1}</p>
          <p className="mt-2 text-sm font-semibold">{item}</p>
          <div className="mt-3"><StudentStatus status={index < 2 ? "Active" : "Pending"} /></div>
        </div>
      ))}
    </div>
  );
}

function KanbanView({ columns, cards }: { columns: string[]; cards: string[] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {columns.map((column, index) => (
        <div key={column} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-3">
          <p className="text-xs font-semibold uppercase text-[#68758a]">{column}</p>
          <div className="mt-3 rounded-md border border-[#dfe4ee] bg-white p-3">
            <p className="text-sm font-semibold">{cards[index]}</p>
            <p className="mt-1 text-xs text-[#68758a]">Owner, due date, status, and notes visible here.</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniCalendar() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
      {Array.from({ length: 14 }, (_, index) => (
        <div key={index} className="min-h-24 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-3">
          <p className="text-lg font-semibold">{index + 1}</p>
          <p className="mt-2 text-xs text-[#68758a]">{index % 5 === 0 ? "Absent" : "Present"}</p>
        </div>
      ))}
    </div>
  );
}

function ConfidentialBoard() {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2">
      {["Confidential note", "Follow-up owner", "Risk level", "Closure plan"].map((item) => (
        <div key={item} className="rounded-md border border-[#fecaca] bg-[#fef2f2] p-4">
          <p className="text-xs font-semibold uppercase text-[#b91c1c]">Restricted</p>
          <p className="mt-2 text-sm font-semibold">{item}</p>
        </div>
      ))}
    </div>
  );
}

function ProgressRow({ label, value, note }: { label: string; value: string; note: string }) {
  const amount = Number.parseInt(value, 10) || 0;
  return (
    <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <p className="mt-1 text-xs text-[#68758a]">{note}</p>
      </div>
      <span className="text-sm font-semibold text-[#2563eb]">{value}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-[#e5eaf2]">
        <div className="h-2 rounded-full bg-[#2563eb]" style={{ width: `${amount}%` }} />
      </div>
    </div>
  );
}

function ProgressBar({ value, tone }: { value: number; tone: string }) {
  return (
    <div className="mt-3 h-2 rounded-full bg-[#e5eaf2]">
      <div className="h-2 rounded-full" style={{ width: `${value}%`, backgroundColor: tone }} />
    </div>
  );
}

function ScoreCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-5">
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-4 grid gap-2">
        {rows.map(([label, value]) => (
          <CalcLine key={label} label={label} value={value} />
        ))}
      </div>
    </div>
  );
}

function CalcLine({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-[#68758a]">{label}</span>
      <span className={strong ? "text-sm font-semibold" : "text-sm font-medium"}>{value}</span>
    </div>
  );
}

function StudentStatus({ status }: { status: string }) {
  const tone = ["Active", "Completed", "Ready"].includes(status)
    ? "bg-[#ecfdf5] text-[#047857]"
    : status === "Review"
      ? "bg-[#fff7ed] text-[#c2410c]"
      : "bg-[#eef2f7] text-[#526074]";

  return <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${tone}`}>{status}</span>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-[#68758a]">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </article>
  );
}
