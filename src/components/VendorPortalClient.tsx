"use client";

import React, { useState, useRef } from "react";
import {
  CheckCircle2,
  Loader2,
  Upload,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { VENDOR_CATEGORIES } from "@/lib/catalog";

export interface PublicVendorCard {
  id: number;
  business_name: string;
  city: string;
  category: string;
  services_offered: string;
  experience: string;
  social_link: string;
  portfolio_url: string;
  description: string;
  featured: number;
}

export function VendorPortalClient({
  approvedVendors,
  directoryEnabled,
}: {
  approvedVendors: PublicVendorCard[];
  directoryEnabled: boolean;
}) {
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Jaipur");
  const [businessAddress, setBusinessAddress] = useState("");
  const [category, setCategory] = useState<string>(VENDOR_CATEGORIES[0]);
  const [servicesOffered, setServicesOffered] = useState("");
  const [experience, setExperience] = useState("");
  const [socialLink, setSocialLink] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [description, setDescription] = useState("");

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [directoryCategory, setDirectoryCategory] = useState("All");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("scope", "portfolio");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Portfolio upload failed.");
      } else {
        setPortfolioUrl(data.url);
        setUploadedFileName(file.name);
      }
    } catch {
      setUploadError("Network error while uploading portfolio.");
    } finally {
      setUploading(false);
    }
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const nextErrors: Record<string, string> = {};

    if (businessName.trim().length < 2) nextErrors.businessName = "Business/Company Name is required.";
    if (ownerName.trim().length < 2) nextErrors.ownerName = "Owner Name is required.";
    if (contactPerson.trim().length < 2) nextErrors.contactPerson = "Contact Person is required.";
    if (mobile.trim().length < 8) nextErrors.mobile = "Valid Mobile Number is required.";
    if (whatsapp.trim().length < 8) nextErrors.whatsapp = "Valid WhatsApp Number is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Valid Email Address is required.";
    }
    if (city.trim().length < 2) nextErrors.city = "City is required.";
    if (businessAddress.trim().length < 4) nextErrors.businessAddress = "Business Address is required.";
    if (servicesOffered.trim().length < 3) nextErrors.servicesOffered = "Services Offered is required.";
    if (experience.trim().length < 1) nextErrors.experience = "Experience is required.";
    if (description.trim().length < 10) {
      nextErrors.description = "Please provide a short business description (10+ characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: businessName.trim(),
          ownerName: ownerName.trim(),
          contactPerson: contactPerson.trim(),
          mobile: mobile.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          city: city.trim(),
          businessAddress: businessAddress.trim(),
          category,
          servicesOffered: servicesOffered.trim(),
          experience: experience.trim(),
          socialLink: socialLink.trim(),
          portfolioUrl: portfolioUrl.trim(),
          description: description.trim(),
        }),
      });
      if (res.status === 404 || res.status === 405) {
        const waText = `Vendor Registration — V Vibes Events & Services\nBusiness: ${businessName}\nOwner: ${ownerName}\nCategory: ${category}\nCity: ${city}\nMobile: ${mobile}\nServices: ${servicesOffered}`;
        window.open(
          `https://wa.me/919314429277?text=${encodeURIComponent(waText)}`,
          "_blank",
          "noopener,noreferrer"
        );
        setSubmittedSuccess(true);
        setErrors({});
        setSubmitting(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Unable to submit registration. Please verify fields.");
        setSubmitting(false);
        return;
      }

      setSubmittedSuccess(true);
      setErrors({});
    } catch {
      setFormError("Network error while submitting vendor registration.");
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-[#E8D08B] mb-1.5";
  const inputClass =
    "w-full min-h-11 rounded-lg border border-[#C9A962]/30 bg-[#0A0908]/85 px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#A8A29E] focus:border-[#D4AF37] focus:outline-none";

  const filteredDirectory =
    directoryCategory === "All"
      ? approvedVendors
      : approvedVendors.filter((v) => v.category === directoryCategory);

  const errorEntries = Object.entries(errors);

  return (
    <div className="space-y-20">
      {/* Registration Form Section */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="luxury-card-dark sticky top-24 rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
              Partner Onboarding
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#FAF8F5]">
              Why Partner With V Vibes?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1]">
              Become a part of our growing vendor network and explore
              opportunities to work on exciting events with V Vibes Events &amp;
              Services.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#FAF8F5]">
              {[
                "Steady wedding, corporate & private event bookings",
                "Clear event briefs, timelines & single-point coordination",
                "Featured placement in our verified vendor directory upon approval",
                "Long-term partnerships across Jaipur, Rajasthan & destination events",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-[#C9A962]/25 bg-[#0A0908] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D08B]">
                21+ Active Categories
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A8A29E]">
                All registrations are reviewed by our operations team before
                public directory listing or event assignment.
              </p>
            </div>
          </div>
        </div>

        <div className="luxury-card-dark rounded-2xl p-6 sm:p-8 lg:col-span-8">
          {submittedSuccess ? (
            <div
              role="status"
              className="rounded-2xl border border-[#22C55E]/40 bg-[#0A0908]/80 p-8"
            >
              <CheckCircle2 className="h-10 w-10 text-[#22C55E]" aria-hidden="true" />
              <h3 className="font-display mt-4 text-3xl font-semibold text-[#FAF8F5]">
                Registration Submitted Successfully
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D6D3D1]">
                Thank you for applying to join the V Vibes Vendor Network under{" "}
                <strong className="text-[#E8D08B]">{category}</strong>. Your
                application for <strong className="text-[#FAF8F5]">{businessName}</strong>{" "}
                is now pending verification in our admin portal. Once approved,
                your profile becomes eligible for event assignments and our
                approved partner directory.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedSuccess(false);
                  setBusinessName("");
                  setOwnerName("");
                  setContactPerson("");
                  setMobile("");
                  setWhatsapp("");
                  setEmail("");
                  setBusinessAddress("");
                  setServicesOffered("");
                  setExperience("");
                  setSocialLink("");
                  setPortfolioUrl("");
                  setUploadedFileName("");
                  setDescription("");
                }}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-[#C9A962]/45 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:bg-white/5"
              >
                Register Another Business
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#FAF8F5]">
                  Vendor Registration Form
                </h2>
                <p className="mt-1 text-sm text-[#A8A29E]">
                  Complete your business profile below to apply for onboarding.
                </p>
              </div>

              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="rounded-xl border border-red-500/50 bg-red-950/30 p-4 text-sm text-red-200"
                >
                  <p className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Please complete the required fields:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a href={`#vendor-${field}`} className="underline">
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/50 bg-red-950/30 p-3.5 text-sm text-red-200"
                >
                  {formError}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vendor-businessName" className={labelClass}>
                    Business / Company Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-businessName"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      clearFieldError("businessName");
                    }}
                    placeholder="e.g., Royal Heritage Decorators"
                    className={inputClass}
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-red-400">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-ownerName" className={labelClass}>
                    Owner Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-ownerName"
                    type="text"
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      clearFieldError("ownerName");
                    }}
                    placeholder="Proprietor / Director name"
                    className={inputClass}
                  />
                  {errors.ownerName && (
                    <p className="mt-1 text-xs text-red-400">{errors.ownerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-contactPerson" className={labelClass}>
                    Contact Person <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-contactPerson"
                    type="text"
                    value={contactPerson}
                    onChange={(e) => {
                      setContactPerson(e.target.value);
                      clearFieldError("contactPerson");
                    }}
                    placeholder="Primary coordinator name"
                    className={inputClass}
                  />
                  {errors.contactPerson && (
                    <p className="mt-1 text-xs text-red-400">{errors.contactPerson}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-mobile" className={labelClass}>
                    Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      clearFieldError("mobile");
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className={inputClass}
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-400">{errors.mobile}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-whatsapp" className={labelClass}>
                    WhatsApp Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      clearFieldError("whatsapp");
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className={inputClass}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-email" className={labelClass}>
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="business@example.com"
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-city" className={labelClass}>
                    City <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      clearFieldError("city");
                    }}
                    placeholder="Jaipur"
                    className={inputClass}
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-red-400">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-category" className={labelClass}>
                    Vendor Category <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="vendor-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                  >
                    {VENDOR_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#141210] text-[#FAF8F5]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="vendor-businessAddress" className={labelClass}>
                  Business Address <span className="text-red-400">*</span>
                </label>
                <input
                  id="vendor-businessAddress"
                  type="text"
                  value={businessAddress}
                  onChange={(e) => {
                    setBusinessAddress(e.target.value);
                    clearFieldError("businessAddress");
                  }}
                  placeholder="Full office / venue address"
                  className={inputClass}
                />
                {errors.businessAddress && (
                  <p className="mt-1 text-xs text-red-400">{errors.businessAddress}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vendor-servicesOffered" className={labelClass}>
                    Services Offered <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-servicesOffered"
                    type="text"
                    value={servicesOffered}
                    onChange={(e) => {
                      setServicesOffered(e.target.value);
                      clearFieldError("servicesOffered");
                    }}
                    placeholder="e.g., Mandap decor, stage lighting, florals"
                    className={inputClass}
                  />
                  {errors.servicesOffered && (
                    <p className="mt-1 text-xs text-red-400">{errors.servicesOffered}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vendor-experience" className={labelClass}>
                    Experience <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="vendor-experience"
                    type="text"
                    value={experience}
                    onChange={(e) => {
                      setExperience(e.target.value);
                      clearFieldError("experience");
                    }}
                    placeholder="e.g., 7+ Years / 200+ Events"
                    className={inputClass}
                  />
                  {errors.experience && (
                    <p className="mt-1 text-xs text-red-400">{errors.experience}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vendor-socialLink" className={labelClass}>
                    Website / Social Media Link
                  </label>
                  <input
                    id="vendor-socialLink"
                    type="url"
                    value={socialLink}
                    onChange={(e) => setSocialLink(e.target.value)}
                    placeholder="https://instagram.com/yourhandle"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="vendor-portfolioFile" className={labelClass}>
                    Portfolio Upload (PDF, JPG, PNG, WEBP up to 8MB)
                  </label>
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="vendor-portfolioFile"
                      className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#C9A962]/50 bg-[#0A0908] px-3 py-2 text-xs font-medium text-[#E8D08B] hover:border-[#D4AF37]"
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {uploadedFileName
                              ? `Uploaded: ${uploadedFileName}`
                              : "Choose Portfolio File"}
                          </span>
                        </>
                      )}
                    </label>
                    <input
                      id="vendor-portfolioFile"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </div>
                  {uploadError && (
                    <p className="mt-1 text-xs text-red-400">{uploadError}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="vendor-description" className={labelClass}>
                  Business Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="vendor-description"
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    clearFieldError("description");
                  }}
                  placeholder="Describe your capacity, signature work, team strength, and service coverage..."
                  className={inputClass}
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-400">{errors.description}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || uploading}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8D08B] to-[#C9A962] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0A0908] transition hover:brightness-105 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Submitting Registration...</span>
                  </>
                ) : (
                  <span>Submit Registration</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Approved Public Vendor Directory */}
      {directoryEnabled && (
        <section id="directory" className="scroll-mt-24 border-t border-[#C9A962]/20 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
                Verified Partners
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#FAF8F5] sm:text-4xl">
                Approved Vendor Directory
              </h2>
              <p className="mt-2 text-sm text-[#D6D3D1]">
                Only partners verified and approved by V Vibes Events &amp; Services
                administrators appear here.
              </p>
            </div>
            <div>
              <label htmlFor="directory-filter" className="sr-only">
                Filter approved vendors by category
              </label>
              <select
                id="directory-filter"
                value={directoryCategory}
                onChange={(e) => setDirectoryCategory(e.target.value)}
                className="min-h-11 rounded-full border border-[#C9A962]/40 bg-[#141210] px-4 py-2 text-xs font-medium text-[#E8D08B]"
              >
                <option value="All">All Categories</option>
                {VENDOR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredDirectory.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#C9A962]/20 bg-[#141210] p-8 text-center text-sm text-[#A8A29E]">
              No approved vendors found in this category yet.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDirectory.map((vendor) => (
                <article key={vendor.id} className="luxury-card-dark rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A962]/30 bg-[#0A0908] px-3 py-1 text-[11px] font-semibold text-[#E8D08B]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      {vendor.category}
                    </span>
                    <span className="font-mono text-xs text-[#A8A29E]">
                      {vendor.experience}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#FAF8F5]">
                    {vendor.business_name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#C9A962]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{vendor.city}</span>
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#E7E5E4]">
                    Services: <span className="font-normal text-[#D6D3D1]">{vendor.services_offered}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A29E]">
                    {vendor.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {vendor.social_link && (
                      <a
                        href={vendor.social_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8D08B] hover:underline"
                      >
                        <span>Website / Social</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {vendor.portfolio_url && (
                      <a
                        href={vendor.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8D08B] hover:underline"
                      >
                        <span>View Portfolio</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
