import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  ArrowRight,
  CalendarDays,
  Globe2,
  MapPinned,
  Tags,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { REGION_PRICE_CURRENCY } from "@/data/pricing-defaults";
import { isBatchRegistrationOpen } from "@/data/training-calendar";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";
import { getBatches } from "@/lib/calendar-store";
import { getCoursePricingList, getPricingRegions } from "@/lib/pricing-store";

const quickLinks = [
  {
    href: "/admin/calendar",
    title: "Training calendar",
    description: "Add batches, set dates, and keep course links accurate.",
    icon: CalendarDays,
  },
  {
    href: "/admin/pricing/regions",
    title: "Regions & countries",
    description: "Group markets and control Rest of World coverage.",
    icon: MapPinned,
  },
  {
    href: "/admin/pricing/courses",
    title: "Course prices",
    description: "Enter India INR and regional USD amounts for every course.",
    icon: Tags,
  },
];

export default async function AdminDashboardPage() {
  const jar = await cookies();
  const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    redirect("/admin");
  }

  const [regions, courses, batches] = await Promise.all([
    getPricingRegions(),
    getCoursePricingList(),
    getBatches(),
  ]);

  const pricedCourses = courses.filter(
    (course) =>
      course.enabled ||
      course.india > 0 ||
      Object.values(course.regionPrices).some((value) => value > 0),
  ).length;
  const openBatches = batches.filter((batch) =>
    isBatchRegistrationOpen(batch),
  ).length;

  return (
    <AdminShell title="Dashboard" showNav>
      <div className="space-y-8 lg:space-y-10">
        <section className="overflow-hidden rounded-[8px] border border-line bg-white">
          <div className="h-0.5 w-full bg-gold-gradient" aria-hidden />
          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                Overview
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Manage schedules and global pricing
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
                Keep training batches current and make sure visitors see the
                right local price — India in INR, every other region in USD with
                automatic conversion.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[8px] border border-line bg-ivory px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-ink/45">
                  Regions
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-ink">
                  {regions.length}
                </p>
              </div>
              <div className="rounded-[8px] border border-line bg-ivory px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-ink/45">
                  Priced
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-ink">
                  {pricedCourses}
                </p>
              </div>
              <div className="rounded-[8px] border border-line bg-ivory px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-ink/45">
                  Open
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-ink">
                  {openBatches}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                Regions
              </p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-ink">
                Active pricing markets
              </h3>
            </div>
            <Link
              href="/admin/pricing/regions"
              className="admin-btn inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-ink"
            >
              Edit
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {regions.map((region) => (
              <article
                key={region.id}
                className="admin-card rounded-[8px] border border-line bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                    {region.name}
                  </p>
                  <Globe2
                    className="h-4 w-4 shrink-0 text-ink/25"
                    aria-hidden
                  />
                </div>
                <p className="mt-4 font-heading text-3xl font-bold text-ink">
                  {region.isRestOfWorld ? "∞" : region.countryCodes.length}
                </p>
                <p className="mt-1 text-sm text-ink/55">
                  {region.isRestOfWorld ? "All other countries" : "Countries"} ·
                  priced in{" "}
                  <span className="font-medium text-ink">
                    {REGION_PRICE_CURRENCY} ($)
                  </span>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              Shortcuts
            </p>
            <h3 className="mt-1 font-heading text-lg font-semibold text-ink">
              Jump into your work
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="admin-card admin-btn group flex h-full flex-col rounded-[8px] border border-line bg-white p-5 text-left"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-line bg-ivory text-ink">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="mt-4 font-heading text-base font-semibold text-ink">
                    {link.title}
                  </span>
                  <span className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/60">
                    {link.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/50 transition-colors group-hover:text-gold-dark">
                    Open
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="admin-card rounded-[8px] border border-line bg-white p-5 sm:p-6 lg:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
            Pricing rules
          </p>
          <h3 className="mt-1 font-heading text-lg font-semibold text-ink">
            How visitor pricing works
          </h3>
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                step: "01",
                title: "India",
                body: "Always uses the India price in rupees (INR).",
              },
              {
                step: "02",
                title: "Regions",
                body: "You enter one USD amount for each region.",
              },
              {
                step: "03",
                title: "Local display",
                body: "Visitors see that USD amount in their currency.",
              },
              {
                step: "04",
                title: "Rest of World",
                body: "Covers every country not listed elsewhere.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-line bg-ivory px-4 py-4"
              >
                <p className="text-[11px] font-medium tracking-[0.12em] text-gold">
                  {item.step}
                </p>
                <p className="mt-2 font-heading text-sm font-semibold text-ink">
                  {item.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
