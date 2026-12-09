import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AdminShell } from "@/components/admin/AdminShell";
import { CoursePricesEditor } from "@/components/admin/CoursePricesEditor";
import { getCourseDetail } from "@/data/course-pages";
import { courses } from "@/data/courses";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export default async function AdminCoursePricesPage() {
  const jar = await cookies();
  const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    redirect("/admin");
  }

  /** City landings that share a parent catalog slug are priced on the parent. */
  const courseOptions = courses
    .filter((course) => {
      const detail = getCourseDetail(course.slug);
      if (!detail?.catalogSlug) return true;
      return detail.catalogSlug === course.slug;
    })
    .map((course) => ({
      slug: course.slug,
      title: course.title,
    }));

  return (
    <AdminShell title="Course prices" showNav>
      <CoursePricesEditor courseOptions={courseOptions} />
    </AdminShell>
  );
}
