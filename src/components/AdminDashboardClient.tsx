"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  ExternalLink,
  Search,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  CalendarCheck,
  Users,
  UserCheck,
  Image as ImageIcon,
  MessageSquareQuote,
  Settings,
  Shield,
} from "lucide-react";
import { ENQUIRY_STATUSES } from "@/lib/catalog";
import type { AdminRole } from "@/lib/auth";
import type {
  EnquiryRecord,
  GalleryItemRecord,
  OwnerRecord,
  SiteSettingsMap,
  TestimonialRecord,
  VendorRecord,
} from "@/lib/db";
import {
  AdminGalleryPanel,
  AdminOwnersPanel,
  AdminSettingsPanel,
  AdminTestimonialsPanel,
  AdminUsersPanel,
} from "./AdminContentManagers";

export interface SafeAdminUser {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
  created_at?: string;
}

type AdminTab =
  | "enquiries"
  | "vendors"
  | "owners"
  | "gallery"
  | "testimonials"
  | "settings"
  | "users";

export function AdminDashboardClient({
  currentUser,
  initialEnquiries,
  initialVendors,
  initialOwners,
  initialGallery,
  initialTestimonials,
  initialSettings,
  initialAdminUsers,
}: {
  currentUser: SafeAdminUser;
  initialEnquiries: EnquiryRecord[];
  initialVendors: VendorRecord[];
  initialOwners: OwnerRecord[];
  initialGallery: GalleryItemRecord[];
  initialTestimonials: TestimonialRecord[];
  initialSettings: SiteSettingsMap;
  initialAdminUsers: SafeAdminUser[];
}) {
  const router = useRouter();
  const isSuper = currentUser.role === "super_admin";
  const canManageOps =
    currentUser.role === "super_admin" || currentUser.role === "manager";

  const [tab, setTab] = useState<AdminTab>(canManageOps ? "enquiries" : "gallery");
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [vendors, setVendors] = useState<VendorRecord[]>(initialVendors);
  const [owners, setOwners] = useState<OwnerRecord[]>(initialOwners);
  const [gallery, setGallery] = useState<GalleryItemRecord[]>(initialGallery);
  const [testimonials, setTestimonials] =
    useState<TestimonialRecord[]>(initialTestimonials);
  const [settings, setSettings] = useState<SiteSettingsMap>(initialSettings);
  const [adminUsers, setAdminUsers] = useState<SafeAdminUser[]>(initialAdminUsers);

  const [enquiryFilter, setEnquiryFilter] = useState<string>("All");
  const [enquiryQuery, setEnquiryQuery] = useState<string>("");
  const [vendorFilter, setVendorFilter] = useState<string>("All");
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [toast, setToast] = useState<string>("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const updateEnquiry = async (
    id: number,
    patch: { status?: string; adminNotes?: string }
  ) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
      notify("Enquiry updated.");
    }
  };

  const deleteEnquiry = async (id: number) => {
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      notify("Enquiry deleted.");
    }
  };

  const updateVendor = async (
    id: number,
    patch: { status?: "pending" | "approved" | "rejected"; featured?: boolean }
  ) => {
    const res = await fetch(`/api/vendors/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setVendors((prev) => prev.map((v) => (v.id === id ? data.vendor : v)));
      notify("Vendor status updated.");
    }
  };

  const deleteVendor = async (id: number) => {
    const res = await fetch(`/api/vendors/${id}`, { method: "DELETE" });
    if (res.ok) {
      setVendors((prev) => prev.filter((v) => v.id !== id));
      notify("Vendor removed.");
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const statusOk = enquiryFilter === "All" || e.status === enquiryFilter;
    const q = enquiryQuery.trim().toLowerCase();
    const queryOk =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.mobile.toLowerCase().includes(q) ||
      e.event_type.toLowerCase().includes(q) ||
      e.reference_code.toLowerCase().includes(q);
    return statusOk && queryOk;
  });

  const filteredVendors = vendors.filter(
    (v) => vendorFilter === "All" || v.status === vendorFilter
  );

  const newEnquiriesCount = enquiries.filter((e) => e.status === "New Enquiry").length;
  const confirmedBookingsCount = enquiries.filter((e) =>
    ["Confirmed", "Completed"].includes(e.status)
  ).length;
  const pendingVendorsCount = vendors.filter((v) => v.status === "pending").length;
  const approvedVendorsCount = vendors.filter((v) => v.status === "approved").length;

  const tabs: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    visible: boolean;
  }> = [
    { id: "enquiries", label: "Enquiries & Bookings", icon: CalendarCheck, visible: canManageOps },
    { id: "vendors", label: "Vendors", icon: Users, visible: canManageOps },
    { id: "owners", label: "Owners", icon: UserCheck, visible: canManageOps },
    { id: "gallery", label: "Gallery", icon: ImageIcon, visible: true },
    { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote, visible: true },
    { id: "settings", label: "Site & Contact", icon: Settings, visible: isSuper },
    { id: "users", label: "Roles & Access", icon: Shield, visible: isSuper },
  ];

  return (
    <div className="min-h-dvh bg-[#0A0908] text-[#FAF8F5]">
      {/* Header */}
      <header className="border-b border-[#C9A962]/25 bg-[#141210]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
              V Vibes Events &amp; Services · Admin Portal
            </p>
            <h1 className="font-display text-2xl font-semibold sm:text-3xl">
              Operations &amp; Content Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#C9A962]/30 bg-[#0A0908] px-3 py-1.5 text-xs text-[#E8D08B]">
              {currentUser.name} ({currentUser.role})
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#C9A962]/35 px-4 py-2 text-xs font-medium text-[#FAF8F5] hover:bg-white/5"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-red-950/60 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-900/70"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 rounded-xl border border-[#22C55E]/45 bg-[#141210] px-4 py-3 text-sm text-[#86EFAC]"
          >
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            { label: "Total Enquiries", value: enquiries.length },
            { label: "New Enquiries", value: newEnquiriesCount },
            { label: "Confirmed / Done", value: confirmedBookingsCount },
            { label: "Pending Vendors", value: pendingVendorsCount },
            { label: "Approved Vendors", value: approvedVendorsCount },
          ].map((kpi) => (
            <div key={kpi.label} className="luxury-card-dark rounded-2xl p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#A8A29E]">
                {kpi.label}
              </p>
              <p className="font-mono mt-1 text-2xl font-semibold text-[#E8D08B]">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tab Bar */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#C9A962]/20 pb-4">
          {tabs
            .filter((t) => t.visible)
            .map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0908]"
                      : "border-[#C9A962]/25 bg-[#141210] text-[#D6D3D1] hover:border-[#D4AF37]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {tab === "enquiries" && canManageOps && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 sm:max-w-sm">
                  <Search
                    className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={enquiryQuery}
                    onChange={(e) => setEnquiryQuery(e.target.value)}
                    placeholder="Search name, phone, ref, event..."
                    className="min-h-10 w-full rounded-full border border-[#C9A962]/30 bg-[#141210] pl-10 pr-4 text-sm text-[#FAF8F5]"
                  />
                </div>
                <select
                  value={enquiryFilter}
                  onChange={(e) => setEnquiryFilter(e.target.value)}
                  className="min-h-10 rounded-full border border-[#C9A962]/30 bg-[#141210] px-4 text-xs font-medium text-[#E8D08B]"
                >
                  <option value="All">All Statuses</option>
                  {ENQUIRY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {filteredEnquiries.length === 0 ? (
                <div className="luxury-card-dark rounded-2xl p-8 text-center text-sm text-[#A8A29E]">
                  No enquiries match this filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEnquiries.map((enq) => (
                    <article
                      key={enq.id}
                      className="luxury-card-dark rounded-2xl p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono rounded bg-[#C9A962]/15 px-2 py-0.5 text-xs font-semibold text-[#E8D08B]">
                              {enq.reference_code}
                            </span>
                            <span className="text-xs text-[#A8A29E]">
                              {enq.created_at}
                            </span>
                            <span className="text-xs text-[#A8A29E]">
                              • Email Ack: {enq.email_ack_status}
                            </span>
                          </div>
                          <h2 className="font-display mt-2 text-2xl font-semibold text-[#FAF8F5]">
                            {enq.name} — {enq.event_type}
                          </h2>
                          <p className="mt-1 text-xs text-[#D6D3D1]">
                            Mobile: {enq.mobile} | Email: {enq.email} | Location:{" "}
                            {enq.event_location}
                          </p>
                          <p className="mt-1 text-xs text-[#D6D3D1]">
                            Date: {enq.event_date || "Flexible"} | Guests:{" "}
                            {enq.guest_count || "N/A"} | Budget:{" "}
                            {enq.budget || "N/A"}
                          </p>
                          <p className="mt-2 text-xs text-[#E8D08B]">
                            Required Services: {enq.required_services}
                          </p>
                          {enq.message && (
                            <p className="mt-2 rounded-lg bg-[#0A0908]/80 p-3 text-xs text-[#D6D3D1]">
                              {enq.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Status for ${enq.name}`}
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiry(enq.id, { status: e.target.value })
                            }
                            className="min-h-10 rounded-lg border border-[#C9A962]/40 bg-[#0A0908] px-3 text-xs font-semibold text-[#E8D08B]"
                          >
                            {ENQUIRY_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(enq.id)}
                            aria-label={`Delete enquiry ${enq.reference_code}`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-300 hover:bg-red-950/60"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 border-t border-[#C9A962]/15 pt-4 sm:flex-row">
                        <input
                          type="text"
                          value={notesDraft[enq.id] ?? enq.admin_notes}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({
                              ...prev,
                              [enq.id]: e.target.value,
                            }))
                          }
                          placeholder="Internal coordinator notes..."
                          className="min-h-9 flex-1 rounded-lg border border-white/10 bg-[#0A0908] px-3 text-xs text-[#FAF8F5]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateEnquiry(enq.id, {
                              adminNotes: notesDraft[enq.id] ?? enq.admin_notes,
                            })
                          }
                          className="min-h-9 cursor-pointer rounded-lg border border-[#C9A962]/40 px-4 text-xs font-semibold text-[#E8D08B] hover:bg-white/5"
                        >
                          Save Note
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "vendors" && canManageOps && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["All", "pending", "approved", "rejected"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setVendorFilter(s)}
                      className={`min-h-9 cursor-pointer rounded-full border px-4 text-xs font-semibold capitalize ${
                        vendorFilter === s
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0908]"
                          : "border-[#C9A962]/30 bg-[#141210] text-[#D6D3D1]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#A8A29E]">
                  Public Vendor Directory:{" "}
                  <strong className="text-[#E8D08B]">
                    {settings.public_vendor_directory_enabled !== "false"
                      ? "Enabled (Approved Vendors Visible)"
                      : "Disabled"}
                  </strong>
                </p>
              </div>

              <div className="space-y-4">
                {filteredVendors.map((v) => (
                  <article
                    key={v.id}
                    className="luxury-card-dark rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                              v.status === "approved"
                                ? "bg-green-950/70 text-green-300"
                                : v.status === "rejected"
                                  ? "bg-red-950/70 text-red-300"
                                  : "bg-amber-950/70 text-amber-300"
                            }`}
                          >
                            {v.status === "approved" && (
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            )}
                            {v.status === "rejected" && (
                              <XCircle className="h-3 w-3" aria-hidden="true" />
                            )}
                            {v.status === "pending" && (
                              <Clock className="h-3 w-3" aria-hidden="true" />
                            )}
                            {v.status}
                          </span>
                          <span className="rounded-full border border-[#C9A962]/30 px-2.5 py-0.5 text-[11px] text-[#E8D08B]">
                            {v.category}
                          </span>
                          <span className="text-xs text-[#A8A29E]">
                            {v.city} · {v.experience}
                          </span>
                        </div>
                        <h2 className="font-display mt-2 text-2xl font-semibold text-[#FAF8F5]">
                          {v.business_name}
                        </h2>
                        <p className="mt-1 text-xs text-[#D6D3D1]">
                          Owner: {v.owner_name} | Contact: {v.contact_person} |
                          Mobile: {v.mobile} | WhatsApp: {v.whatsapp} | Email:{" "}
                          {v.email}
                        </p>
                        <p className="mt-1 text-xs text-[#A8A29E]">
                          Address: {v.business_address}
                        </p>
                        <p className="mt-2 text-xs text-[#E8D08B]">
                          Services: {v.services_offered}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#D6D3D1]">
                          {v.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-4 text-xs">
                          {v.social_link && (
                            <a
                              href={v.social_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#E8D08B] underline"
                            >
                              Website/Social
                            </a>
                          )}
                          {v.portfolio_url && (
                            <a
                              href={v.portfolio_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#E8D08B] underline"
                            >
                              Portfolio Document
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => updateVendor(v.id, { status: "approved" })}
                          className="min-h-9 cursor-pointer rounded-lg bg-green-700 px-3.5 text-xs font-semibold text-white hover:bg-green-600"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => updateVendor(v.id, { status: "rejected" })}
                          className="min-h-9 cursor-pointer rounded-lg bg-red-900/70 px-3.5 text-xs font-semibold text-red-100 hover:bg-red-800"
                        >
                          Reject
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateVendor(v.id, { featured: v.featured !== 1 })
                          }
                          className={`inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg border px-3 text-xs font-semibold ${
                            v.featured === 1
                              ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#E8D08B]"
                              : "border-white/15 text-[#A8A29E]"
                          }`}
                        >
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{v.featured === 1 ? "Featured" : "Feature"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteVendor(v.id)}
                          aria-label={`Delete vendor ${v.business_name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-300 hover:bg-red-950/60"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === "owners" && canManageOps && (
            <AdminOwnersPanel
              owners={owners}
              setOwners={setOwners}
              notify={notify}
            />
          )}

          {tab === "gallery" && (
            <AdminGalleryPanel
              gallery={gallery}
              setGallery={setGallery}
              notify={notify}
            />
          )}

          {tab === "testimonials" && (
            <AdminTestimonialsPanel
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              notify={notify}
            />
          )}

          {tab === "settings" && isSuper && (
            <AdminSettingsPanel
              settings={settings}
              setSettings={setSettings}
              notify={notify}
            />
          )}

          {tab === "users" && isSuper && (
            <AdminUsersPanel
              adminUsers={adminUsers}
              setAdminUsers={setAdminUsers}
              notify={notify}
            />
          )}
        </div>
      </div>
    </div>
  );
}
