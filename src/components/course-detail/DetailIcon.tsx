import {
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  Compass,
  Gauge,
  GraduationCap,
  Headset,
  Layers,
  ListChecks,
  MapPin,
  Monitor,
  Network,
  Route,
  ShieldCheck,
  Shuffle,
  Target,
  Ticket,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { CourseDetailIcon } from "@/data/course-pages/types";

const icons: Record<CourseDetailIcon, LucideIcon> = {
  clock: Clock,
  monitor: Monitor,
  "map-pin": MapPin,
  shuffle: Shuffle,
  ticket: Ticket,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  headset: Headset,
  award: Award,
  workflow: Workflow,
  target: Target,
  briefcase: Briefcase,
  route: Route,
  users: Users,
  "user-check": UserCheck,
  building: Building2,
  layers: Layers,
  "badge-check": BadgeCheck,
  "shield-check": ShieldCheck,
  "list-checks": ListChecks,
  network: Network,
  gauge: Gauge,
  compass: Compass,
};

export function DetailIcon({
  name,
  className = "h-4 w-4",
}: {
  name: CourseDetailIcon;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} />;
}
