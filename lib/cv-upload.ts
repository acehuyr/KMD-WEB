/**
 * CV upload rules, shared by the careers form in the browser and its
 * server action. Vercel refuses request bodies over 4.5 MB, so a 4 MB CV
 * leaves room for the rest of the form (see next.config.ts).
 */
export const CV_MAX_MB = 4;
export const CV_MAX_BYTES = CV_MAX_MB * 1024 * 1024;
export const CV_ACCEPT = ".pdf,application/pdf";
