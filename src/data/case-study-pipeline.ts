/* Client stories we could publish as case studies, once they are verified.
   NOTHING IN THIS FILE IS SHOWN ON THE SITE. It is a checklist for the team.

   To publish one:
   1. Get written approval for every item in its `verify` list.
   2. Write it up in projects.ts as kind "case-study", following the standard
      template described at the top of that file.
   3. Set `approvals` to exactly what the client agreed to. Anything not
      approved stays hidden: the anonymised profile replaces the name, and
      logos, screenshots, results and the quote are left out.
   4. Remove it from this list.

   Never publish client names, logos, screenshots, financial information,
   personal data, architecture details or testimonials without permission.
   Never invent results or present a proposed example as completed work. */

import type { ProjectCategory } from "./projects";

export type CaseStudyCandidate = {
  id: string;
  workingTitle: string;
  /** Leave out until the platform is confirmed. */
  category?: ProjectCategory;
  /** How the client would be described if they stay anonymous. */
  profile: string;
  /** The story to document, as currently known. Confirm before writing it up. */
  story: string;
  /** Products named so far. Confirm against the final build. */
  stack: string[];
  /** Must be confirmed or approved before anything is published. */
  verify: string[];
};

/* Now written up in projects.ts: Ignite (also listed as "Sports
   management"), Agrim (the "Agriculture trading" story), the referral
   partner and customer portals (one project, "referral-and-client-portals-
   zoho-catalyst"), plus Relemac, GCIA and Splendid. */
export const caseStudyCandidates: CaseStudyCandidate[] = [
  {
    id: "woocommerce-integration",
    workingTitle: "WooCommerce orders into Zoho Books and Inventory",
    category: "Zoho",
    profile: "An online store (confirm with the client)",
    story:
      "The order flow from a WooCommerce store into Zoho Books and Zoho Inventory.",
    stack: ["WooCommerce", "Zoho Books", "Zoho Inventory"],
    verify: [
      "The final production workflow",
      "Approved outcome claims",
      "Client approval to publish",
    ],
  },
];
