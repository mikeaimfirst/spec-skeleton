"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Vote" },
  { href: "/results", label: "Results" },
  { href: "/submit", label: "Submit" },
];

/**
 * NavBar
 *
 * Top navigation bar shared across all PumpkinPoll pages.
 * Active link is highlighted with an orange underline/accent.
 * Touch targets are min-h-11 (44 px) for mobile compliance.
 */
export function NavBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Site navigation"
      className="sticky top-0 z-10 w-full bg-white border-b border-orange-200 shadow-sm"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-1 px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="mr-auto flex items-center gap-1.5 py-3 text-lg font-bold text-orange-700 hover:text-orange-600 min-h-11"
          aria-label="PumpkinPoll home"
        >
          <span>PumpkinPoll</span>
        </Link>

        {/* Page links */}
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex min-h-11 items-center px-3 py-2 text-sm font-medium transition-colors",
                "rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500",
                active
                  ? "text-orange-700 bg-orange-50 border-b-2 border-orange-500"
                  : "text-gray-600 hover:text-orange-600 hover:bg-orange-50",
              ].join(" ")}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
