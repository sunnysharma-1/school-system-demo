import Link from "next/link";

const inputGroups = [
  {
    title: "Personal Details",
    fields: ["Full Name", "Employee ID", "Phone Number", "Email Address", "Home Address"],
  },
  {
    title: "Academic Assignment",
    fields: ["Department", "Subject", "Assigned Classes", "Class Teacher Of", "Weekly Periods"],
  },
  {
    title: "Employment Details",
    fields: ["Employment Type", "Joining Date", "Qualification", "Experience", "Payroll Status"],
  },
  {
    title: "Health & Documents",
    fields: ["Blood Group", "Emergency Contact", "Document Status", "ID Proof", "Certificates"],
  },
];

export const metadata = {
  title: "Add Teacher | SchoolSphere Admin",
};

export default function AddTeacherPage() {
  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <Link href="/teachers" className="text-sm font-semibold text-[#2563eb]">
            Teacher Management
          </Link>
          <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">Add Teacher</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">
            Create a complete teacher record with profile, class assignment,
            employment, health, emergency, payroll, and document details.
          </p>
        </div>
      </header>

      <form className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <section className="space-y-6">
            {inputGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm"
              >
                <h2 className="text-lg font-semibold">{group.title}</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {group.fields.map((field) => (
                    <label key={field} className="block">
                      <span className="text-xs font-semibold uppercase text-[#68758a]">
                        {field}
                      </span>
                      <input
                        placeholder={field}
                        className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <aside className="space-y-6">
            <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold">Record Status</h2>
              <div className="mt-4 space-y-4">
                <label className="block">
                  <span className="text-xs font-semibold uppercase text-[#68758a]">
                    Status
                  </span>
                  <select className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]">
                    <option>Draft</option>
                    <option>Submitted</option>
                    <option>Approved</option>
                    <option>Active</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase text-[#68758a]">
                    Owner
                  </span>
                  <select className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]">
                    <option>HR Desk</option>
                    <option>Principal Office</option>
                    <option>Academic Coordinator</option>
                  </select>
                </label>
              </div>
            </section>

            <section className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
              <h2 className="text-lg font-semibold">Next Actions</h2>
              <div className="mt-4 space-y-2 text-sm text-[#dbe3ef]">
                <p>1. Save teacher profile.</p>
                <p>2. Assign class and subject.</p>
                <p>3. Upload documents.</p>
                <p>4. Confirm payroll and timetable.</p>
              </div>
            </section>

            <div className="flex gap-2">
              <Link
                href="/teachers"
                className="flex h-10 flex-1 items-center justify-center rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm"
              >
                Cancel
              </Link>
              <button className="h-10 flex-1 rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm">
                Save
              </button>
            </div>
          </aside>
        </div>
      </form>
    </main>
  );
}
