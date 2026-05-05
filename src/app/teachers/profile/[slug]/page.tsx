import Link from "next/link";
import { notFound } from "next/navigation";
import { getTeacherProfile, teacherProfiles } from "@/lib/teachers";

export function generateStaticParams() {
  return teacherProfiles.map((teacher) => ({
    slug: teacher.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const teacher = getTeacherProfile(slug);

  return {
    title: teacher
      ? `${teacher.name} | Teacher Profile`
      : "Teacher Profile | SchoolSphere Admin",
  };
}

export default async function TeacherProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const teacher = getTeacherProfile(slug);

  if (!teacher) {
    notFound();
  }

  const overview = [
    ["Employee ID", teacher.employeeId],
    ["Department", teacher.department],
    ["Subject", teacher.subject],
    ["Status", teacher.status],
    ["Employment Type", teacher.employmentType],
    ["Joining Date", teacher.joiningDate],
    ["Qualification", teacher.qualification],
    ["Experience", teacher.experience],
  ];

  const operations = [
    ["Class Teacher Of", teacher.classTeacherOf],
    ["Assigned Classes", teacher.classSections.join(", ")],
    ["Weekly Periods", teacher.weeklyPeriods],
    ["Attendance", teacher.attendance],
    ["Performance", teacher.performance],
    ["Payroll", teacher.payrollStatus],
    ["Documents", teacher.documentStatus],
  ];

  const personal = [
    ["Phone", teacher.phone],
    ["Email", teacher.email],
    ["Address", teacher.address],
    ["Blood Group", teacher.bloodGroup],
    ["Emergency Contact", teacher.emergencyContact],
  ];

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/teachers" className="text-sm font-semibold text-[#2563eb]">
              Teacher Management
            </Link>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
              {teacher.name}
            </h1>
            <p className="mt-2 text-sm text-[#68758a]">
              {teacher.subject} teacher assigned to {teacher.classSections.join(", ")}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/teachers/add"
              className="flex h-10 items-center rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm"
            >
              Edit Profile
            </Link>
            <button className="h-10 rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm">
              Print Record
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          <Metric label="Attendance" value={teacher.attendance} />
          <Metric label="Performance" value={teacher.performance} />
          <Metric label="Weekly Periods" value={teacher.weeklyPeriods} />
          <Metric label="Payroll" value={teacher.payrollStatus} />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-3">
          <DetailCard title="Profile Overview" items={overview} />
          <DetailCard title="Class & Operations" items={operations} />
          <DetailCard title="Personal & Emergency" items={personal} />
        </section>

        <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Class Mapping</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {teacher.classSections.map((classSection) => (
              <div
                key={classSection}
                className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4"
              >
                <p className="text-sm font-semibold">{classSection}</p>
                <p className="mt-1 text-xs text-[#68758a]">{teacher.subject}</p>
                <p className="mt-3 text-xs font-semibold text-[#2563eb]">
                  {teacher.classTeacherOf === classSection
                    ? "Class Teacher"
                    : "Subject Teacher"}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-[#68758a]">{label}</p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
    </article>
  );
}

function DetailCard({
  title,
  items,
}: {
  title: string;
  items: string[][];
}) {
  return (
    <article className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      <dl className="mt-4 space-y-3">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-semibold uppercase text-[#68758a]">
              {label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#172033]">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
