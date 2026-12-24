/** Set by the tick box in components/forms/ConsentField.tsx. */
export const hasConsent = (formData: FormData) => formData.get("consent") === "yes";

export const CONSENT_MISSING = "Please tick the box to agree to how we use your details, then send the form again.";
