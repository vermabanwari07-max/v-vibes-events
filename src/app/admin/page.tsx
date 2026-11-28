import { redirect } from "next/navigation";
import { getAdminSession, hasPermission } from "@/lib/auth";
import {
  getSiteSettings,
  queryAll,
  type EnquiryRecord,
  type GalleryItemRecord,
  type OwnerRecord,
  type TestimonialRecord,
  type VendorRecord,
} from "@/lib/db";
import {
  AdminDashboardClient,
  type SafeAdminUser,
} from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const canManageOps = hasPermission(session.role, "enquiries:manage");
  const canManageUsers = hasPermission(session.role, "users:manage");

  const enquiries = canManageOps
    ? queryAll<EnquiryRecord>(
        "SELECT * FROM enquiries ORDER BY datetime(created_at) DESC, id DESC"
      )
    : [];

  const vendors = canManageOps
    ? queryAll<VendorRecord>(
        "SELECT * FROM vendors ORDER BY datetime(created_at) DESC, id DESC"
      )
    : [];

  const owners = canManageOps
    ? queryAll<OwnerRecord>("SELECT * FROM owners ORDER BY display_order ASC, id ASC")
    : [];

  const gallery = queryAll<GalleryItemRecord>(
    "SELECT * FROM gallery_items ORDER BY featured DESC, id DESC"
  );

  const testimonials = queryAll<TestimonialRecord>(
    "SELECT * FROM testimonials ORDER BY id DESC"
  );

  const settings = getSiteSettings();

  const adminUsers = canManageUsers
    ? queryAll<SafeAdminUser>(
        "SELECT id, email, name, role, created_at FROM admin_users ORDER BY id ASC"
      )
    : [];

  return (
    <AdminDashboardClient
      currentUser={{
        id: session.userId,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialEnquiries={enquiries}
      initialVendors={vendors}
      initialOwners={owners}
      initialGallery={gallery}
      initialTestimonials={testimonials}
      initialSettings={settings}
      initialAdminUsers={adminUsers}
    />
  );
}
