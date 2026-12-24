import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon } from "@/components/footer/SocialIcon";
import { Logo } from "@/components/Logo";
import { content } from "@/data/content";

type FooterProps = {
  /** Training accreditation / reseller disclaimer. Hidden on consulting pages. */
  showDisclaimer?: boolean;
};

export function Footer({ showDisclaimer = true }: FooterProps) {
  const { footer, site, nav } = content;

  return (
    <footer className="mt-auto w-full bg-black text-white">
      <div aria-hidden className="h-0.5 w-full bg-gold-gradient" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top band */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-10">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Logo variant="footer" />
            <div className="min-w-0">
              <p className="font-heading text-lg font-bold tracking-[0.04em] text-white sm:text-xl">
                {site.footerBrandName}
              </p>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-gray-300">
                {footer.tagline}
              </p>
            </div>
          </div>

          <Link
            href={footer.getStarted.href}
            className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-[6px] bg-gold-gradient px-6 text-sm font-medium text-black transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:w-auto"
          >
            {footer.getStarted.label}
          </Link>
        </div>

        {/* Main grid: 12-col desktop */}
        <div className="grid gap-8 border-b border-white/10 py-8 sm:grid-cols-2 sm:gap-10 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          <div className="min-w-0 sm:col-span-2 lg:col-span-3">
            <p className="text-sm leading-relaxed text-gray-300">
              {footer.blurb}
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {footer.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 text-gray-300 transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <SocialIcon icon={item.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            className="min-w-0 lg:col-span-3"
            aria-labelledby="footer-quick-links-heading"
          >
            <h2
              id="footer-quick-links-heading"
              className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-gold"
            >
              {footer.columnTitles.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-300 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={footer.thoughtLeadership.href}
                  className="text-sm text-gray-300 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {footer.thoughtLeadership.label}
                </Link>
              </li>
            </ul>
          </nav>

          <div
            className="min-w-0 lg:col-span-3"
            aria-labelledby="footer-corporate-heading"
          >
            <h2
              id="footer-corporate-heading"
              className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-gold"
            >
              {footer.columnTitles.corporate}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-300">
              <p className="font-heading text-base font-semibold text-white">
                {footer.corporate.company}
              </p>
              {footer.corporate.registeredOffice ? (
                <p className="flex gap-2">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-gold"
                    aria-hidden
                  />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.12em] text-white/50">
                      {footer.corporate.registeredOfficeLabel}
                    </span>
                    {footer.corporate.registeredOffice}
                  </span>
                </p>
              ) : null}
              <p>
                <span className="block text-xs uppercase tracking-[0.12em] text-white/50">
                  {footer.corporate.cinLabel}
                </span>
                {footer.corporate.cin}
              </p>
              <a
                href={`mailto:${footer.email}`}
                className="inline-flex items-start gap-2 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                <span>
                  <span className="block text-xs uppercase tracking-[0.12em] text-white/50">
                    {footer.corporate.emailLabel}
                  </span>
                  <span className="break-all">{footer.email}</span>
                </span>
              </a>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-white/50">
                  {footer.corporate.phoneLabel}
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  {footer.corporate.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <Phone size={16} className="text-gold" aria-hidden />
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            className="min-w-0 lg:col-span-3"
            aria-labelledby="footer-legal-heading"
          >
            <h2
              id="footer-legal-heading"
              className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-gold"
            >
              {footer.columnTitles.legal}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footer.links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-300 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${footer.email}`}
                  className="inline-flex items-start gap-2 text-sm text-gray-300 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.12em] text-white/50">
                      {footer.emailLabel}
                    </span>
                    <span className="break-all">{footer.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-b border-white/10 py-8 sm:py-10">
          <p className="max-w-4xl text-sm leading-relaxed text-gray-300">
            {footer.brandsIntro}
          </p>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {footer.brands.map((brand) => (
              <li key={brand.name} className="min-w-0">
                <h3 className="font-heading text-sm font-semibold text-white">
                  {brand.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {brand.description}{" "}
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-light underline decoration-gold/40 underline-offset-2 transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {brand.linkLabel}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Consulting and Services Overview */}
        <div className="border-b border-white/10 py-8 sm:py-10 lg:py-12">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-gold sm:text-base lg:text-lg">
            {footer.overviewTitle}
          </h2>
          <div className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {footer.overview.map((group) => (
              <div key={group.title} className="min-w-0">
                <h3 className="font-heading text-sm font-bold text-gold">
                  {group.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="inline-flex rounded-[4px] border border-white/10 px-2.5 py-1 text-xs leading-snug text-gray-300 transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {showDisclaimer ? (
          <div className="border-b border-white/10 py-8">
            <p className="max-w-5xl text-xs leading-relaxed text-white/50">
              {footer.disclaimer}
            </p>
          </div>
        ) : null}

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-300">{footer.copyright}</p>
          <a
            href="/#home"
            className="inline-flex w-full items-center justify-center rounded-[6px] border border-white/20 px-4 py-2 text-sm font-medium text-gray-300 transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            {footer.backToTopLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
