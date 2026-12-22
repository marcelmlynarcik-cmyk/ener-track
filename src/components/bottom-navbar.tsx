"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useLinkStatus } from "next/link";

function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <span role="status" aria-label="Načítavam" className="absolute inset-x-2 bottom-0 h-1 rounded-full bg-teal-500 motion-safe:animate-pulse" /> : null;
}
import { usePathname } from "next/navigation";
import { Home, Zap, Layers, BarChart2 } from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Prehľad" },
  { href: "/electricity", icon: Zap, label: "Elektrina" },
  { href: "/pellets", icon: Layers, label: "Pelety" },
  { href: "/statistics", icon: BarChart2, label: "Štatistiky" },
];

export function BottomNavbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();

  return (
    <nav aria-label="Hlavná navigácia" className="fixed inset-x-0 bottom-0 z-50 border-y border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:top-0 md:bottom-auto md:pb-0">
      <div className="mx-auto flex max-w-6xl items-center gap-0 px-1 md:gap-1 py-2 md:px-6">
        <span className="mr-auto hidden items-center gap-2 text-xl font-bold tracking-tight md:flex"><Zap className="size-9 rounded-xl bg-teal-800 p-2 text-white" />EnerTrack</span>
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              href={href}
              key={href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-12 flex-1 flex-col items-center justify-center rounded-xl text-xs font-semibold md:flex-none md:flex-row md:gap-2 md:px-4 md:text-sm ${isActive ? "bg-teal-50 text-teal-900" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <Pending />
              <Icon className="mb-1 h-6 w-6 md:mb-0 md:h-4 md:w-4" />
              <span>{label}</span>
            </Link>
          );
        })}
        <button type="button" aria-label="Prepnúť svetlý a tmavý režim"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="grid size-11 shrink-0 place-items-center rounded-xl text-slate-600 hover:bg-slate-100">
          <Sun className="hidden size-5 dark:block" /><Moon className="size-5 dark:hidden" />
        </button>
      </div>
    </nav>
  );
}
