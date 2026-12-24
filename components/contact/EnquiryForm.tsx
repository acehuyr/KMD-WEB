"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormStatus } from "@/components/forms/FormStatus";
import { submitEnquiry, type EnquiryFormState } from "@/app/contact/actions";
import { SITE_CONTACT } from "@/content/contact";

const PROJECT_TYPE_OPTIONS = [
  { label: "Residential", value: "Residential" },
  { label: "Commercial", value: "Commercial" },
  { label: "Hospitality", value: "Hospitality" },
  { label: "Turnkey Interior", value: "Turnkey Interior" },
  { label: "Carpentry", value: "Carpentry" },
  { label: "Other", value: "Other" },
];

const initialState: EnquiryFormState = { status: "idle", message: "" };

export function EnquiryForm() {
  const [state, formAction, pending] = useActionState(
    async (previous: EnquiryFormState, data: FormData): Promise<EnquiryFormState> => {
      try {
        return await submitEnquiry(previous, data);
      } catch {
        // A network interruption or server timeout must not crash the form
        // or claim that delivery succeeded. Keep the visitor's draft.
        return {
          status: "error",
          message: `We couldn't confirm whether your enquiry was sent. Your details are still here. Please contact us on ${SITE_CONTACT.phoneDisplay} or email ${SITE_CONTACT.email} before trying again.`,
        };
      }
    },
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [isTakingLonger, setIsTakingLonger] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => setIsTakingLonger(true), 8000);
    return () => window.clearTimeout(timer);
  }, [pending]);

  // React resets a form after every action, which would wipe a long
  // message when sending fails. Submitting through a transition skips
  // that reset, so the form is only cleared once the enquiry is received.
  // (Without JavaScript, `action` still posts the form normally.)
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setIsTakingLonger(false);
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    if (state.status !== "idle") {
      feedbackRef.current?.focus({ preventScroll: true });
      feedbackRef.current?.scrollIntoView({ behavior: "instant", block: "nearest" });
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} className="enquiry-form flex flex-col gap-10">
      <div><h2 className="subheading">Send a project enquiry</h2><p className="note mt-2">Only your name, phone, email and message are needed. The rest helps us give you a better first answer.</p></div>
      {/* Spam trap: invisible to people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <FormField label="Name" name="name" autoComplete="name" required placeholder="Your full name" />
        <FormField label="Phone" name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@email.com"
          className="sm:col-span-2"
        />
        <FormField
          label="Project location"
          name="projectLocation"
          placeholder="e.g. Bandra West, Mumbai"
        />
        <FormField
          as="select"
          label="Project type"
          name="projectType"
          placeholder="Select a project type"
          options={PROJECT_TYPE_OPTIONS}
        />
        <FormField
          label="Approximate area"
          name="approximateArea"
          placeholder="e.g. 1,200 sq ft"
        />
        <FormField
          label="Estimated budget"
          name="estimatedBudget"
          placeholder="Optional"
        />
        <FormField
          label="Expected start date"
          name="expectedStartDate"
          type="date"
          className="sm:col-span-2"
        />
      </div>

      <FormField
        as="textarea"
        label="Message"
        name="message"
        required
        rows={5}
        placeholder="Tell us about your space and what you're planning."
      />

      <ConsentField>I agree that KMD Interiors may use these details to answer my enquiry.</ConsentField>

      <div className="flex flex-col gap-6">
        <button type="submit" disabled={pending} className="button w-fit">
          {pending ? "Sending your enquiry…" : "Send project enquiry"}
        </button>

        <FormStatus
          ref={feedbackRef}
          tone={pending ? "pending" : state.status === "idle" ? "none" : state.status}
          title={pending ? "Sending your enquiry" : state.status === "success" ? "Your enquiry has been sent" : "Your enquiry has not been sent"}
        >
          {!pending ? state.message : isTakingLonger ? "This is taking a little longer. Please keep this page open." : "Please wait a moment. You don’t need to press the button again."}
        </FormStatus>
      </div>
    </form>
  );
}
