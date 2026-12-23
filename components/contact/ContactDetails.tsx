import type { ReactNode } from "react";
import { SITE_CONTACT, SITE_CONTACT_WHATSAPP_HREF } from "@/content/contact";

export function ContactDetails() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-8 border-t border-rule pt-8">
        <ContactRow label="Call">
          <a href={`tel:${SITE_CONTACT.phoneTel}`} className="subheading text-link w-fit">{SITE_CONTACT.phoneDisplay}</a>
        </ContactRow>
        <ContactRow label="Email">
          <a href={`mailto:${SITE_CONTACT.email}`} className="subheading text-link w-fit">{SITE_CONTACT.email}</a>
        </ContactRow>
      </div>
      <a href={SITE_CONTACT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="button-outline w-fit">Message us on WhatsApp</a>
    </div>
  );
}

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="field-label">{label}</h2>
      {children}
    </div>
  );
}
