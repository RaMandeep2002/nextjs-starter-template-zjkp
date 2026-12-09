/* International phone numbers for the contact form. The form and the API use
   the same rule, so a number the form accepts is never rejected later.

   A number must start with + and the country code, and hold 8 to 15 digits in
   all (the E.164 limit). Spaces, dashes, dots and brackets are allowed while
   typing and stripped before the number is stored. */

const ALLOWED = /^\+[\d\s().-]+$/;

export const phoneHint = "Start with + and your country code, e.g. +1 or +91";

export function isInternationalPhone(value: string) {
  const v = value.trim();
  if (!ALLOWED.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 && digits[0] !== "0";
}

/** "+1 (323) 345-1018" -> "+13233451018". Call only on a valid number. */
export function toE164(value: string) {
  return `+${value.replace(/\D/g, "")}`;
}

/** A tel: link as bare digits, which every phone and dialler reads. */
export const telHref = (value: string) => `tel:+${value.replace(/\D/g, "")}`;
