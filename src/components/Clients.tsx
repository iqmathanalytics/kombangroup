"use client";

import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { content, type ClientLogo } from "@/data/content";

function LogoCard({ logo }: { logo: ClientLogo }) {
  return (
    <div className="group relative h-24 w-[16rem] shrink-0 overflow-hidden rounded-[8px] bg-white ring-1 ring-line transition-all duration-300 hover:ring-gold/55 sm:h-[6.5rem] sm:w-[17.5rem] md:h-28 md:w-[19rem]">
      <div className="absolute inset-x-5 inset-y-3.5 sm:inset-x-6 sm:inset-y-4 md:inset-x-7 md:inset-y-5">
        <Image
          src={logo.src}
          alt={logo.name}
          fill
          unoptimized
          sizes="304px"
          className="object-contain object-center opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    </div>
  );
}

function LogoTrack({
  logos,
  direction,
  label,
  rowId,
}: {
  logos: ClientLogo[];
  direction: "left" | "right";
  label: string;
  rowId: string;
}) {
  const loop = [...logos, ...logos];

  return (
    <div
      className="relative overflow-hidden"
      aria-label={label}
      data-logo-row={rowId}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-ivory to-transparent sm:w-24 md:w-32"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-ivory to-transparent sm:w-24 md:w-32"
      />

      <div
        className={`flex w-max gap-3 py-1 sm:gap-4 ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        }`}
      >
        {loop.map((logo, index) => (
          <LogoCard key={`${rowId}-${logo.name}-${index}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}

export function Clients() {
  const { clients } = content;
  const [topRow, bottomRow] = clients.logoRows;

  return (
    <section
      id="clients"
      className="overflow-x-clip border-y border-line bg-ivory py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="clients-heading"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
                {clients.eyebrow}
              </p>
              <h2
                id="clients-heading"
                className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl"
              >
                {clients.title}
              </h2>
              <div
                aria-hidden
                className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6"
              />
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base lg:pb-1 lg:text-right">
              {clients.description}
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4 lg:mt-12">
        <LogoTrack
          logos={topRow}
          direction="left"
          label="Client logos scrolling left"
          rowId="top"
        />
        <LogoTrack
          logos={bottomRow}
          direction="right"
          label="Client logos scrolling right"
          rowId="bottom"
        />
      </div>
    </section>
  );
}
