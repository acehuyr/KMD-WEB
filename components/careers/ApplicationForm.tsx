"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormStatus } from "@/components/forms/FormStatus";
import { submitApplication, type ApplicationFormState } from "@/app/careers/actions";
import { CV_ACCEPT, CV_MAX_BYTES, CV_MAX_MB } from "@/lib/cv-upload";
import { SITE_CONTACT } from "@/content/contact";

const initialState: ApplicationFormState = { status: "idle", message: "" };

// Flags a CV that isn't a PDF, or is too big, as soon as it's chosen. The
// server checks both again; past its size limit the request would fail
// outright instead of returning a message.
function checkCv(event: FormEvent<HTMLFormElement>) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || input.name !== "cv") return;
  const file = input.files?.[0];
  input.setCustomValidity(
    !file
      ? ""
      : !file.name.toLowerCase().endsWith(".pdf")
        ? "Your CV must be a PDF file. Please save it as a PDF and choose it again."
        : file.size > CV_MAX_BYTES
          ? `Your CV is larger than ${CV_MAX_MB} MB. Please choose a smaller file.`
          : ""
  );
  input.reportValidity();
}

export function ApplicationForm() {
  const [state, formAction, pending] = useActionState(
    async (previous: ApplicationFormState, data: FormData): Promise<ApplicationFormState> => {
      try {
        return await submitApplication(previous, data);
      } catch {
        // A network interruption or server timeout must not crash the form
        // or claim that the application was sent. Keep the applicant's draft.
        return {
          status: "error",
          message: `We couldn't confirm whether your application was sent. Your details are still here. Please email your CV to ${SITE_CONTACT.email} before trying again.`,
        };
      }
    },
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [readError, setReadError] = useState("");

  // React resets a form after every action, which would wipe the
  // applicant's answers and CV when sending fails. Submitting through a
  // transition skips that reset, so the form is only cleared once the
  // application is received, as in the contact form.
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setReadError("");
    const formData = new FormData(event.currentTarget);

    // Send an in-memory copy of the CV. A file the browser can't read (kept
    // only in OneDrive, Google Drive or iCloud, or edited after it was
    // chosen) otherwise fails the whole request before it reaches the
    // server, and the applicant only hears "couldn't confirm".
    const cv = formData.get("cv");
    if (cv instanceof File && cv.name !== "") {
      try {
        const bytes = await cv.arrayBuffer();
        if (bytes.byteLength === 0) throw new Error("Empty file");
        formData.set("cv", new File([bytes], cv.name, { type: cv.type }));
      } catch {
        setReadError(
          "We couldn't open your CV file. If it's saved in OneDrive, Google Drive or iCloud, download it to your device first, then choose it again."
        );
        return;
      }
    }

    startTransition(() => formAction(formData));
  };
  const feedback: ApplicationFormState = readError ? { status: "error", message: readError } : state;

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  useEffect(() => {
    if (state.status === "idle" && !readError) return;
    feedbackRef.current?.focus({ preventScroll: true });
    feedbackRef.current?.scrollIntoView({ behavior: "instant", block: "nearest" });
  }, [state, readError]);

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} onChange={checkCv} className="flex flex-col gap-10">
      {/* Spam trap: invisible to people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <FormField label="Name" name="name" autoComplete="name" required placeholder="Your full name" />
        <FormField label="Email" name="email" type="email" autoComplete="email" required placeholder="you@email.com" />
        <FormField label="Phone" name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
        <FormField
          label="Role you are interested in"
          name="role"
          placeholder="e.g. Interior Designer"
        />
        <FormField
          label="Experience"
          name="experience"
          placeholder="e.g. 3 years"
        />
        <FormField
          as="file"
          label={`Your CV (PDF, up to ${CV_MAX_MB} MB)`}
          name="cv"
          accept={CV_ACCEPT}
        />
      </div>

      <FormField
        as="textarea"
        label="Message"
        name="message"
        rows={5}
        placeholder="The work you have done and the work you would like to do."
      />

      <ConsentField>I agree that KMD Interiors may keep these details and my CV to consider me for current and future roles.</ConsentField>

      <div className="flex flex-col gap-6">
        <button type="submit" disabled={pending} className="button w-fit">
          {pending ? "Sending…" : "Submit application"}
        </button>

        <FormStatus
          ref={feedbackRef}
          tone={pending ? "pending" : feedback.status === "idle" ? "none" : feedback.status}
          title={pending ? "Sending your application" : feedback.status === "success" ? "Your application has been sent" : "Your application has not been sent"}
        >
          {pending ? "Please wait while your details and CV upload. You don’t need to press the button again." : feedback.message}
        </FormStatus>
      </div>
    </form>
  );
}
