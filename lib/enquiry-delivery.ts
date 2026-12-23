import nodemailer from "nodemailer";

/**
 * Where a website enquiry goes once it has been validated: an email to
 * the studio, and a row in a Google Sheet (which opens in Excel via
 * File → Download → .xlsx). Each channel switches itself on when its
 * environment variables are set — see .env.example — so either can be
 * used alone. Job applications go by email only, with the CV attached
 * (deliverApplication), because the sheet can't hold a file.
 *
 * Server-only: this reads mail and webhook secrets from the environment.
 * Import it from server actions, never from a client component.
 */

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  approximateArea: string;
  estimatedBudget: string;
  expectedStartDate: string;
  message: string;
};

const LABELS: Record<keyof Enquiry, string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  projectLocation: "Project location",
  projectType: "Project type",
  approximateArea: "Approximate area",
  estimatedBudget: "Estimated budget",
  expectedStartDate: "Expected start date",
  message: "Message",
};

// Both forms refuse a submission without consent (lib/consent.ts). Saying so
// in the email leaves KMD a dated record of it.
const CONSENT_ROW: [string, string] = ["Consent", "Given on the form, under the website’s privacy policy"];

type Channel = { name: string; send: (enquiry: Enquiry) => Promise<void> };

function env(key: string) {
  return process.env[key]?.trim() ?? "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** The plain-text and HTML body shared by every email the website sends. */
function emailBody(title: string, rows: [label: string, value: string][], replyName: string) {
  const filled = rows.filter(([, value]) => value);
  const text = filled.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#292e25">
      <h2 style="font-weight:normal;margin:0 0 16px">${title}</h2>
      <table cellpadding="8" style="border-collapse:collapse">
        ${filled.map(([label, value]) => `
          <tr style="border-bottom:1px solid #dcd2c2;vertical-align:top">
            <td style="color:#8c6f4e;white-space:nowrap">${label}</td>
            <td style="white-space:pre-wrap">${escapeHtml(value)}</td>
          </tr>`).join("")}
      </table>
      <p style="color:#4c5145;margin-top:20px">Reply to this email to answer ${escapeHtml(replyName)} directly.</p>
    </div>`;
  return { text, html };
}

export function buildEnquiryEmail(enquiry: Enquiry) {
  const keys = Object.keys(LABELS) as (keyof Enquiry)[];
  const { text, html } = emailBody("New enquiry from the website", [...keys.map((key): [string, string] => [LABELS[key], enquiry[key]]), CONSENT_ROW], enquiry.name);
  const subject = `New enquiry: ${enquiry.name}${enquiry.projectType ? ` (${enquiry.projectType})` : ""}`;
  return { subject, text, html };
}

/** The SMTP account that sends website email (Gmail by default), or null if it isn't set up. */
function mailer() {
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASS");
  const to = env("ENQUIRY_TO_EMAIL");
  if (!user || !pass || !to) return null;

  const port = Number(env("SMTP_PORT") || 465);
  const transport = nodemailer.createTransport({
    host: env("SMTP_HOST") || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    // nodemailer waits up to 2 minutes to connect, far past a serverless
    // function's time limit, so a stuck connection killed the request and
    // crashed the page. It picks the mail server's address at random from
    // its IPv4 and IPv6 ones, and where IPv6 isn't routed (as on Vercel)
    // the connection just hangs. Giving up after a few seconds moves on to
    // the next address, well inside maxDuration in app/contact/page.tsx
    // and app/careers/page.tsx.
    connectionTimeout: 5_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  // Gmail only sends as the signed-in account; the visitor goes in
  // Reply-To so answering the email reaches them.
  const addresses = (name: string, email: string) => ({
    from: { name: "KMD Interiors Website", address: user },
    to,
    replyTo: { name, address: email },
  });

  return { transport, addresses };
}

/** Email to the studio. */
function emailChannel(): Channel | null {
  const mail = mailer();
  if (!mail) return null;

  return {
    name: "email",
    async send(enquiry) {
      const { subject, text, html } = buildEnquiryEmail(enquiry);
      await mail.transport.sendMail({ ...mail.addresses(enquiry.name, enquiry.email), subject, text, html });
    },
  };
}

/** A row in a Google Sheet, via the Apps Script in integrations/google-sheet-enquiries.gs. */
function sheetChannel(): Channel | null {
  const url = env("ENQUIRY_SHEET_WEBHOOK_URL");
  const secret = env("ENQUIRY_SHEET_SECRET");
  if (!url || !secret) return null;

  return {
    name: "sheet",
    async send(enquiry) {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, enquiry }),
        signal: AbortSignal.timeout(15000),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) {
        throw new Error(`Sheet webhook failed: ${response.status} ${result?.error ?? "unexpected response"}`);
      }
    },
  };
}

/**
 * Sends the enquiry down every configured channel at once. Delivered if
 * at least one channel succeeded — an enquiry saved to the sheet isn't
 * lost just because the email bounced, and vice versa. Failures are
 * logged for the server logs.
 */
export async function deliverEnquiry(enquiry: Enquiry): Promise<"delivered" | "failed" | "not-configured"> {
  const channels = [emailChannel(), sheetChannel()].filter((channel): channel is Channel => channel !== null);
  if (channels.length === 0) {
    console.error("[enquiry] No delivery channel configured — set the SMTP_* or ENQUIRY_SHEET_* variables (see .env.example).");
    return "not-configured";
  }

  const results = await Promise.allSettled(channels.map((channel) => channel.send(enquiry)));
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(`[enquiry] ${channels[index].name} delivery failed:`, result.reason);
    }
  });
  return results.some((result) => result.status === "fulfilled") ? "delivered" : "failed";
}

export type Application = {
  name: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  message: string;
};

const APPLICATION_LABELS: Record<keyof Application, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  role: "Role",
  experience: "Experience",
  message: "Message",
};

export type Attachment = { filename: string; content: Buffer; contentType: string };

/** Emails a job application to the studio, with the CV attached when there is one. */
export async function deliverApplication(
  application: Application,
  cv: Attachment | null
): Promise<"delivered" | "failed" | "not-configured"> {
  const mail = mailer();
  if (!mail) {
    console.error("[application] Email isn't configured — set the SMTP_* variables (see .env.example).");
    return "not-configured";
  }

  const keys = Object.keys(APPLICATION_LABELS) as (keyof Application)[];
  const rows: [string, string][] = keys.map((key) => [APPLICATION_LABELS[key], application[key]]);
  rows.push(["CV", cv ? `Attached as ${cv.filename}` : "Not attached"], CONSENT_ROW);
  const { text, html } = emailBody("New job application from the website", rows, application.name);
  const subject = `Job application: ${application.name}${application.role ? ` (${application.role})` : ""}`;

  try {
    await mail.transport.sendMail({
      ...mail.addresses(application.name, application.email),
      subject,
      text,
      html,
      attachments: cv ? [cv] : [],
    });
    return "delivered";
  } catch (error) {
    console.error("[application] Email delivery failed:", error);
    return "failed";
  }
}
