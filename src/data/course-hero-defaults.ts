export type HeroValuePropIcon = "target" | "people" | "chart";
export type HeroBenefitIcon =
  | "lightbulb"
  | "gear"
  | "group"
  | "growth"
  | "star";

export type CourseHeroValueProp = {
  label: string;
  icon: HeroValuePropIcon;
};

export type CourseHeroBenefit = {
  title: string;
  body: string;
  icon: HeroBenefitIcon;
};

export type CourseHeroContent = {
  valueProps: CourseHeroValueProp[];
  benefits: CourseHeroBenefit[];
  durationLabel: string;
  deliveryLabel: string;
  registerLabel: string;
  enquireLabel: string;
  image: { src: string; alt: string };
};

type CourseHeroSource = {
  enquireLabel: string;
  heroValueProps?: CourseHeroValueProp[];
  heroBenefits?: CourseHeroBenefit[];
  durationLabel?: string;
  deliveryLabel?: string;
  registerLabel?: string;
  heroImage?: { src: string; alt: string };
};

/** Shared defaults — override per course later via optional CourseContent fields. */
export const defaultCourseHero: CourseHeroContent = {
  valueProps: [
    { label: "Proven methodology", icon: "target" },
    { label: "Global recognition", icon: "people" },
    { label: "Better career opportunities", icon: "chart" },
  ],
  benefits: [
    {
      title: "Understand best practices",
      body: "Learn a structured approach to project management.",
      icon: "lightbulb",
    },
    {
      title: "Improve project performance",
      body: "Apply proven techniques to manage risks, time and resources.",
      icon: "gear",
    },
    {
      title: "Be more employable",
      body: "Build a globally recognised certification to stand out.",
      icon: "group",
    },
    {
      title: "Gain practical, real-world skills",
      body: "Use what you learn in your workplace from day one.",
      icon: "growth",
    },
    {
      title: "Take the next step",
      body: "Advance your career and open up new opportunities.",
      icon: "star",
    },
  ],
  durationLabel: "2 days (16 Hours)",
  deliveryLabel: "Instructor Led Classroom / Virtual / Hybrid",
  registerLabel: "Register Now",
  enquireLabel: "Enquire Now",
  image: {
    src: "/images/hero-meeting.jpg",
    alt: "Professional learning in a focused training environment",
  },
};

export function getCourseHero(course: CourseHeroSource): CourseHeroContent {
  return {
    valueProps: course.heroValueProps ?? defaultCourseHero.valueProps,
    benefits: course.heroBenefits ?? defaultCourseHero.benefits,
    durationLabel: course.durationLabel ?? defaultCourseHero.durationLabel,
    deliveryLabel: course.deliveryLabel ?? defaultCourseHero.deliveryLabel,
    registerLabel: course.registerLabel ?? defaultCourseHero.registerLabel,
    enquireLabel: course.enquireLabel || defaultCourseHero.enquireLabel,
    image: course.heroImage ?? defaultCourseHero.image,
  };
}
