import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type SiteShellProps = {
  children: ReactNode;
  /** Pass false on consulting service pages to hide training accreditation text. */
  showDisclaimer?: boolean;
};

export function SiteShell({
  children,
  showDisclaimer = true,
}: SiteShellProps) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col bg-white">{children}</main>
      <Footer showDisclaimer={showDisclaimer} />
    </>
  );
}
