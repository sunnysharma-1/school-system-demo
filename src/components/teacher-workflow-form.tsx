"use client";

import Link from "next/link";
import { useState } from "react";

type Field =
  | {
      label: string;
      type?: "text" | "date" | "time" | "number" | "textarea";
      placeholder?: string;
    }
  | {
      label: string;
      type: "select";
      options: string[];
    };

type Props = {
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  submitLabel: string;
  sections: {
    title: string;
    fields: Field[];
  }[];
  checklist: string[];
};

export function TeacherWorkflowForm({
  title,
  description,
  backHref,
  backLabel,
  submitLabel,
  sections,
  checklist,
}: Props) {
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#172033]">
      <header className="border-b border-[#dfe4ee] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <Link href={backHref} className="text-sm font-semibold text-[#2563eb]">
            {backLabel}
          </Link>
          <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68758a]">
            {description}
          </p>
        </div>
      </header>

      <form
        className="mx-auto max-w-7xl px-5 py-6 sm:px-8"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        {saved ? (
          <div className="mb-6 rounded-lg border border-[#bbf7d0] bg-[#ecfdf5] p-4 text-sm font-semibold text-[#047857] shadow-sm">
            Saved successfully. This is demo-mode data; backend storage will be connected later.
          </div>
        ) : null}
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <section className="space-y-6">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm"
              >
                <h2 className="text-lg font-semibold">{section.title}</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {section.fields.map((field) => (
                    <FormField key={field.label} field={field} />
                  ))}
                </div>
              </article>
            ))}
          </section>

          <aside className="space-y-6">
            <section className="rounded-lg border border-[#dfe4ee] bg-[#172033] p-5 text-white shadow-sm">
              <h2 className="text-lg font-semibold">Workflow Checks</h2>
              <ol className="mt-4 space-y-3">
                {checklist.map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-[#172033]">
                      {index + 1}
                    </span>
                    <span className="text-[#dbe3ef]">{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-lg border border-[#dfe4ee] bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold">Record State</h2>
              <label className="mt-4 block">
                <span className="text-xs font-semibold uppercase text-[#68758a]">
                  Owner
                </span>
                <select className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]">
                  <option>HR Desk</option>
                  <option>Principal Office</option>
                  <option>Academic Coordinator</option>
                  <option>Timetable Desk</option>
                  <option>Attendance Desk</option>
                </select>
              </label>
            </section>

            <div className="flex gap-2">
              <Link
                href={backHref}
                className="flex h-10 flex-1 items-center justify-center rounded-md border border-[#ccd5e2] bg-white px-4 text-sm font-medium shadow-sm"
              >
                Cancel
              </Link>
              <button className="h-10 flex-1 rounded-md bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm">
                {submitLabel}
              </button>
            </div>
          </aside>
        </div>
      </form>
    </main>
  );
}

function FormField({ field }: { field: Field }) {
  return (
    <label className={field.type === "textarea" ? "block md:col-span-2" : "block"}>
      <span className="text-xs font-semibold uppercase text-[#68758a]">
        {field.label}
      </span>
      {field.type === "select" ? (
        <select className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]">
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea
          placeholder={field.placeholder ?? field.label}
          className="mt-2 min-h-28 w-full rounded-md border border-[#ccd5e2] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]"
        />
      ) : (
        <input
          type={field.type ?? "text"}
          placeholder={field.placeholder ?? field.label}
          className="mt-2 h-11 w-full rounded-md border border-[#ccd5e2] bg-white px-3 text-sm outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]"
        />
      )}
    </label>
  );
}
