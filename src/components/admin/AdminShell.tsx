import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

const adminPad =
  "w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20";

type AdminShellProps = {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  /** Hide tab nav on the login screen. */
  showNav?: boolean;
};

export function AdminLoading({ label }: { label: string }) {
  return (
    <div className="admin-fade-in space-y-3" aria-busy="true" aria-live="polite">
      <p className="text-sm text-ink/55">{label}</p>
      <div className="h-20 animate-pulse rounded-[8px] border border-line bg-white/80" />
      <div className="h-28 animate-pulse rounded-[8px] border border-line bg-white/70" />
      <div className="h-28 animate-pulse rounded-[8px] border border-line bg-white/60" />
    </div>
  );
}

export function AdminShell({
  title,
  children,
  actions,
  showNav = false,
}: AdminShellProps) {
  return (
    <div className="admin-shell min-h-screen bg-ivory text-ink">
      <div className="admin-chrome sticky top-0 z-30">
        <header className="border-b border-white/10 bg-black text-white">
          <div
            className={`${adminPad} flex items-center justify-between gap-4 py-4`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                KOMBAN Admin
              </p>
              <h1 className="mt-1 truncate font-heading text-lg font-semibold text-white sm:text-xl">
                {title}
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {actions}
              <Link
                href="/"
                className="admin-btn text-sm text-white/70 hover:text-gold"
              >
                View site
              </Link>
            </div>
          </div>
          <div className="h-0.5 w-full bg-gold-gradient" aria-hidden />
        </header>
        {showNav ? <AdminNav /> : null}
      </div>
      <main className={`admin-fade-in ${adminPad} py-6 sm:py-8 lg:py-10`}>
        {children}
      </main>
    </div>
  );
}
