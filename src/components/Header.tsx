"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { content } from "@/data/content";

const HEADER_HEIGHT = 80;

function getHashId(href: string) {
  if (href.includes("#")) return href.split("#")[1] ?? "";
  return "";
}

function isHashNav(href: string) {
  return href.includes("#");
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(content.nav[0]?.href ?? "/#home");
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const pageLink = content.nav.find((item) => {
      if (isHashNav(item.href) || item.href === "/") return false;
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    });
    if (pageLink) {
      setActiveHref(pageLink.href);
      return;
    }

    if (pathname !== "/") return;

    const sections = content.nav
      .map((item) => {
        const id = getHashId(item.href);
        return id ? document.getElementById(id) : null;
      })
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`/#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: `-${HEADER_HEIGHT + 8}px 0px -55% 0px`,
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const closePanel = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-black">
      <Container className="relative flex h-16 items-center justify-between sm:h-[72px] lg:h-20">
        <Link
          href="/#home"
          className="relative z-10 flex min-w-0 items-center gap-2.5 rounded-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:gap-3.5"
        >
          <Logo
            variant="header"
            className="h-12 w-12 shrink-0 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-heading text-base font-bold tracking-[0.04em] text-white sm:text-lg lg:text-xl">
              {content.site.brandName}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light sm:text-[11px] sm:tracking-[0.18em]">
              {content.site.brandDescriptor}
            </span>
          </span>
          <span className="sr-only">{content.site.name} home</span>
        </Link>

        <nav
          className="hidden items-center gap-4 lg:flex xl:gap-6 2xl:gap-8"
          aria-label="Primary"
        >
          {content.nav.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[13px] font-medium text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:text-sm"
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold-gradient transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href={content.header.cta.href}
            className="inline-flex h-10 items-center justify-center rounded-[6px] bg-gold-gradient px-5 text-sm font-medium text-black transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light xl:h-11 xl:px-6 xl:text-[15px]"
          >
            {content.header.cta.label}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] text-white transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
        </button>
      </Container>

      <div aria-hidden className="h-px w-full bg-gold-gradient" />

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closePanel}
        aria-hidden={!open}
      />

      <div
        id={panelId}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(100%,24rem)] flex-col bg-black px-6 pb-8 pt-6 transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        {...(!open ? { inert: true as const } : {})}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo variant="header" className="h-12 w-12" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-heading text-lg font-bold tracking-[0.04em] text-white">
                {content.site.brandName}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-light">
                {content.site.brandDescriptor}
              </span>
            </span>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] text-white transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Close menu"
            onClick={closePanel}
          >
            <X size={24} strokeWidth={1.75} />
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto sm:mt-10" aria-label="Mobile">
          {content.nav.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closePanel}
                className={`border-b border-white/10 py-3.5 font-heading text-xl font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:py-4 sm:text-2xl ${
                  isActive ? "text-gold" : "text-white hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={content.header.cta.href}
          onClick={closePanel}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-[6px] bg-gold-gradient px-5 text-base font-medium text-black transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          {content.header.cta.label}
        </Link>
      </div>
    </header>
  );
}
