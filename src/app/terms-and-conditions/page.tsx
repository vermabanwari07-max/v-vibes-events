import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for V Vibes Events & Services, Jaipur.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#0A0908] pt-28 pb-20 text-[#FAF8F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
          Legal &amp; Compliance
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D6D3D1]">
          <p>
            Welcome to V Vibes Events &amp; Services. By using our website,
            submitting an event enquiry, or applying to join our vendor network,
            you agree to the following general terms.
          </p>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              1. Event Enquiries &amp; Bookings
            </h2>
            <p className="mt-2">
              Submitting an online enquiry initiates a consultation and quotation
              process. Event dates, venues, artists, and vendor allocations are
              confirmed only upon formal written agreement and booking advance as
              specified in the client proposal.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              2. Vendor Network Onboarding
            </h2>
            <p className="mt-2">
              Vendor registrations are subject to quality verification and admin
              approval. V Vibes Events &amp; Services reserves the right to
              approve, suspend, or remove vendor listings to maintain service
              standards.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              3. Jurisdiction
            </h2>
            <p className="mt-2">
              All agreements and disputes are subject to the jurisdiction of
              courts in Jaipur, Rajasthan, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
