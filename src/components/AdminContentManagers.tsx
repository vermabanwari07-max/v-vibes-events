"use client";

import React, { useState } from "react";
import { Plus, Trash2, Upload, Loader2, Eye, EyeOff, Star } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/catalog";
import type {
  GalleryItemRecord,
  OwnerRecord,
  SiteSettingsMap,
  TestimonialRecord,
} from "@/lib/db";
import type { SafeAdminUser } from "./AdminDashboardClient";

const inputCls =
  "w-full min-h-10 rounded-lg border border-[#C9A962]/30 bg-[#0A0908] px-3 py-2 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none";
const labelCls =
  "mb-1 block text-xs font-semibold uppercase tracking-wider text-[#E8D08B]";

export function AdminOwnersPanel({
  owners,
  setOwners,
  notify,
}: {
  owners: OwnerRecord[];
  setOwners: React.Dispatch<React.SetStateAction<OwnerRecord[]>>;
  notify: (m: string) => void;
}) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [bio, setBio] = useState("");
  const [photoUrl, setPhotoUrl] = useState("/images/owner-placeholder.svg");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [uploading, setUploading] = useState(false);

  const startEdit = (owner: OwnerRecord) => {
    setEditingId(owner.id);
    setFullName(owner.full_name);
    setDesignation(owner.designation);
    setBio(owner.bio);
    setPhotoUrl(owner.photo_url);
    setPhone(owner.phone);
    setEmail(owner.email);
    setWhatsapp(owner.whatsapp);
    setDisplayOrder(owner.display_order);
  };

  const resetForm = () => {
    setEditingId(null);
    setFullName("");
    setDesignation("");
    setBio("");
    setPhotoUrl("/images/owner-placeholder.svg");
    setPhone("");
    setEmail("");
    setWhatsapp("");
    setDisplayOrder(owners.length + 1);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("scope", "owner");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (res.ok) {
      setPhotoUrl(data.url);
      notify("Owner photo uploaded.");
    } else {
      notify(data.error || "Upload failed.");
    }
  };

  const saveOwner = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      fullName,
      designation,
      bio,
      photoUrl,
      phone,
      email,
      whatsapp,
      displayOrder: Number(displayOrder) || 1,
      isActive: true,
    };

    const res = editingId
      ? await fetch(`/api/owners/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/owners", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      const data = await res.json();
      if (editingId) {
        setOwners((prev) =>
          prev.map((o) => (o.id === editingId ? data.owner : o))
        );
        notify("Owner profile updated.");
      } else {
        setOwners((prev) => [...prev, data.owner]);
        notify("Owner profile added.");
      }
      resetForm();
    } else {
      const err = await res.json();
      notify(err.error || "Unable to save owner profile.");
    }
  };

  const deleteOwner = async (id: number) => {
    const res = await fetch(`/api/owners/${id}`, { method: "DELETE" });
    if (res.ok) {
      setOwners((prev) => prev.filter((o) => o.id !== id));
      notify("Owner profile removed.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={saveOwner}
        className="luxury-card-dark space-y-4 rounded-2xl p-6 lg:col-span-5"
      >
        <h2 className="font-display text-2xl font-semibold">
          {editingId ? "Edit Owner Profile" : "Add Owner Profile"}
        </h2>
        <div>
          <label className={labelCls}>Full Name</label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputCls}
            placeholder="Full Name"
          />
        </div>
        <div>
          <label className={labelCls}>Designation</label>
          <input
            required
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className={inputCls}
            placeholder="Founder & Managing Director"
          />
        </div>
        <div>
          <label className={labelCls}>Short Introduction</label>
          <textarea
            required
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={inputCls}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Contact Number</label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>WhatsApp Number</label>
            <input
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Display Order</label>
            <input
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Photo URL or Upload</label>
          <div className="flex gap-2">
            <input
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              className={inputCls}
            />
            <label className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#C9A962]/40 px-3 text-xs text-[#E8D08B]">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="min-h-10 flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
          >
            {editingId ? "Update Owner" : "Add Owner"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="min-h-10 cursor-pointer rounded-full border border-white/20 px-4 text-xs"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {owners.map((owner) => (
          <div
            key={owner.id}
            className="luxury-card-dark flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={owner.photo_url || "/images/owner-placeholder.svg"}
                alt={owner.full_name}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#C9A962]">
                  {owner.designation}
                </p>
                <h3 className="font-display text-xl font-semibold">
                  {owner.full_name}
                </h3>
                <p className="text-xs text-[#A8A29E]">
                  {owner.phone} · {owner.email}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => startEdit(owner)}
                className="min-h-9 cursor-pointer rounded-lg border border-[#C9A962]/40 px-3 text-xs font-semibold text-[#E8D08B]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => deleteOwner(owner.id)}
                aria-label={`Delete ${owner.full_name}`}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminGalleryPanel({
  gallery,
  setGallery,
  notify,
}: {
  gallery: GalleryItemRecord[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItemRecord[]>>;
  notify: (m: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(GALLERY_CATEGORIES[0]);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [eventLocation, setEventLocation] = useState("Jaipur, Rajasthan");
  const [featured, setFeatured] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("scope", "gallery");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (res.ok) {
      setMediaUrl(data.url);
      if (file.type.startsWith("video/")) setMediaType("video");
      else setMediaType("image");
      notify("Media file uploaded.");
    } else {
      notify(data.error || "Upload failed.");
    }
  };

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        category,
        mediaType,
        mediaUrl,
        caption,
        eventLocation,
        featured,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setGallery((prev) => [data.item, ...prev]);
      setTitle("");
      setMediaUrl("");
      setCaption("");
      setFeatured(false);
      notify("Gallery item published.");
    } else {
      const err = await res.json();
      notify(err.error || "Failed to add item.");
    }
  };

  const toggleFeatured = async (item: GalleryItemRecord) => {
    const res = await fetch(`/api/gallery/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: item.featured !== 1 }),
    });
    if (res.ok) {
      const data = await res.json();
      setGallery((prev) => prev.map((g) => (g.id === item.id ? data.item : g)));
    }
  };

  const removeItem = async (id: number) => {
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      notify("Gallery item deleted.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={addItem}
        className="luxury-card-dark space-y-4 rounded-2xl p-6 lg:col-span-4"
      >
        <h2 className="font-display text-2xl font-semibold">
          Add Photo or Video
        </h2>
        <div>
          <label className={labelCls}>Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
            placeholder="e.g., Sangeet Stage Lighting"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Media Type</label>
            <select
              value={mediaType}
              onChange={(e) => setMediaType(e.target.value as "image" | "video")}
              className={inputCls}
            >
              <option value="image">Photo</option>
              <option value="video">Video</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelCls}>Upload Media or Paste URL</label>
          <div className="flex gap-2">
            <input
              required
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              className={inputCls}
              placeholder="/uploads/gallery/... or https://..."
            />
            <label className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#C9A962]/40 px-3 text-xs text-[#E8D08B]">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>Upload</span>
              <input
                type="file"
                accept="image/*,video/mp4,video/webm"
                onChange={handleUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>
        <div>
          <label className={labelCls}>Location</label>
          <input
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Caption</label>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className={inputCls}
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-[#D6D3D1]">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          <span>Feature on Homepage Gallery</span>
        </label>
        <button
          type="submit"
          className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Publish to Gallery</span>
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {gallery.map((item) => (
          <div key={item.id} className="luxury-card-dark overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={
                  item.media_type === "image"
                    ? item.media_url
                    : item.thumbnail_url || "/images/event-wedding.jpg"
                }
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-0.5 text-[11px] text-[#E8D08B]">
                {item.category} · {item.media_type}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 p-4">
              <div>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-xs text-[#A8A29E]">{item.event_location}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleFeatured(item)}
                  aria-label="Toggle featured"
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border ${
                    item.featured === 1
                      ? "border-[#D4AF37] text-[#D4AF37]"
                      : "border-white/15 text-[#A8A29E]"
                  }`}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Delete ${item.title}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminTestimonialsPanel({
  testimonials,
  setTestimonials,
  notify,
}: {
  testimonials: TestimonialRecord[];
  setTestimonials: React.Dispatch<React.SetStateAction<TestimonialRecord[]>>;
  notify: (m: string) => void;
}) {
  const [clientName, setClientName] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventLocation, setEventLocation] = useState("Jaipur");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName,
        eventType,
        eventLocation,
        rating: Number(rating),
        quote,
        isPublished: true,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setTestimonials((prev) => [data.testimonial, ...prev]);
      setClientName("");
      setEventType("");
      setQuote("");
      notify("Testimonial added.");
    }
  };

  const togglePublish = async (t: TestimonialRecord) => {
    const res = await fetch(`/api/testimonials/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: t.is_published !== 1 }),
    });
    if (res.ok) {
      const data = await res.json();
      setTestimonials((prev) =>
        prev.map((x) => (x.id === t.id ? data.testimonial : x))
      );
    }
  };

  const deleteTestimonial = async (id: number) => {
    const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((x) => x.id !== id));
      notify("Testimonial deleted.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={addTestimonial}
        className="luxury-card-dark space-y-4 rounded-2xl p-6 lg:col-span-4"
      >
        <h2 className="font-display text-2xl font-semibold">Add Testimonial</h2>
        <div>
          <label className={labelCls}>Client Name</label>
          <input
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Event Type</label>
          <input
            required
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className={inputCls}
            placeholder="e.g., Royal Destination Wedding"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Location</label>
            <input
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Rating (1-5)</label>
            <input
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Review Quote</label>
          <textarea
            required
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          className="min-h-10 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
        >
          Publish Testimonial
        </button>
      </form>

      <div className="space-y-4 lg:col-span-8">
        {testimonials.map((t) => (
          <div key={t.id} className="luxury-card-dark rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-[#E8D08B]">{t.client_name}</p>
                <p className="text-xs text-[#A8A29E]">
                  {t.event_type} · {t.event_location} · {t.rating}★
                </p>
                <p className="mt-2 text-sm italic text-[#D6D3D1]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => togglePublish(t)}
                  aria-label="Toggle publish"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#C9A962]/30 text-[#E8D08B]"
                >
                  {t.is_published === 1 ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => deleteTestimonial(t.id)}
                  aria-label={`Delete testimonial by ${t.client_name}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSettingsPanel({
  settings,
  setSettings,
  notify,
}: {
  settings: SiteSettingsMap;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettingsMap>>;
  notify: (m: string) => void;
}) {
  const [form, setForm] = useState<SiteSettingsMap>(settings);
  const [saving, setSaving] = useState(false);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings);
      notify("Website content & contact settings saved.");
    } else {
      notify("Unable to update settings.");
    }
  };

  const fields: Array<{ key: string; label: string; multiline?: boolean }> = [
    { key: "company_name", label: "Company Name" },
    { key: "tagline", label: "Footer Tagline" },
    { key: "office_phone", label: "Office Phone" },
    { key: "mobile_primary", label: "Primary Mobile" },
    { key: "mobile_secondary", label: "Secondary Mobile" },
    { key: "whatsapp_number", label: "WhatsApp Number (with country code)" },
    { key: "email", label: "Contact Email" },
    { key: "location", label: "Location Display" },
    { key: "hero_headline", label: "Hero Headline" },
    { key: "hero_subheading", label: "Hero Subheading", multiline: true },
    { key: "about_intro", label: "About Us Introduction", multiline: true },
    { key: "instagram_url", label: "Instagram URL" },
    { key: "facebook_url", label: "Facebook URL" },
    { key: "youtube_url", label: "YouTube URL" },
    { key: "linkedin_url", label: "LinkedIn URL" },
    { key: "google_maps_embed_url", label: "Google Maps Embed URL" },
  ];

  return (
    <form
      onSubmit={saveSettings}
      className="luxury-card-dark space-y-5 rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold">
            Website Content &amp; Contact Info
          </h2>
          <p className="text-xs text-[#A8A29E]">
            Changes immediately update the live Homepage, About Us, Contact Us,
            and Footer.
          </p>
        </div>
        <label className="flex items-center gap-2 rounded-full border border-[#C9A962]/30 bg-[#0A0908] px-4 py-2 text-xs font-medium">
          <input
            type="checkbox"
            checked={form.public_vendor_directory_enabled !== "false"}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                public_vendor_directory_enabled: e.target.checked ? "true" : "false",
              }))
            }
          />
          <span>Enable Public Approved Vendor Directory</span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.multiline ? "sm:col-span-2" : ""}>
            <label className={labelCls}>{f.label}</label>
            {f.multiline ? (
              <textarea
                rows={4}
                value={form[f.key] || ""}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                }
                className={inputCls}
              />
            ) : (
              <input
                value={form[f.key] || ""}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                }
                className={inputCls}
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="min-h-11 cursor-pointer rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-8 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
      >
        {saving ? "Saving..." : "Save All Settings"}
      </button>
    </form>
  );
}

export function AdminUsersPanel({
  adminUsers,
  setAdminUsers,
  notify,
}: {
  adminUsers: SafeAdminUser[];
  setAdminUsers: React.Dispatch<React.SetStateAction<SafeAdminUser[]>>;
  notify: (m: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"super_admin" | "manager" | "editor">("manager");
  const [password, setPassword] = useState("");

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, role, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setAdminUsers((prev) => [...prev, data.user]);
      setName("");
      setEmail("");
      setPassword("");
      notify("Team admin account created.");
    } else {
      notify(data.error || "Unable to create user.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={createUser}
        className="luxury-card-dark space-y-4 rounded-2xl p-6 lg:col-span-5"
      >
        <h2 className="font-display text-2xl font-semibold">
          Add Admin Team Member
        </h2>
        <p className="text-xs text-[#A8A29E]">
          Roles: <strong>super_admin</strong> (full access),{" "}
          <strong>manager</strong> (enquiries, vendors, owners, gallery),{" "}
          <strong>editor</strong> (gallery &amp; testimonials).
        </p>
        <div>
          <label className={labelCls}>Full Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Role</label>
          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "super_admin" | "manager" | "editor")
            }
            className={inputCls}
          >
            <option value="manager">manager</option>
            <option value="editor">editor</option>
            <option value="super_admin">super_admin</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Password (8+ chars)</label>
          <input
            required
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          className="min-h-10 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
        >
          Create Admin Account
        </button>
      </form>

      <div className="space-y-3 lg:col-span-7">
        {adminUsers.map((u) => (
          <div
            key={u.id}
            className="luxury-card-dark flex items-center justify-between rounded-2xl p-5"
          >
            <div>
              <p className="font-semibold text-[#FAF8F5]">{u.name}</p>
              <p className="text-xs text-[#A8A29E]">{u.email}</p>
            </div>
            <span className="rounded-full border border-[#C9A962]/40 px-3 py-1 text-xs font-semibold text-[#E8D08B]">
              {u.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
