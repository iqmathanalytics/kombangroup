import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AdminShell } from "@/components/admin/AdminShell";
import { CalendarEditor } from "@/components/admin/CalendarEditor";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export default async function AdminCalendarPage() {
  const jar = await cookies();
  const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    redirect("/admin");
  }

  return (
    <AdminShell title="Global Training Calendar" showNav>
      <CalendarEditor />
    </AdminShell>
  );
}
