"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/calendar", label: "Calendar" },
  { href: "/admin/pricing/regions", label: "Regions" },
  { href: "/admin/pricing/courses", label: "Course prices" },
];

const adminPad =
  "w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20";

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      startTransition(() => {
        router.replace("/admin");
        router.refresh();
      });
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="border-b border-line bg-white/95 backdrop-blur-sm">
      <div
        className={`${adminPad} flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between`}
      >
        <nav
          className={`flex flex-wrap gap-1.5 transition-opacity duration-200 ${isPending ? "opacity-60" : "opacity-100"}`}
          aria-label="Admin sections"
        >
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`admin-nav-link rounded-[6px] px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  active
                    ? "bg-black text-white shadow-sm"
                    : "border border-line bg-white text-ink/70 hover:border-gold hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => void signOut()}
          disabled={signingOut}
          className="admin-btn inline-flex h-9 items-center justify-center rounded-[6px] border border-line px-3 text-sm font-medium text-ink/70 hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60"
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );
}
