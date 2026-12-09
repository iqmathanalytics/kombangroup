/** Shared copy for related city course links on detail templates. */
export const relatedCityCopy = {
  eyebrow: "Explore more",
  ctaLabel: "View course",
} as const;

export function relatedCoursesCopy(cityLabel: string) {
  if (cityLabel === "India") {
    return {
      eyebrow: "Locations",
      title: "ITIL Foundation Bridge training by city",
      lead: "Choose a city page for local schedules, classroom options and enquiry details — or explore related ITSM programmes.",
      ctaLabel: "View page",
      locationLabel: "Course page",
    } as const;
  }

  return {
    eyebrow: relatedCityCopy.eyebrow,
    title: `Related training in ${cityLabel}`,
    lead: `Continue your learning with other ${cityLabel} certification programmes from KOMBAN.`,
    ctaLabel: relatedCityCopy.ctaLabel,
    locationLabel: cityLabel,
  } as const;
}

/** @deprecated Prefer relatedCoursesCopy("Chennai") */
export const relatedChennaiCopy = relatedCoursesCopy("Chennai");
