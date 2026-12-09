/** @deprecated Prefer `@/data/courses`. Kept for compatibility. */
export type {
  CourseBulletSection,
  CourseContent as ItilFoundationContent,
} from "@/data/courses";
export { getCourse as getItilFoundation } from "@/data/courses";

import { getCourse } from "@/data/courses";

export const itilFoundationContent = getCourse("itil-foundation")!;
