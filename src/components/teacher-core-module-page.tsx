"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import type { TeacherCoreModule } from "@/lib/teacher-core-data";
import { getAdminWorkflow } from "@/lib/teacher-admin-workflows";
import { getAcademicWorkflow } from "@/lib/teacher-academic-workflows";
import { getHrWorkflow } from "@/lib/teacher-hr-workflows";
import { getPerformanceWorkflow } from "@/lib/teacher-performance-workflows";
import { getTeacherSlugByName } from "@/lib/teachers";

type Props = {
  module: TeacherCoreModule;
  categoryLabel?: string;
};

const workflowActions: Record<string, { label: string; href: string }> = {
  attendance: {
    label: "Mark Attendance",
    href: "/teachers/core/attendance/mark",
  },
  "class-subject-assignment": {
    label: "Assign Class",
    href: "/teachers/core/class-subject-assignment/assign",
  },
  timetable: {
    label: "Add Period",
    href: "/teachers/core/timetable/add-period",
  },
  "leave-management": {
    label: "Apply Leave",
    href: "/teachers/core/leave-management/apply",
  },
};

const attendanceDays = [
  { day: "1", weekday: "Fri", status: "Present", teacher: "Anita Sharma", classSection: "Class 10-A" },
  { day: "2", weekday: "Sat", status: "Present", teacher: "Rahul Mehta", classSection: "Class 9-B" },
  { day: "3", weekday: "Sun", status: "Holiday", teacher: "All Teachers", classSection: "All" },
  { day: "4", weekday: "Mon", status: "Late", teacher: "Rahul Mehta", classSection: "Class 9-B" },
  { day: "5", weekday: "Tue", status: "Leave", teacher: "Priya Nair", classSection: "Class 8-C" },
  { day: "6", weekday: "Wed", status: "Present", teacher: "Imran Khan", classSection: "Class 11-A" },
  { day: "7", weekday: "Thu", status: "Present", teacher: "Anita Sharma", classSection: "Class 10-A" },
  { day: "8", weekday: "Fri", status: "Present", teacher: "Rahul Mehta", classSection: "Class 9-B" },
  { day: "9", weekday: "Sat", status: "Present", teacher: "Priya Nair", classSection: "Class 8-C" },
  { day: "10", weekday: "Sun", status: "Holiday", teacher: "All Teachers", classSection: "All" },
  { day: "11", weekday: "Mon", status: "Absent", teacher: "Imran Khan", classSection: "Class 11-A" },
  { day: "12", weekday: "Tue", status: "Present", teacher: "Anita Sharma", classSection: "Class 10-A" },
];

const timetablePeriods = ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6"];

const timetableRows = [
  {
    day: "Monday",
    periods: [
      ["Anita Sharma", "Mathematics", "Class 10-A"],
      ["Rahul Mehta", "Physics Lab", "Class 9-B"],
      ["Priya Nair", "English", "Class 8-C"],
      ["Imran Khan", "Programming", "Class 11-A"],
      ["Anita Sharma", "Free", "Class 10-A"],
      ["Rahul Mehta", "Science", "Class 9-B"],
    ],
  },
  {
    day: "Tuesday",
    periods: [
      ["Rahul Mehta", "Physics", "Class 9-B"],
      ["Anita Sharma", "Mathematics", "Class 10-A"],
      ["Imran Khan", "Lab", "Class 11-A"],
      ["Priya Nair", "Literature", "Class 8-C"],
      ["Rahul Mehta", "Free", "Class 9-B"],
      ["Anita Sharma", "Remedial", "Class 10-A"],
    ],
  },
  {
    day: "Wednesday",
    periods: [
      ["Priya Nair", "Grammar", "Class 8-C"],
      ["Imran Khan", "Programming", "Class 11-A"],
      ["Anita Sharma", "Mathematics", "Class 10-A"],
      ["Rahul Mehta", "Lab Prep", "Class 9-B"],
      ["Priya Nair", "Free", "Class 8-C"],
      ["Imran Khan", "Project Review", "Class 11-A"],
    ],
  },
  {
    day: "Thursday",
    periods: [
      ["Imran Khan", "Computer Science", "Class 11-A"],
      ["Priya Nair", "English", "Class 8-C"],
      ["Rahul Mehta", "Science", "Class 9-B"],
      ["Anita Sharma", "Math Practice", "Class 10-A"],
      ["Imran Khan", "Free", "Class 11-A"],
      ["Priya Nair", "Reading", "Class 8-C"],
    ],
  },
  {
    day: "Friday",
    periods: [
      ["Anita Sharma", "Mathematics", "Class 10-A"],
      ["Rahul Mehta", "Physics", "Class 9-B"],
      ["Imran Khan", "Lab", "Class 11-A"],
      ["Priya Nair", "English", "Class 8-C"],
      ["Anita Sharma", "Board Prep", "Class 10-A"],
      ["Rahul Mehta", "Free", "Class 9-B"],
    ],
  },
];

export function TeacherCoreModulePage({
  module,
  categoryLabel = "Core Management",
}: Props) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [classSection, setClassSection] = useState("All");
  const [status, setStatus] = useState("All");

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(module.records.map((record) => record.department)))],
    [module.records],
  );

  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(module.records.map((record) => record.status)))],
    [module.records],
  );

  const classSections = useMemo(
    () => [
      "All",
      ...Array.from(new Set(module.records.map((record) => record.classSection))),
    ],
    [module.records],
  );

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return module.records.filter((record) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        Object.values(record).some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      const matchesDepartment =
        department === "All" || record.department === department;
      const matchesClassSection =
        classSection === "All" || record.classSection === classSection;
      const matchesStatus = status === "All" || record.status === status;

      return matchesQuery && matchesDepartment && matchesClassSection && matchesStatus;
    });
  }, [classSection, department, module.records, query, status]);

  const visibleTeacherNames = useMemo(
    () => new Set(filteredRecords.map((record) => record.name)),
    [filteredRecords],
  );
  const action = workflowActions[module.slug] ?? {
    label:
      getAcademicWorkflow(module.slug)?.actionLabel ??
      getHrWorkflow(module.slug)?.actionLabel ??
      getPerformanceWorkflow(module.slug)?.actionLabel ??
      getAdminWorkflow(module.slug)?.actionLabel ??
      "Add Entry",
    href:
      categoryLabel === "Academic Operations"
        ? `/teachers/academic/${module.slug}/manage`
        : categoryLabel === "HR & Payroll"
          ? `/teachers/hr/${module.slug}/manage`
          : categoryLabel === "Performance"
            ? `/teachers/performance/${module.slug}/manage`
            : categoryLabel === "Admin Controls"
              ? `/teachers/admin/${module.slug}/manage`
              : "/teachers/add",
  };
  const detailBase =
    categoryLabel === "Academic Operations"
      ? `/teachers/academic/${module.slug}`
      : categoryLabel === "HR & Payroll"
        ? `/teachers/hr/${module.slug}`
        : categoryLabel === "Performance"
          ? `/teachers/performance/${module.slug}`
          : categoryLabel === "Admin Controls"
            ? `/teachers/admin/${module.slug}`
            : "";

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <Link href="/teachers" className="text-[#2563eb] hover:text-[#1d4ed8]">
                Teacher Management
              </Link>
              <span className="text-[#9aa6b7]">/</span>
              <span className="text-[#526074]">{categoryLabel}</span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-normal sm:text-3xl">
              {module.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">
              {module.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm transition hover:bg-[#f6f7fb]">
              Export
            </button>
            <Link
              href={action.href}
              className="flex h-10 items-center rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              {action.label}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <section className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Total Records" value={String(module.records.length)} />
          <MetricCard label="Visible After Filters" value={String(filteredRecords.length)} />
          <MetricCard label="Classes" value={String(classSections.length - 1)} />
          <MetricCard label="Statuses" value={String(statuses.length - 1)} />
        </section>

        {module.slug === "attendance" ? (
          <AttendanceCalendar
            classSection={classSection}
            visibleTeacherNames={visibleTeacherNames}
          />
        ) : null}

        {module.slug === "timetable" ? (
          <TimetableGrid
            classSection={classSection}
            visibleTeacherNames={visibleTeacherNames}
          />
        ) : null}

        {categoryLabel === "Academic Operations" ? (
          <AcademicOperationsDetail
            moduleSlug={module.slug}
            records={filteredRecords}
          />
        ) : null}

        {categoryLabel === "HR & Payroll" ? (
          <>
            <RoleSwitcher />
            <HrPayrollDetail moduleSlug={module.slug} records={filteredRecords} />
          </>
        ) : null}

        {categoryLabel === "Performance" ? (
          <PerformanceDetail moduleSlug={module.slug} records={filteredRecords} />
        ) : null}

        {categoryLabel === "Admin Controls" ? (
          <AdminControlsDetail moduleSlug={module.slug} records={filteredRecords} />
        ) : null}

        <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1fr_190px_190px_190px]">
            <label className="block">
              <span className="text-xs font-semibold uppercase text-[#68758a]">
                Search
              </span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search teacher, owner, status, or detail"
                className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]"
              />
            </label>
            <FilterSelect
              label="Department"
              value={department}
              options={departments}
              onChange={setDepartment}
            />
            <FilterSelect
              label="Class / Section"
              value={classSection}
              options={classSections}
              onChange={setClassSection}
            />
            <FilterSelect
              label="Status"
              value={status}
              options={statuses}
              onChange={setStatus}
            />
          </div>

          <div className="mt-5 overflow-x-auto rounded-md border border-[#dfe4ee]">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead className="bg-[#eef2f7] text-xs uppercase text-[#526074]">
                <tr>
                  <th className="px-4 py-3 font-semibold">ID</th>
                  <th className="px-4 py-3 font-semibold">Teacher</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Class / Section</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">{module.primaryLabel}</th>
                  <th className="px-4 py-3 font-semibold">{module.secondaryLabel}</th>
                  <th className="px-4 py-3 font-semibold">Owner</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">{module.scoreLabel}</th>
                  {detailBase ? (
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dfe4ee] bg-white">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-[#fbfcfe]">
                    <td className="px-4 py-4 font-semibold text-[#526074]">
                      {record.id}
                    </td>
                    <td className="px-4 py-4 font-semibold">
                      <TeacherNameLink name={record.name} />
                    </td>
                    <td className="px-4 py-4 text-[#526074]">{record.department}</td>
                    <td className="px-4 py-4 font-semibold text-[#172033]">
                      {record.classSection}
                    </td>
                    <td className="px-4 py-4">
                      <StatusPill status={record.status} />
                    </td>
                    <td className="px-4 py-4 text-[#526074]">{record.primary}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.secondary}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.owner}</td>
                    <td className="px-4 py-4 text-[#526074]">{record.date}</td>
                    <td className="px-4 py-4 font-semibold text-[#2563eb]">
                      {record.score}
                    </td>
                    {detailBase ? (
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`${detailBase}/records/${record.id}`}
                            className="rounded-md bg-[#eff6ff] px-2.5 py-1 text-xs font-semibold text-[#2563eb]"
                          >
                            View
                          </Link>
                          <Link
                            href={`${detailBase}/manage`}
                            className="rounded-md bg-[#f1f5f9] px-2.5 py-1 text-xs font-semibold text-[#526074]"
                          >
                            Edit
                          </Link>
                          <button className="rounded-md bg-[#ecfdf5] px-2.5 py-1 text-xs font-semibold text-[#047857]">
                            Print
                          </button>
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredRecords.length === 0 ? (
              <div className="bg-white px-4 py-10 text-center text-sm font-medium text-[#68758a]">
                No records match the selected filters.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function AttendanceCalendar({
  classSection,
  visibleTeacherNames,
}: {
  classSection: string;
  visibleTeacherNames: Set<string>;
}) {
  const visibleDays = attendanceDays.filter((day) => {
    const matchesClass =
      classSection === "All" ||
      day.classSection === classSection ||
      day.classSection === "All";
    const matchesTeacher =
      day.teacher === "All Teachers" || visibleTeacherNames.has(day.teacher);

    return matchesClass && matchesTeacher;
  });

  const presentCount = visibleDays.filter((day) => day.status === "Present").length;
  const issueCount = visibleDays.filter((day) =>
    ["Late", "Leave", "Absent"].includes(day.status),
  ).length;

  return (
    <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">May 2026 Attendance Calendar</h2>
          <p className="mt-1 text-sm text-[#68758a]">
            Month view for teacher attendance, late marks, leave, and holidays.
          </p>
        </div>
        <div className="flex gap-2 text-xs font-semibold">
          <span className="rounded-md bg-[#ecfdf5] px-2.5 py-1 text-[#047857]">
            Present {presentCount}
          </span>
          <span className="rounded-md bg-[#fff7ed] px-2.5 py-1 text-[#c2410c]">
            Issues {issueCount}
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        {visibleDays.map((day) => (
          <article
            key={`${day.day}-${day.teacher}`}
            className="min-h-28 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">{day.day}</span>
              <span className="text-xs font-medium text-[#68758a]">{day.weekday}</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-[#172033]">{day.teacher}</p>
            <p className="mt-1 text-xs text-[#68758a]">{day.classSection}</p>
            <StatusBadge status={day.status} />
          </article>
        ))}
      </div>
    </section>
  );
}

function TimetableGrid({
  classSection,
  visibleTeacherNames,
}: {
  classSection: string;
  visibleTeacherNames: Set<string>;
}) {
  return (
    <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Weekly Timetable Grid</h2>
          <p className="mt-1 text-sm text-[#68758a]">
            Day and period view with teacher, subject, class, and free periods.
          </p>
        </div>
        <span className="w-fit rounded-md bg-[#eef2f7] px-2.5 py-1 text-xs font-semibold text-[#526074]">
          {timetableRows.length} school days
        </span>
      </div>

      <div className="mt-5 overflow-x-auto rounded-md border border-[#dfe4ee]">
        <table className="w-full min-w-[980px] border-collapse text-left text-sm">
          <thead className="bg-[#eef2f7] text-xs uppercase text-[#526074]">
            <tr>
              <th className="w-28 px-4 py-3 font-semibold">Day</th>
              {timetablePeriods.map((period) => (
                <th key={period} className="px-4 py-3 font-semibold">
                  {period}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dfe4ee] bg-white">
            {timetableRows.map((row) => (
              <tr key={row.day}>
                <td className="px-4 py-4 font-semibold">{row.day}</td>
                {row.periods.map(([teacher, subject, assignedClass], index) => {
                  const isVisibleTeacher = visibleTeacherNames.has(teacher);
                  const isVisibleClass =
                    classSection === "All" || assignedClass === classSection;
                  const isHighlighted = isVisibleTeacher && isVisibleClass;

                  return (
                    <td key={`${row.day}-${index}`} className="px-3 py-3 align-top">
                      <div
                        className={`min-h-24 rounded-md border p-3 ${
                          isHighlighted
                            ? "border-[#2563eb] bg-[#eff6ff]"
                            : "border-[#dfe4ee] bg-[#fbfcfe] opacity-45"
                        }`}
                      >
                        <p className="text-sm font-semibold text-[#172033]">
                          {subject}
                        </p>
                        <p className="mt-1 text-xs text-[#526074]">{teacher}</p>
                        <p className="mt-2 text-xs font-semibold text-[#2563eb]">
                          {assignedClass}
                        </p>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "Present"
      ? "bg-[#ecfdf5] text-[#047857]"
      : status === "Holiday"
        ? "bg-[#eef2f7] text-[#526074]"
        : "bg-[#fff7ed] text-[#c2410c]";

  return (
    <span className={`mt-3 inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${tone}`}>
      {status}
    </span>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone = getStatusTone(status);

  return (
    <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${tone}`}>
      {status}
    </span>
  );
}

function getStatusTone(status: string) {
  if (["Paid", "Active", "Approved", "Completed", "Clear", "Archived", "Issued"].includes(status)) {
    return "bg-[#ecfdf5] text-[#047857]";
  }

  if (["Hold", "Expiring", "Pending", "Review", "Return Due", "Notice", "Draft"].includes(status)) {
    return "bg-[#fff7ed] text-[#c2410c]";
  }

  if (["Rejected", "Not Eligible", "Blocked"].includes(status)) {
    return "bg-[#fef2f2] text-[#b91c1c]";
  }

  return "bg-[#eef2f7] text-[#526074]";
}

function AcademicOperationsDetail({
  moduleSlug,
  records,
}: {
  moduleSlug: string;
  records: TeacherCoreModule["records"];
}) {
  if (moduleSlug === "workload-management") {
    return (
      <AcademicPanel
        title="Workload Balance Report"
        description="Teaching periods, extra duties, free periods, overload risk, and department balance."
        sideTitle="Workload Controls"
        sideItems={[
          "Adjust workload action",
          "Conflict check by day and period",
          "Department workload report",
          "Export workload report",
        ]}
      >
        <div className="space-y-3">
          {records.map((record) => (
            <ProgressRow
              key={record.id}
              label={`${record.name} - ${record.classSection}`}
              value={record.score}
              note={`${record.primary} / ${record.secondary}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "substitution-management") {
    return (
      <AcademicPanel
        title="Today Substitution Board"
        description="Absent teacher, suggested substitute, period, reason, approval status, and notification readiness."
        sideTitle="Auto Suggestion Rules"
        sideItems={[
          "Free period match",
          "Subject or department match",
          "Lowest workload first",
          "Notify substitute teacher",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.primary}
              value={record.secondary}
              note={`${record.name} / ${record.classSection} / ${record.status}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "class-teacher-management") {
    return (
      <AcademicPanel
        title="Class Teacher Map"
        description="Class-section ownership, student count, attendance follow-up, parent communication, and responsibility transfer."
        sideTitle="Validation"
        sideItems={[
          "One class teacher per section",
          "Transfer responsibility before replacement",
          "Track parent meeting count",
          "Measure class teacher workload impact",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.classSection}
              value={record.name}
              note={`${record.score} students / ${record.secondary}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "exam-duty-assignment") {
    return (
      <AcademicPanel
        title="Exam Duty Calendar"
        description="Exam dates, reporting time, invigilation, paper checking, room duty, and duty load balance."
        sideTitle="Exam Reports"
        sideItems={[
          "Room-wise duty chart",
          "Teacher duty load balance",
          "Conflict with timetable and leave",
          "Print exam duty slip",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.date}
              value={record.primary}
              note={`${record.name} / ${record.secondary} / ${record.score} slots`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "lesson-planning") {
    return (
      <AcademicPanel
        title="Weekly Lesson Board"
        description="Chapter, topic, objective, teaching method, resources, homework, assessment, and approval status."
        sideTitle="Lesson Workflow"
        sideItems={[
          "Draft to submitted to approved",
          "Revision required remarks",
          "Plan vs actual teaching",
          "Printable lesson plan",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.primary}
              value={record.secondary}
              note={`${record.name} / ${record.classSection} / ${record.score} coverage`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "syllabus-tracking") {
    return (
      <AcademicPanel
        title="Syllabus Progress Tracker"
        description="Subject completion percentage, pending chapters, revision status, target dates, and delay alerts."
        sideTitle="Progress Alerts"
        sideItems={[
          "Class behind schedule",
          "Compare different sections",
          "Revision tracking",
          "Syllabus completion report",
        ]}
      >
        <div className="space-y-3">
          {records.map((record) => (
            <ProgressRow
              key={record.id}
              label={`${record.classSection} ${record.primary}`}
              value={record.score}
              note={`${record.name} / ${record.secondary}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "parent-meeting-records") {
    return (
      <AcademicPanel
        title="PTM Calendar & Follow-up Board"
        description="Meeting schedule, parent attendance, teacher remarks, parent concerns, follow-ups, and next meeting dates."
        sideTitle="Follow-up Tracking"
        sideItems={[
          "Pending follow-up alerts",
          "Class-wise PTM report",
          "Student discussion history",
          "Next meeting scheduling",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.date}
              value={record.primary}
              note={`${record.classSection} / ${record.secondary} / ${record.score} follow-ups`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "communication") {
    return (
      <AcademicPanel
        title="Message Composer & Delivery Log"
        description="Audience, channel, templates, attachments, scheduled messages, delivery status, read count, and failed retry."
        sideTitle="Delivery Reports"
        sideItems={[
          "Sent, delivered, read, failed counts",
          "Retry failed messages",
          "Class communication history",
          "Templates and attachments",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.primary}
              value={record.secondary}
              note={`${record.classSection} / ${record.status} / ${record.score} recipients`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  return null;
}

function HrPayrollDetail({
  moduleSlug,
  records,
}: {
  moduleSlug: string;
  records: TeacherCoreModule["records"];
}) {
  if (moduleSlug === "payroll") {
    return (
      <>
        <AcademicPanel
          title="Salary Cycle Dashboard"
          description="Monthly payroll cycle, gross pay, net pay, deductions, payment status, approvals, and payslip preview."
          sideTitle="Payroll Controls"
          sideItems={[
            "Attendance and leave impact",
            "Payslip generation",
            "Bank payment status",
            "Payroll approval report",
          ]}
        >
          <PayrollCalculation records={records} />
        </AcademicPanel>
        <PayslipPreview />
      </>
    );
  }

  if (moduleSlug === "contract-management") {
    return (
      <AcademicPanel
        title="Expiring Contract Tracker"
        description="Contract types, start and end dates, renewal reminders, probation, confirmation, and document status."
        sideTitle="Contract Checks"
        sideItems={[
          "Renewal reminder",
          "Probation review",
          "Signed document upload",
          "Expiring contracts report",
        ]}
      >
        <ContractTimeline records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "promotion-increment-history") {
    return (
      <AcademicPanel
        title="Salary Revision Timeline"
        description="Designation changes, increment percentage, revised salary, performance rating, approval, and letter status."
        sideTitle="Revision Reports"
        sideItems={[
          "Pending increments",
          "Year-wise promotion timeline",
          "Salary revision history",
          "Promotion letter print",
        ]}
      >
        <div className="space-y-3">
          {records.map((record) => (
            <ProgressRow
              key={record.id}
              label={`${record.name} - ${record.primary}`}
              value={record.score}
              note={record.secondary}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "training-development") {
    return (
      <AcademicPanel
        title="Training Calendar & Skill Matrix"
        description="Upcoming training, completed certifications, feedback, training cost, trainer, and development goals."
        sideTitle="Training Controls"
        sideItems={[
          "Mandatory training tracker",
          "Certificate upload",
          "Training feedback score",
          "Skill upgrade plan",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.date}
              value={record.primary}
              note={`${record.name} / ${record.secondary} / ${record.score}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "background-verification") {
    return (
      <AcademicPanel
        title="Verification Checklist & Risk Board"
        description="Police, employment, education, reference, address, identity, document checks, due dates, and risk flags."
        sideTitle="Risk Controls"
        sideItems={[
          "Pending verification alerts",
          "Risk-level flagging",
          "Verification report upload",
          "Clearance before confirmation",
        ]}
      >
        <DocumentUploadMock
          title="Verification Documents"
          items={["Police report", "Education proof", "Employment check", "Reference notes"]}
        />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "asset-allocation") {
    return (
      <AcademicPanel
        title="Asset Allocation Board"
        description="Assigned assets, condition, issue date, return due date, maintenance, value, and exit clearance link."
        sideTitle="Asset Reports"
        sideItems={[
          "Damage or lost report",
          "Maintenance status",
          "Asset handover form",
          "Exit clearance link",
        ]}
      >
        <DocumentUploadMock
          title="Asset Handover Files"
          items={["Issue form", "Condition photo", "Maintenance report", "Return receipt"]}
        />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "exit-resignation") {
    return (
      <AcademicPanel
        title="Clearance & Final Settlement Tracker"
        description="Resignation, notice period, last working day, exit interview, clearance, asset return, settlement, and letters."
        sideTitle="Exit Checklist"
        sideItems={[
          "Asset return",
          "Document handover",
          "Payroll hold or release",
          "Experience and relieving letters",
        ]}
      >
        <ExitClearanceChecklist records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "former-staff-records") {
    return (
      <AcademicPanel
        title="Former Staff Directory"
        description="Employment history, last salary, reason for exit, rehire eligibility, references, settlements, and archived documents."
        sideTitle="Archive Controls"
        sideItems={[
          "Rehire eligibility",
          "Reference request records",
          "Settlement history",
          "Former staff document archive",
        ]}
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <MiniCard
              key={record.id}
              title={record.score}
              value={record.name}
              note={`${record.primary} / ${record.secondary}`}
            />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  return null;
}

function PerformanceDetail({
  moduleSlug,
  records,
}: {
  moduleSlug: string;
  records: TeacherCoreModule["records"];
}) {
  if (moduleSlug === "performance-management") {
    return (
      <AcademicPanel
        title="Performance Scorecard"
        description="Goals, KPIs, teaching quality, student outcomes, professional conduct, review cycle, and improvement plan."
        sideTitle="Review Controls"
        sideItems={[
          "Goal and KPI tracking",
          "Student outcome review",
          "Improvement plan",
          "Appraisal report export",
        ]}
      >
        <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {records.map((record) => (
              <ProgressRow
                key={record.id}
                label={`${record.name} - ${record.primary}`}
                value={`${Math.round(Number.parseFloat(record.score) * 20)}%`}
                note={`${record.secondary} / Rating ${record.score}`}
              />
            ))}
          </div>
          <RadarScoreCard />
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "teacher-feedback") {
    return (
      <AcademicPanel
        title="Feedback Sentiment Board"
        description="Student, parent, peer, coordinator, and principal feedback with score, sentiment, theme, and action items."
        sideTitle="Feedback Actions"
        sideItems={[
          "Collect multi-source feedback",
          "Flag concern sentiment",
          "Create action item",
          "Push to performance review",
        ]}
      >
        <FeedbackSentiment records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "observation-inspection") {
    return (
      <AcademicPanel
        title="Observation Checklist"
        description="Classroom observation, lab inspection, teaching method, engagement, compliance, findings, and follow-up actions."
        sideTitle="Inspection Controls"
        sideItems={[
          "Teaching method score",
          "Class engagement score",
          "Compliance checklist",
          "Follow-up verification",
        ]}
      >
        <ObservationChecklist records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "awards-achievements") {
    return (
      <AcademicPanel
        title="Recognition Wall"
        description="Awards, nominations, certificates, contributions, recognition level, evidence, and profile history."
        sideTitle="Recognition Controls"
        sideItems={[
          "Verify evidence",
          "Approve recognition",
          "Add to teacher profile",
          "Use in appraisal history",
        ]}
      >
        <AwardCertificatePreview records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "disciplinary-remarks") {
    return (
      <AcademicPanel
        title="Remarks & Resolution Board"
        description="Warnings, complaints, appreciation notes, internal remarks, priority, follow-up owner, and closure status."
        sideTitle="Resolution Controls"
        sideItems={[
          "Priority tracking",
          "Follow-up owner",
          "Closure note",
          "Access-controlled later",
        ]}
      >
        <ConfidentialRemarks records={records} />
      </AcademicPanel>
    );
  }

  return null;
}

function AdminControlsDetail({
  moduleSlug,
  records,
}: {
  moduleSlug: string;
  records: TeacherCoreModule["records"];
}) {
  if (moduleSlug === "login-permissions") {
    return (
      <AcademicPanel
        title="Access Matrix"
        description="Teacher portal roles, permission scope, MFA, account state, security checks, and sensitive access review."
        sideTitle="Security Controls"
        sideItems={["Least-privilege access", "MFA enforcement", "Password reset", "Access audit export"]}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <MiniCard key={record.id} title={record.score} value={`${record.name} - ${record.primary}`} note={`${record.secondary} / ${record.status}`} />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "task-management") {
    return (
      <AcademicPanel
        title="Task Kanban Board"
        description="Open, in-progress, completed, and overdue teacher tasks with priority, owner, reminders, and due dates."
        sideTitle="Task Controls"
        sideItems={["Priority tracking", "Overdue alerts", "Owner assignment", "Completion notes"]}
      >
        <div className="grid gap-3 md:grid-cols-3">
          {["Open", "In Progress", "Completed"].map((status) => (
            <div key={status} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
              <h3 className="text-sm font-semibold">{status}</h3>
              <div className="mt-3 space-y-2">
                {records
                  .filter((record) => record.status === status)
                  .map((record) => (
                    <MiniCard key={record.id} title={record.score} value={record.primary} note={`${record.name} / ${record.secondary}`} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </AcademicPanel>
    );
  }

  if (moduleSlug === "complaints-grievance") {
    return (
      <AcademicPanel
        title="Grievance Resolution Board"
        description="Complaint category, issue summary, priority, owner, escalation state, resolution notes, and closure status."
        sideTitle="Resolution Controls"
        sideItems={["Category routing", "Escalation tracking", "SLA priority", "Closure documentation"]}
      >
        <ConfidentialRemarks records={records} />
      </AcademicPanel>
    );
  }

  if (moduleSlug === "reports") {
    return (
      <AcademicPanel
        title="Report Builder Dashboard"
        description="Teacher profile, academic, payroll, performance, attendance, audit, and management reports with export formats."
        sideTitle="Report Controls"
        sideItems={["PDF, Excel, CSV exports", "Date range filters", "Audit trail inclusion", "Scheduled delivery"]}
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <MiniCard key={record.id} title={record.score} value={record.primary} note={`${record.secondary} / ${record.status}`} />
          ))}
        </div>
      </AcademicPanel>
    );
  }

  return null;
}

function ObservationChecklist({
  records,
}: {
  records: TeacherCoreModule["records"];
}) {
  const checks = ["Lesson objective", "Student engagement", "Classroom control", "Assessment method", "Follow-up action"];
  const rubric = [
    ["Preparation", "Excellent"],
    ["Delivery", "Good"],
    ["Engagement", "Excellent"],
    ["Assessment", "Review"],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
      <div className="grid gap-3 md:grid-cols-2">
        {records.map((record) => (
          <MiniCard
            key={record.id}
            title={record.primary}
            value={record.name}
            note={`${record.secondary} / ${record.score}`}
          />
        ))}
      </div>
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
        <h3 className="text-sm font-semibold">Inspection Checklist</h3>
        <div className="mt-4 space-y-2">
          {checks.map((check, index) => (
            <div key={check} className="flex items-center justify-between rounded-md bg-white p-3">
              <span className="text-xs font-semibold">{check}</span>
              <StatusPill status={index < 3 ? "Completed" : "Pending"} />
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-md border border-[#dfe4ee] bg-white p-3">
          <h4 className="text-xs font-semibold uppercase text-[#68758a]">
            Rubric
          </h4>
          <div className="mt-3 space-y-2">
            {rubric.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium">{label}</span>
                <StatusPill status={value} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RadarScoreCard() {
  const areas = [
    ["Teaching", "92%"],
    ["Results", "88%"],
    ["Conduct", "95%"],
    ["Planning", "84%"],
    ["Feedback", "90%"],
  ];

  return (
    <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <h3 className="text-sm font-semibold">Competency Radar</h3>
      <div className="mt-4 grid aspect-square place-items-center rounded-full border border-[#ccd5e2] bg-white">
        <div className="grid h-40 w-40 place-items-center rounded-full border border-[#93c5fd] bg-[#eff6ff]">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-[#2563eb] text-center text-white">
            <span className="text-xl font-semibold">4.7</span>
            <span className="text-xs">overall</span>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {areas.map(([label, value]) => (
          <ProgressRow key={label} label={label} value={value} note="Competency score" />
        ))}
      </div>
    </div>
  );
}

function FeedbackSentiment({ records }: { records: TeacherCoreModule["records"] }) {
  const sentiments = [
    ["Positive", "72%", "bg-[#059669]"],
    ["Neutral", "18%", "bg-[#2563eb]"],
    ["Review", "10%", "bg-[#d97706]"],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <div className="grid gap-3 md:grid-cols-2">
        {records.map((record) => (
          <MiniCard
            key={record.id}
            title={record.primary}
            value={record.name}
            note={`${record.secondary} / ${record.status} / ${record.score}`}
          />
        ))}
      </div>
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
        <h3 className="text-sm font-semibold">Sentiment Chart</h3>
        <div className="mt-4 space-y-3">
          {sentiments.map(([label, value, color]) => (
            <div key={label}>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{label}</span>
                <span>{value}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-[#e5eaf2]">
                <div className={`h-2 rounded-full ${color}`} style={{ width: value }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AwardCertificatePreview({
  records,
}: {
  records: TeacherCoreModule["records"];
}) {
  const firstRecord = records[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-3 md:grid-cols-2">
        {records.map((record) => (
          <MiniCard
            key={record.id}
            title={record.score}
            value={record.primary}
            note={`${record.name} / ${record.secondary}`}
          />
        ))}
      </div>
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-5 text-center">
        <p className="text-xs font-semibold uppercase text-[#68758a]">
          Certificate Preview
        </p>
        <div className="mt-4 rounded-md border-2 border-[#d97706] bg-white p-5">
          <p className="text-lg font-semibold">Certificate of Excellence</p>
          <p className="mt-4 text-sm text-[#68758a]">Presented to</p>
          <p className="mt-1 text-xl font-semibold">
            {firstRecord?.name ?? "Teacher"}
          </p>
          <p className="mt-3 text-sm text-[#526074]">
            {firstRecord?.primary ?? "Achievement"}
          </p>
        </div>
      </div>
    </div>
  );
}

function ConfidentialRemarks({
  records,
}: {
  records: TeacherCoreModule["records"];
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {records.map((record) => (
        <article
          key={record.id}
          className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase text-[#68758a]">
              Confidential
            </p>
            <span className="rounded-md bg-[#fef2f2] px-2.5 py-1 text-xs font-semibold text-[#b91c1c]">
              Restricted
            </span>
          </div>
          <p className="mt-3 text-sm font-semibold">
            {record.primary} - {record.name}
          </p>
          <p className="mt-2 text-xs leading-5 text-[#526074]">
            {record.secondary} / Priority {record.score} / {record.status}
          </p>
        </article>
      ))}
    </div>
  );
}

function RoleSwitcher() {
  return (
    <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Role View</h2>
          <p className="mt-1 text-xs text-[#68758a]">
            Demo perspective switcher for HR, Principal, and Finance controls.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["HR", "Principal", "Finance"].map((role, index) => (
            <button
              key={role}
              className={`h-9 rounded-md px-3 text-xs font-semibold ${
                index === 0
                  ? "bg-[#172033] text-white"
                  : "border border-[#ccd5e2] bg-white text-[#526074]"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function AcademicPanel({
  title,
  description,
  sideTitle,
  sideItems,
  children,
}: {
  title: string;
  description: string;
  sideTitle: string;
  sideItems: string[];
  children: ReactNode;
}) {
  return (
    <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#68758a]">{description}</p>
        <div className="mt-5">{children}</div>
        <ReportPreview />
      </div>
      <aside className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
        <h2 className="text-lg font-semibold">{sideTitle}</h2>
        <ul className="mt-4 space-y-3">
          {sideItems.map((item) => (
            <li key={item} className="text-sm leading-6 text-[#dbe3ef]">
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function ReportPreview() {
  return (
    <div className="mt-5 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold">Report Preview</h3>
          <p className="mt-1 text-xs leading-5 text-[#68758a]">
            Demo export with filtered records, approval status, owner, date,
            class, teacher, and operational notes.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="h-9 rounded-md border border-[#ccd5e2] bg-white px-3 text-xs font-semibold">
            PDF
          </button>
          <button className="h-9 rounded-md border border-[#ccd5e2] bg-white px-3 text-xs font-semibold">
            Excel
          </button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border border-[#dfe4ee] bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="bg-[#eef2f7] uppercase text-[#526074]">
            <tr>
              <th className="px-3 py-2 font-semibold">Report</th>
              <th className="px-3 py-2 font-semibold">Rows</th>
              <th className="px-3 py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[#dfe4ee]">
              <td className="px-3 py-2 font-medium">Filtered summary</td>
              <td className="px-3 py-2 text-[#526074]">Current view</td>
              <td className="px-3 py-2 text-[#047857]">Ready</td>
            </tr>
            <tr className="border-t border-[#dfe4ee]">
              <td className="px-3 py-2 font-medium">Approval log</td>
              <td className="px-3 py-2 text-[#526074]">Audit trail</td>
              <td className="px-3 py-2 text-[#047857]">Ready</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PayrollCalculation({ records }: { records: TeacherCoreModule["records"] }) {
  const firstRecord = records[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
      <div className="grid gap-3 md:grid-cols-2">
        {records.map((record) => (
          <MiniCard
            key={record.id}
            title={record.name}
            value={`${record.primary} / ${record.secondary}`}
            note={`${record.status} / ${record.score} cycle`}
          />
        ))}
      </div>
      <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
        <h3 className="text-sm font-semibold">Calculation Preview</h3>
        <div className="mt-4 space-y-3 text-sm">
          <CalcLine label="Basic Salary" value="INR 68,000" />
          <CalcLine label="Allowances" value="INR 24,000" />
          <CalcLine label="Deductions" value="INR 10,600" />
          <div className="border-t border-[#dfe4ee] pt-3">
            <CalcLine label="Net Salary" value={firstRecord?.secondary ?? "INR 0"} strong />
          </div>
        </div>
      </div>
    </div>
  );
}

function PayslipPreview() {
  return (
    <section className="mt-6 rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Payslip Preview</h2>
          <p className="mt-1 text-sm text-[#68758a]">
            Printable demo payslip with earnings, deductions, net salary, month,
            bank mode, and approval status.
          </p>
        </div>
        <button className="h-10 rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white">
          Print Payslip
        </button>
      </div>
      <div className="mt-5 rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
          <div>
            <p className="text-xl font-semibold">SchoolSphere Public School</p>
            <p className="mt-1 text-sm text-[#68758a]">Payslip for May 2026</p>
          </div>
          <StatusPill status="Paid" />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <CalcLine label="Teacher" value="Anita Sharma" />
          <CalcLine label="Employee ID" value="TCH-1001" />
          <CalcLine label="Gross Salary" value="INR 92,000" />
          <CalcLine label="Net Salary" value="INR 81,400" strong />
        </div>
      </div>
    </section>
  );
}

function ContractTimeline({ records }: { records: TeacherCoreModule["records"] }) {
  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.id} className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold">{record.name}</p>
              <p className="mt-1 text-xs text-[#68758a]">{record.secondary}</p>
            </div>
            <StatusPill status={record.status} />
          </div>
          <div className="mt-3 h-2 rounded-full bg-[#e5eaf2]">
            <div className="h-2 rounded-full bg-[#d97706]" style={{ width: "68%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ExitClearanceChecklist({ records }: { records: TeacherCoreModule["records"] }) {
  const activeRecord = records[0];
  const checks = ["Library clearance", "Asset return", "Accounts settlement", "Document handover", "Experience letter"];

  return (
    <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <h3 className="text-sm font-semibold">
        Clearance Checklist {activeRecord ? `- ${activeRecord.name}` : ""}
      </h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {checks.map((check, index) => (
          <div key={check} className="flex items-center justify-between rounded-md bg-white p-3">
            <span className="text-sm font-medium">{check}</span>
            <StatusPill status={index < 2 ? "Completed" : "Pending"} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DocumentUploadMock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((item, index) => (
          <div key={item} className="rounded-md border border-dashed border-[#ccd5e2] bg-white p-4">
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-1 text-xs text-[#68758a]">
              {index % 2 === 0 ? "Uploaded and verified" : "Upload pending"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalcLine({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-[#68758a]">{label}</span>
      <span className={strong ? "text-sm font-semibold" : "text-sm font-medium"}>
        {value}
      </span>
    </div>
  );
}

function MiniCard({
  title,
  value,
  note,
}: {
  title: string;
  value: string;
  note: string;
}) {
  return (
    <article className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <p className="text-xs font-semibold uppercase text-[#68758a]">{title}</p>
      <p className="mt-2 text-sm font-semibold text-[#172033]">{value}</p>
      <p className="mt-2 text-xs leading-5 text-[#526074]">{note}</p>
    </article>
  );
}

function ProgressRow({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  const amount = Number.parseInt(value, 10) || 0;

  return (
    <article className="rounded-md border border-[#dfe4ee] bg-[#fbfcfe] p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold">{label}</p>
          <p className="mt-1 text-xs text-[#68758a]">{note}</p>
        </div>
        <span className="text-sm font-semibold text-[#2563eb]">{value}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-[#e5eaf2]">
        <div
          className="h-2 rounded-full bg-[#2563eb]"
          style={{ width: `${Math.min(amount, 100)}%` }}
        />
      </div>
    </article>
  );
}

function TeacherNameLink({ name }: { name: string }) {
  const slug = getTeacherSlugByName(name);

  if (!slug) {
    return <span>{name}</span>;
  }

  return (
    <Link
      href={`/teachers/profile/${slug}`}
      className="text-[#2563eb] hover:text-[#1d4ed8]"
    >
      {name}
    </Link>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-[#68758a]">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </article>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase text-[#68758a]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
