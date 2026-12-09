/* Where an enquiry came from, for the CRM lead.

   Campaign tags (utm_*) are on the page a visitor lands on, not on /contact,
   so the first landing of each visit is saved in sessionStorage and sent with
   the form. Nothing is stored beyond the browser tab's session, and nothing is
   sent anywhere except with the enquiry itself. */

const KEY = "srg-attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type Attribution = Partial<Record<(typeof UTM)[number], string>> & {
  /** First page of the visit, e.g. "/zoho/zoho-crm". */
  landingPage?: string;
  /** Site the visitor came from, if it wasn't this one. */
  referrer?: string;
  /** Page the form was sent from. */
  formPage?: string;
};

const clip = (v: string) => v.slice(0, 300);

/** Runs on every page load. Keeps the first landing of the visit. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data: Attribution = { landingPage: clip(window.location.pathname) };
    for (const k of UTM) {
      const v = params.get(k);
      if (v) data[k] = clip(v);
    }
    const ref = document.referrer;
    if (ref && new URL(ref).host !== window.location.host) data.referrer = clip(ref);
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage blocked (private mode, strict settings): send what the URL has.
  }
}

export function readAttribution(): Attribution {
  let stored: Attribution = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {}
  // Tags on the contact page itself win, e.g. a link straight from an email.
  const params = new URLSearchParams(window.location.search);
  const current: Attribution = {};
  for (const k of UTM) {
    const v = params.get(k);
    if (v) current[k] = clip(v);
  }
  return { ...stored, ...current, formPage: clip(window.location.pathname) };
}
