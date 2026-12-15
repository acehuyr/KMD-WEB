import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { SplitWords } from "@/components/motion/SplitWords";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with KMD Interiors Pvt. Ltd.: interior design, turnkey contracting and carpentry from Santacruz West, Mumbai. Call, WhatsApp or send a project enquiry.",
};

// The enquiry form's server action runs under this page's time limit.
// Sending through Gmail takes a few seconds, more if a mail server address
// has to be retried (lib/enquiry-delivery.ts), so allow a minute rather
// than the platform default.
export const maxDuration = 60;

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-heading" className="wrapper page-head pb-[var(--space-section)]">
        <h1 id="contact-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text="Tell us about your project and we will come back with a plan." /></h1>
        <p className="lede" data-reveal="fade">Share your drawings, scope and target schedule. We take on projects in India and abroad.</p>
        <div className="mt-16 grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-24">
          <ContactDetails />
          <EnquiryForm />
        </div>
      </section>
      <OfficeMap />
    </>
  );
}
