"use server";

import { SITE_CONTACT } from "@/content/contact";
import { CV_MAX_BYTES, CV_MAX_MB } from "@/lib/cv-upload";
import { deliverApplication, type Application, type Attachment } from "@/lib/enquiry-delivery";

export type ApplicationFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

const FIELDS: (keyof Application)[] = ["name", "email", "phone", "role", "experience", "message"];
const REQUIRED_FIELDS = ["name", "email", "phone"] as const;
const MAX_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A CV is accepted by its first bytes as well as its name, so a file of
// another kind renamed to .pdf is refused.
const CV_TYPES = [
  { extension: ".pdf", contentType: "application/pdf", signature: [0x25, 0x50, 0x44, 0x46] },
  {
    extension: ".docx",
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    signature: [0x50, 0x4b, 0x03, 0x04],
  },
  { extension: ".doc", contentType: "application/msword", signature: [0xd0, 0xcf, 0x11, 0xe0] },
];

const SUCCESS = "Thank you — we've received your application and will be in touch.";
const FALLBACK = `Sorry — your application couldn't be sent just now. Please email your CV to ${SITE_CONTACT.email}.`;

/**
 * Validates a job application and emails it to the studio with the CV
 * attached — see lib/enquiry-delivery.ts and .env.example for setup.
 *
 * The applicant is only told their application was received when the
 * email was accepted. Otherwise they are asked to email their CV, so
 * nothing is silently lost.
 */
export async function submitApplication(
  _prevState: ApplicationFormState,
  formData: FormData
): Promise<ApplicationFormState> {
  // Honeypot: a field hidden from people. Bots fill every input; pretend
  // it worked so they don't retry, but send nothing.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", message: SUCCESS };
  }

  const application = Object.fromEntries(
    FIELDS.map((field) => [field, String(formData.get(field) ?? "").trim()])
  ) as Application;

  if (REQUIRED_FIELDS.some((field) => application[field] === "")) {
    return { status: "error", message: "Please fill in your name, email and phone number." };
  }
  if (!EMAIL_PATTERN.test(application.email)) {
    return { status: "error", message: "Please check your email address." };
  }
  if (
    application.message.length > MAX_MESSAGE_LENGTH ||
    FIELDS.some((field) => field !== "message" && application[field].length > MAX_LENGTH)
  ) {
    return { status: "error", message: "Some of your answers are too long — please shorten them and try again." };
  }

  let cv: Attachment | null = null;
  const file = formData.get("cv");
  if (file instanceof File && file.size > 0) {
    if (file.size > CV_MAX_BYTES) {
      return {
        status: "error",
        message: `Your CV is larger than ${CV_MAX_MB} MB. Please upload a smaller file, or email it to ${SITE_CONTACT.email}.`,
      };
    }
    const content = Buffer.from(await file.arrayBuffer());
    const fileName = file.name.toLowerCase();
    const type = CV_TYPES.find(
      (candidate) =>
        fileName.endsWith(candidate.extension) &&
        candidate.signature.every((byte, index) => content[index] === byte)
    );
    if (!type) {
      return { status: "error", message: "Your CV must be a PDF or Word file (.pdf, .doc or .docx)." };
    }
    // Named after the applicant rather than trusting the uploaded file name.
    const person = application.name.replace(/[^\p{L}\p{N} .-]/gu, "").trim().slice(0, 80) || "Applicant";
    cv = { filename: `${person} CV${type.extension}`, content, contentType: type.contentType };
  }

  const result = await deliverApplication(application, cv);
  if (result !== "delivered") {
    return { status: "error", message: FALLBACK };
  }

  return { status: "success", message: SUCCESS };
}
