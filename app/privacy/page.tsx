import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_CONTACT } from "@/content/contact";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * The privacy policy. It describes what the code actually does, so change
 * it in the same commit as anything that affects personal information:
 * form fields (app/contact, app/careers), where submissions go
 * (lib/enquiry-delivery.ts), third-party embeds (components/contact/
 * OfficeMap.tsx), analytics or cookies, or the hosting provider.
 */
const LAST_UPDATED = { iso: "2026-12-23", display: "23 December 2026" };

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "What personal information the KMD Interiors website collects through its enquiry and careers forms, who handles it, how long it is kept and how to have it corrected or deleted.",
  path: "/privacy",
  photoId: "corridor-fitted-joinery",
});

const EMAIL_LINK = <a href={`mailto:${SITE_CONTACT.email}`} className="text-link">{SITE_CONTACT.email}</a>;

const COLLECTED = [
  {
    source: "Enquiry form",
    what: "Your name, phone number, email address and message. If you choose to add them: the project’s location, type, area, budget and start date.",
    why: "To reply to you and to prepare a plan or quotation.",
  },
  {
    source: "Careers form",
    what: "Your name, email address and phone number. If you choose to add them: the role you want, your experience, a message and your CV.",
    why: "To consider you for a role now, and for suitable roles that open later.",
  },
  {
    source: "Calls, emails and WhatsApp messages",
    what: "Your contact details and whatever you tell us or send us.",
    why: "To answer you and to carry out any work you ask us to do.",
  },
  {
    source: "Visiting the website",
    what: "Your IP address, browser type and the pages requested, which our hosting provider processes as it delivers the site.",
    why: "To show you the pages and to keep the site secure.",
  },
];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>This website belongs to KMD Interiors Pvt. Ltd. (“KMD”, “we”), {SITE_CONTACT.officeLines.join(", ")}. We decide how and why the personal information described here is used, and we are responsible for it.</p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect and why",
    body: (
      <>
        <table className="policy-table">
          <caption className="sr-only">Personal information collected, by source</caption>
          <thead><tr><th scope="col">Where it comes from</th><th scope="col">What we receive</th><th scope="col">Why we need it</th></tr></thead>
          <tbody>
            {COLLECTED.map((row) => (
              <tr key={row.source}>
                <th scope="row">{row.source}</th>
                <td data-label="What we receive">{row.what}</td>
                <td data-label="Why we need it">{row.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Please do not put Aadhaar, PAN, bank or health details in a form or a CV. We do not need them to answer an enquiry or consider an application.</p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Your consent",
    body: (
      <>
        <p>Both forms ask you to tick a box before anything is sent. We use what you send only for the purpose written beside that box.</p>
        <p>You can withdraw your consent at any time by emailing {EMAIL_LINK}. We will then stop using your information and delete it, unless the law requires us to keep it. Withdrawing does not affect anything we did before you wrote to us.</p>
      </>
    ),
  },
  {
    id: "who-handles-it",
    title: "Who else handles it",
    body: (
      <>
        <p>Our own staff see your information when they need it to answer you. Two companies also process it for us:</p>
        <ul>
          <li><strong>Google</strong> runs our company email, where both forms are delivered. Enquiries may also be saved in a private Google Sheet.</li>
          <li><strong>Vercel</strong> hosts this website and passes each form on to our email.</li>
        </ul>
        <p>Both may store or process information on servers outside India.</p>
        <p>We do not sell or rent personal information. We give it to anyone else only if you ask us to, or if the law requires it.</p>
      </>
    ),
  },
  {
    id: "cookies-and-maps",
    title: "Cookies, maps and links",
    body: (
      <>
        <p>This website does not set cookies, and it has no advertising or analytics trackers.</p>
        <p>The map on our <Link href="/contact" className="text-link">contact page</Link> comes from Google. It loads only if you press “Show the map”. Google then receives your IP address and may set its own cookies, under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-link">Google privacy policy</a>.</p>
        <p>Links to Google Maps and WhatsApp open those services, which have their own privacy policies.</p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <ul>
        <li><strong>Enquiries</strong> are kept while we are discussing your project. If you become a client, they are kept with the project’s records for as long as contract and tax law requires.</li>
        <li><strong>Job applications</strong> and CVs are kept on file so that we can contact you about later roles.</li>
        <li>In either case, you can ask us to delete your information sooner.</li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what information we hold about you and who has received it</li>
          <li>correct it, complete it or bring it up to date</li>
          <li>delete it</li>
          <li>record someone you nominate to use these rights if you die or are unable to use them yourself.</li>
        </ul>
        <p>Email {EMAIL_LINK} from the address you used on the form, or call <span className="whitespace-nowrap">{SITE_CONTACT.phoneDisplay}</span>. We may ask a question or two to confirm that the information is yours. We will answer within one month.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>Forms are sent over an encrypted connection and arrive in a password-protected company mailbox. No system is completely secure. If a breach affects your information, we will tell you and the authorities as the law requires.</p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>This website is meant for adults. We do not knowingly collect information from anyone under 18. If you think a child has sent us their details, please tell us and we will delete them.</p>
    ),
  },
  {
    id: "questions",
    title: "Questions and complaints",
    body: (
      <>
        <p>Please write to us first, so that we can put things right:</p>
        <address className="not-italic">
          KMD Interiors Pvt. Ltd. (Privacy)<br />
          {SITE_CONTACT.officeLines.map((line) => <span key={line}>{line}<br /></span>)}
          {EMAIL_LINK}<br />
          <a href={`tel:${SITE_CONTACT.phoneTel}`} className="text-link">{SITE_CONTACT.phoneDisplay}</a>
        </address>
        <p>If you are not satisfied with our answer, you can complain to the Data Protection Board of India under the Digital Personal Data Protection Act, 2023, as its provisions come into force.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>When we change how we handle personal information, we will update this page and the date at the top. If we want to use information you have already given us for a new purpose, we will ask you first.</p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <article className="wrapper policy">
      <header className="policy-head">
        <h1 className="display">Privacy policy</h1>
        <p className="note">Last updated <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.display}</time></p>
        <div className="policy-summary">
          <p>We receive only what you type into our forms or send us directly. We use it to answer you or to consider you for a job.</p>
          <p>We do not track you or sell your information. To see, correct or delete what we hold, email {EMAIL_LINK}.</p>
        </div>
      </header>
      <div className="policy-layout">
        <nav aria-labelledby="policy-contents" className="policy-contents">
          <h2 id="policy-contents" className="field-label">On this page</h2>
          <ul>{SECTIONS.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul>
        </nav>
        <div className="policy-body">
          {SECTIONS.map(({ id, title, body }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <h2 id={`${id}-heading`} className="subheading">{title}</h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
