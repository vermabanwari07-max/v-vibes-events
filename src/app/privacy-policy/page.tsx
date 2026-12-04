import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for V Vibes Events & Services, Jaipur, Rajasthan.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#0A0908] pt-28 pb-20 text-[#FAF8F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
          Legal &amp; Compliance
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D6D3D1]">
          <p>
            V Vibes Events &amp; Services (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
            &ldquo;us&rdquo;), based in Jaipur, Rajasthan, India, respects your
            privacy and is committed to protecting personal and business details
            submitted through our website.
          </p>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an event enquiry or a vendor registration form, we
              collect the contact, event, and business details you provide (such
              as name, mobile number, email address, event date, location, and
              uploaded vendor portfolio documents).
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              We use submitted information strictly to prepare event proposals,
              coordinate vendors and services on your behalf, review vendor
              onboarding applications, and communicate updates regarding your
              enquiry. We do not sell personal information to third parties.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              3. Contact for Privacy Requests
            </h2>
            <p className="mt-2">
              To update or delete your submitted enquiry or vendor profile, please
              call 0141-4014373 / 9314429277 or email myvelvetvibes01@gmail.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
