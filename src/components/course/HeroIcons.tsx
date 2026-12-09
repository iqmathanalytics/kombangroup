import {
  BarChart3,
  Lightbulb,
  Settings2,
  Star,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type {
  HeroBenefitIcon,
  HeroValuePropIcon,
} from "@/data/course-hero-defaults";

const valuePropIcons: Record<HeroValuePropIcon, LucideIcon> = {
  target: Target,
  people: Users,
  chart: BarChart3,
};

const benefitIcons: Record<HeroBenefitIcon, LucideIcon> = {
  lightbulb: Lightbulb,
  gear: Settings2,
  group: Users,
  growth: TrendingUp,
  star: Star,
};

export function ValuePropIcon({
  name,
  className,
}: {
  name: HeroValuePropIcon;
  className?: string;
}) {
  const Icon = valuePropIcons[name];
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}

export function BenefitIcon({
  name,
  className,
}: {
  name: HeroBenefitIcon;
  className?: string;
}) {
  const Icon = benefitIcons[name];
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}
