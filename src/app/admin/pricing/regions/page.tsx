import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AdminShell } from "@/components/admin/AdminShell";
import { RegionsEditor } from "@/components/admin/RegionsEditor";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export default async function AdminRegionsPage() {
  const jar = await cookies();
  const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    redirect("/admin");
  }

  return (
    <AdminShell title="Pricing regions" showNav>
      <RegionsEditor />
    </AdminShell>
  );
}
