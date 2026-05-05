"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CalendarDays, Search } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Teachers", href: "/teachers" },
  { name: "Students", href: "/students" },
  { name: "Staff", href: "/staff" },
  { name: "Payroll", href: "/payroll" },
  { name: "Performance", href: "/performance" },
  { name: "Reports", href: "/reports" },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 shadow-sm backdrop-blur-xl">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white shadow-sm">
                SS
              </span>
              <span>
                <span className="block text-lg font-bold text-slate-900">SchoolSphere</span>
                <span className="block text-[10px] font-bold uppercase text-teal-700">Admin Console</span>
              </span>
            </Link>
            <div className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-[10px] font-bold uppercase text-teal-900 lg:hidden">
              2026-27
            </div>
          </div>

          <nav className="flex gap-2 overflow-x-auto pb-1 lg:justify-center lg:pb-0">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href !== "#" && pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`shrink-0 rounded-lg border px-3 py-2 text-[11px] font-bold uppercase transition ${
                    active
                      ? "border-slate-950 bg-slate-950 text-white shadow-sm"
                      : "border-slate-200 bg-white/80 text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-teal-200 hover:text-teal-700"
            >
              <Search size={18} />
            </button>
            <button
              aria-label="Notifications"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-amber-200 hover:text-amber-700"
            >
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-right">
              <CalendarDays size={16} className="text-teal-700" />
              <div>
                <p className="text-[10px] font-bold uppercase text-teal-900">Academic Year</p>
                <p className="text-sm font-bold text-teal-700">2026-27</p>
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-inner">
              A
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
