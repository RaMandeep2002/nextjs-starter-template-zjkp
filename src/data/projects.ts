/* Content for /case-studies.

   kind:
   - "case-study": a real, finished project. Only add facts you can back up, and
     get the client's approval before using their name, results or quote.
   - "example": a typical scope we take on. No client, results or quote.

   To publish a client story, copy an entry, set kind to "case-study" and fill in
   `client`, and `results` / `quote` if you have them. */

export const projectCategories = ["Zoho", "Salesforce", "Website"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/** Platform colour for the small category dot. */
export const categoryColor: Record<ProjectCategory, string> = {
  Zoho: "#E42527",
  Salesforce: "#00A1E0",
  Website: "var(--srg-brand)",
};

type ProjectBase = {
  slug: string;
  category: ProjectCategory;
  title: string;
  summary: string;
  /** Products and tools involved. */
  stack: string[];
  /** How a record moves through the systems, in order. */
  flow: { name: string; does: string }[];
  situation: string;
  build: { title: string; text: string }[];
  /** What is different for the team afterwards. */
  changes: string[];
  /** Service page to read next. */
  service: { label: string; href: string };
};

export type CaseStudy = ProjectBase & {
  kind: "case-study";
  client: string;
  image?: { src: string; alt: string };
  results?: { value: string; label: string }[];
  quote?: { text: string; author: string; role: string };
};

export type ExampleProject = ProjectBase & { kind: "example" };

export type Project = CaseStudy | ExampleProject;

export const projects: Project[] = [
  /* ---- Case studies ---- */
  {
    kind: "case-study",
    slug: "srg-digi-world-website",
    category: "Website",
    client: "SRG Digi World",
    title: "Our own website, connected to Zoho CRM",
    summary:
      "We designed and built the site you are reading, then wired its enquiry form and live chat into the Zoho tools our team works in.",
    image: {
      src: "/assets/case-studies/srg-website.webp",
      alt: "The SRG Digi World homepage",
    },
    stack: ["Next.js", "React", "Tailwind CSS", "Zoho CRM", "Zoho SalesIQ", "Zoho PageSense"],
    flow: [
      { name: "Enquiry form", does: "Checks the details before sending" },
      { name: "Site API", does: "Validates again and signs in to Zoho" },
      { name: "Zoho CRM", does: "Creates the lead with its source and service" },
      { name: "Sales team", does: "Follows up from the CRM record" },
    ],
    situation:
      "We recommend connected systems to clients, so our own site had to be one. It needed to explain Zoho, Salesforce and development work clearly, and turn an enquiry into a CRM lead without anyone copying it across by hand.",
    build: [
      {
        title: "One design system",
        text: "Shared type, colour and spacing across every page, with matching light and dark themes and support for reduced motion.",
      },
      {
        title: "Enquiries into Zoho CRM",
        text: "The form creates a lead through the CRM API. Access tokens are renewed and reused, and a phone number Zoho would reject is kept in the description so the lead still arrives.",
      },
      {
        title: "Live chat that fits the site",
        text: "Zoho SalesIQ runs the conversation behind our own chat button, which mirrors the status and unread count set in SalesIQ.",
      },
      {
        title: "Built for speed and search",
        text: "Prerendered service pages, modern image formats, a generated sitemap and structured data for the business.",
      },
    ],
    changes: [
      "A website enquiry can become a CRM lead without manual entry",
      "Chat, testing and lead data stay within one Zoho setup",
      "Service pages are added from a data file, with no new layout work",
    ],
    service: { label: "Website development", href: "/website-development" },
  },

  /* ---- Zoho ---- */
  {
    kind: "example",
    slug: "zoho-crm-lead-to-invoice",
    category: "Zoho",
    title: "Lead to invoice in Zoho CRM and Books",
    summary:
      "One path from first enquiry to paid invoice, so sales and finance stop retyping each other's records.",
    stack: ["Zoho CRM", "Zoho Books", "Deluge", "Zoho Analytics"],
    flow: [
      { name: "Web and email leads", does: "Captured and assigned" },
      { name: "Zoho CRM", does: "Runs the deal stage by stage" },
      { name: "Zoho Books", does: "Raises the estimate and invoice" },
      { name: "Zoho Analytics", does: "Reports pipeline against payments" },
    ],
    situation:
      "Leads sit in inboxes and spreadsheets. Each rep follows a different process, and finance re-enters customer details from scratch once a deal closes.",
    build: [
      { title: "A pipeline that matches the sale", text: "Stages, fields and layouts mapped to how the team sells, with Blueprint guiding each step." },
      { title: "CRM and Books in sync", text: "Contacts, products and prices shared between the two, so a won deal can start an invoice." },
      { title: "Follow-up automation", text: "Assignment rules, reminders and Deluge functions for the steps people forget." },
      { title: "Clean migration", text: "Existing records deduplicated, mapped and checked with the team before go-live." },
    ],
    changes: [
      "Sales and finance work from the same customer record",
      "Every deal has an owner and a next step",
      "Managers see pipeline and payment status together",
    ],
    service: { label: "Zoho CRM", href: "/zoho/zoho-crm" },
  },
  {
    kind: "example",
    slug: "zoho-creator-operations-app",
    category: "Zoho",
    title: "A field operations app in Zoho Creator",
    summary:
      "Job sheets, approvals and site photos moved from paper and chat threads into one app.",
    stack: ["Zoho Creator", "Zoho CRM", "Deluge", "Zoho Books"],
    flow: [
      { name: "Zoho CRM", does: "Won deal opens a job" },
      { name: "Creator app", does: "Schedules and records the visit" },
      { name: "Approval", does: "Supervisor signs off the work" },
      { name: "Zoho Books", does: "Bills the approved job" },
    ],
    situation:
      "Field teams report on paper or over chat. The office chases updates, and billing waits until someone has pieced the job together.",
    build: [
      { title: "Mobile job sheets", text: "Forms for visits, materials, photos and signatures, usable on a phone." },
      { title: "Role-based views", text: "Technicians, supervisors and the office each see the jobs and fields they need." },
      { title: "Approval workflow", text: "Completed jobs move to a supervisor, with rejections returned with a reason." },
      { title: "Connected billing", text: "Approved work passes to Books with the customer and line items attached." },
    ],
    changes: [
      "Job status is visible without a phone call",
      "Photos and sign-off stay with the job record",
      "Billing starts from approved work",
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
  {
    kind: "example",
    slug: "zoho-one-rollout",
    category: "Zoho",
    title: "A phased Zoho One rollout",
    summary:
      "Separate tools for sales, support, finance and HR replaced one department at a time.",
    stack: ["Zoho One", "Zoho CRM", "Zoho Desk", "Zoho People", "Zoho Analytics"],
    flow: [
      { name: "Current tools", does: "Audited and mapped" },
      { name: "Sales and support", does: "CRM and Desk go live first" },
      { name: "Finance and HR", does: "Books and People follow" },
      { name: "Analytics", does: "Reports across every team" },
    ],
    situation:
      "Each department chose its own software. Subscriptions overlap, customer data disagrees, and company-wide reporting is a monthly spreadsheet.",
    build: [
      { title: "App and data map", text: "Which Zoho app replaces which tool, and which system owns each record." },
      { title: "Phased launch", text: "One department at a time, so daily work continues during the move." },
      { title: "Access and security", text: "Central users, roles and sign-in policies across the suite." },
      { title: "Training by role", text: "Sessions built around each team's real tasks." },
    ],
    changes: [
      "Teams share one customer history",
      "User access is managed in one place",
      "Reports draw on live data from each department",
    ],
    service: { label: "Zoho One", href: "/zoho/zoho-one" },
  },

  /* ---- Salesforce ---- */
  {
    kind: "example",
    slug: "sales-cloud-pipeline",
    category: "Salesforce",
    title: "A Sales Cloud pipeline reps will use",
    summary:
      "A simpler opportunity process with automation behind it, and forecasts managers can trace back to deals.",
    stack: ["Sales Cloud", "Flow", "Apex", "Reports and Dashboards"],
    flow: [
      { name: "Lead", does: "Routed by territory or product" },
      { name: "Opportunity", does: "Moves with clear exit criteria" },
      { name: "Approval", does: "Discounts reviewed in Salesforce" },
      { name: "Forecast", does: "Rolls up from live deals" },
    ],
    situation:
      "Page layouts have grown for years. Reps update records at the last minute, and managers keep a separate forecast because they do not trust the system.",
    build: [
      { title: "Process and layout cleanup", text: "Unused fields removed, stages defined and layouts reduced to what each role needs." },
      { title: "Flow automation", text: "Routing, tasks and field updates handled by Flow, with Apex where the logic needs it." },
      { title: "Discount approvals", text: "Thresholds and approvers set up in Salesforce with a full audit trail." },
      { title: "Dashboards", text: "Pipeline, activity and forecast views for reps and managers." },
    ],
    changes: [
      "Less manual entry for reps",
      "Approvals leave the inbox",
      "Forecasts trace back to individual opportunities",
    ],
    service: { label: "Sales Cloud", href: "/salesforce/sales-cloud" },
  },
  {
    kind: "example",
    slug: "service-cloud-support-desk",
    category: "Salesforce",
    title: "One support desk in Service Cloud",
    summary:
      "Email, web and chat requests brought into one queue with routing, knowledge and response targets.",
    stack: ["Service Cloud", "Omni-Channel", "Knowledge", "Flow"],
    flow: [
      { name: "Email, web, chat", does: "Every request becomes a case" },
      { name: "Omni-Channel", does: "Routes by skill and capacity" },
      { name: "Agent console", does: "Shows history and articles" },
      { name: "Escalation", does: "Flags cases close to their target" },
    ],
    situation:
      "Requests arrive in several inboxes. Two people answer the same customer while another waits, and response times are hard to measure.",
    build: [
      { title: "Case intake", text: "Email-to-Case, web forms and chat feeding one set of queues." },
      { title: "Routing and targets", text: "Omni-Channel routing with entitlements and milestones for response times." },
      { title: "Agent console", text: "Customer history, related cases and macros on one screen." },
      { title: "Knowledge base", text: "Reviewed articles agents can search and share." },
    ],
    changes: [
      "Each request has one owner",
      "Cases at risk surface before the deadline",
      "Answers are reused across the team",
    ],
    service: { label: "Service Cloud", href: "/salesforce/service-cloud" },
  },
  {
    kind: "example",
    slug: "salesforce-erp-integration",
    category: "Salesforce",
    title: "Salesforce connected to finance or ERP",
    summary:
      "Accounts, orders and invoices kept in step between Salesforce and the system finance relies on.",
    stack: ["Salesforce", "REST APIs", "Apex", "Platform Events"],
    flow: [
      { name: "Salesforce", does: "Deal closes and publishes an event" },
      { name: "Integration layer", does: "Maps, checks and retries" },
      { name: "ERP or finance", does: "Creates the order and invoice" },
      { name: "Salesforce", does: "Shows status on the account" },
    ],
    situation:
      "Closed deals are emailed to finance and typed in again. Sales cannot see whether an invoice has been paid, and the two systems disagree on customer details.",
    build: [
      { title: "Data ownership", text: "Agreement on which system owns each field before any sync is written." },
      { title: "API integration", text: "Events and APIs that pass orders out and bring status back." },
      { title: "Error handling", text: "Retries, logging and alerts so a failed record is noticed and fixed." },
      { title: "Test and release", text: "Sandbox testing with real scenarios and a planned cutover." },
    ],
    changes: [
      "No second entry of closed deals",
      "Sales sees order and invoice status",
      "Sync failures are visible and recoverable",
    ],
    service: { label: "Integration and automation", href: "/services/integration-automation" },
  },

  /* ---- Website ---- */
  {
    kind: "example",
    slug: "business-website-redesign",
    category: "Website",
    title: "A business website rebuilt in Next.js",
    summary:
      "Clearer pages, faster loading and a content structure the team can keep up to date.",
    stack: ["Next.js", "UI and UX design", "Technical SEO", "Analytics"],
    flow: [
      { name: "Content audit", does: "Keep, merge or redirect each page" },
      { name: "Design", does: "Templates and shared components" },
      { name: "Next.js build", does: "Accessible, responsive pages" },
      { name: "Launch", does: "Redirects, sitemap and tracking" },
    ],
    situation:
      "The current site is slow, difficult to edit and describes the business as it was years ago. Visitors cannot tell what to do next.",
    build: [
      { title: "Page structure", text: "Navigation and page content planned around what buyers ask." },
      { title: "Design system", text: "Reusable sections that keep new pages consistent." },
      { title: "Performance and access", text: "Optimised images, keyboard support and semantic markup." },
      { title: "Search continuity", text: "Redirects and metadata planned to protect existing rankings." },
    ],
    changes: [
      "Visitors find the right service sooner",
      "New pages reuse approved sections",
      "Enquiries are tracked from the first visit",
    ],
    service: { label: "Website development", href: "/website-development" },
  },
  {
    kind: "example",
    slug: "customer-portal",
    category: "Website",
    title: "A customer portal connected to your CRM",
    summary:
      "Customers check orders, documents and requests themselves, using data from Zoho or Salesforce.",
    stack: ["Next.js", "Zoho or Salesforce APIs", "Authentication"],
    flow: [
      { name: "Customer sign-in", does: "Limits access to their account" },
      { name: "Portal", does: "Shows orders, files and requests" },
      { name: "API layer", does: "Checks permission on each call" },
      { name: "CRM", does: "Stays the source of record" },
    ],
    situation:
      "Customers email for order status, invoices and documents. The team looks up the same answers in the CRM all day.",
    build: [
      { title: "Secure accounts", text: "Sign-in and permissions tied to the customer's CRM record." },
      { title: "Self-service pages", text: "Orders, invoices, documents and requests in one place." },
      { title: "CRM integration", text: "Live reads and controlled updates through the Zoho or Salesforce API." },
      { title: "Notifications", text: "Email updates when a request or order changes." },
    ],
    changes: [
      "Customers get routine answers themselves",
      "Requests reach the CRM with context",
      "Staff work from one record",
    ],
    service: { label: "Custom development", href: "/custom-development" },
  },
];

export const caseStudies = projects.filter(
  (p): p is CaseStudy => p.kind === "case-study",
);
export const exampleProjects = projects.filter(
  (p): p is ExampleProject => p.kind === "example",
);
export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
