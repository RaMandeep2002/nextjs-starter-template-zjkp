/* The contact form asks for the visitor's website instead of a company name.
   Shared by the form and the server so both accept the same input. */

const WEBSITE =
  /^(https?:\/\/)?(www\.)?([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d{1,5})?(\/\S*)?$/i;

/** acme.com, www.acme.co.uk, https://acme.com/about and so on. */
export function isWebsite(value: string) {
  return WEBSITE.test(value.trim());
}

/** The bare address, used as the CRM company name: "https://www.Acme.com/" -> "acme.com". */
export function websiteName(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/[/?#].*$/, "")
    .toLowerCase();
}

/** A full link for the CRM Website field: "acme.com" -> "https://acme.com". */
export function websiteUrl(value: string) {
  const v = value.trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}
