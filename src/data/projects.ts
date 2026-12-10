/* Content for /case-studies.

   Two kinds, always labelled so a visitor can tell them apart:
   - "case-study": a verified, finished client project, published with the
     client's permission. It follows the standard template below.
   - "example": an illustrative scope that shows what we can build. It is not a
     completed engagement: no client, no results, no quote.

   Standard case study template, and the field each part comes from:
     1. Client and industry (or anonymised profile)  profile
     2. Business context and challenge               situation
     3. Objectives and requirements                  objectives
     4. How we evaluated the problem                 approach
     5. Solution design, and each product's job      solution, roles, flow
     6. Key features, integrations and technology    build, stack
     7. Delivery: phases, complexity, aftercare      delivery
     8. Results: measured, approved outcomes only    changes, results
     9. Customer quote, if approved                  quote
    10. Related service CTA                          service

   Permission: nothing sensitive shows unless its flag in `approvals` is true.
   Without approval the page uses the anonymised profile, hides logos and
   screenshots, and leaves out results and the quote. Never invent results, and
   never turn an example into a case study. Stories still waiting for approval
   are tracked in case-study-pipeline.ts, which the site does not show. */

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

/* Only name the client in the story text (title, overview, summary...) once
   approvals.name is true. Until then the name lives only in profile.client
   and the page shows profile.anonymised instead.

   The page follows the client case study PDFs, section by section:
   Overview (overview, takeaways), Executive summary (executive,
   profile.facts), Problem statement and key challenges (situation,
   challenges), Evaluation of the problem (approach), Proposed solution
   (solution, roles, build, flow), Implementation (duration, delivery) and
   Results (changes, metrics, businessValue). */
export type CaseStudy = ProjectBase & {
  kind: "case-study";
  /** Short name of what was built, e.g. "Manufacturing ERP". */
  projectName: string;
  profile: {
    /** Real client name. Shown only when approvals.name is true. */
    client: string;
    industry: string;
    /** Shown in place of the name until it is approved, e.g. "An agriculture trading company". */
    anonymised: string;
    location?: string;
    /** The company profile table from the executive summary. */
    facts?: { label: string; value: string }[];
  };
  /** The overview paragraph. */
  overview?: string;
  /** Key takeaways, as listed under the overview. */
  takeaways?: string[];
  /** Who the client is, and (for GCIA) how a typical deal runs. */
  executive?: { text: string; steps?: string[] };
  /** Key challenges before the project. */
  challenges?: string[];
  /** What the client was trying to achieve, and their requirements. */
  objectives?: string[];
  /** The results table: metric and result. */
  metrics?: { metric: string; result: string }[];
  /** The closing "business value" paragraph. */
  businessValue?: string;
  /** How long the build took, e.g. "1 to 2 months". */
  duration?: string;
  /** How we evaluated the problem before designing anything. */
  approach?: { intro: string; points: string[]; finding?: string };
  /** How the solution was designed and implemented, in a few sentences. */
  solution: string;
  /** The job each product does in the solution. */
  roles?: { name: string; role: string }[];
  /** How the work was delivered: phases or milestones, what made it hard,
      and any support after go-live. */
  delivery?: { phases?: string[]; complexity: string[]; aftercare?: string };
  /** What the client has agreed may be published. All default to no. */
  approvals: {
    name: boolean;
    logo: boolean;
    /** Screenshots or photos of the work. */
    images: boolean;
    /** The `changes` and `results` lists. */
    outcomes: boolean;
    quote: boolean;
  };
  logo?: string;
  image?: { src: string; alt: string };
  /** Public address of the finished site. Shown only with approvals.name. */
  liveUrl?: string;
  /** Measured figures only, each approved by the client. */
  results?: { value: string; label: string }[];
  quote?: { text: string; author: string; role: string };
};

export type ExampleProject = ProjectBase & { kind: "example" };

export type Project = CaseStudy | ExampleProject;

export const projects: Project[] = [
  /* ---- Case studies ---- */
  {
    /* Source: Agrim Case Study (Dec 8, 2026). Name and results shown at the
       user's request (2026-12-10). */
    kind: "case-study",
    slug: "agricultural-order-management-zoho",
    category: "Zoho",
    projectName: "Order management system",
    profile: {
      client: "Agrim",
      industry: "Agricultural product distribution",
      anonymised: "An Indian agricultural distributor",
      location: "India",
      facts: [
        { label: "Location", value: "India" },
        { label: "Nature of business", value: "Agricultural product distribution" },
        { label: "Vendors", value: "4,000+" },
        { label: "Customers", value: "7 lakh+" },
        { label: "Employees", value: "1,000+" },
        { label: "Additional warehouses", value: "10 to 12 added during the growth journey" },
      ],
    },
    approvals: {
      name: true,
      logo: false,
      images: false,
      outcomes: true,
      quote: false,
    },
    logo: "/assets/clients/agrim.png",
    title:
      "How Agrim transformed high-volume agricultural order management with an integrated Zoho ecosystem",
    summary:
      "A connected Zoho platform that automates the whole order lifecycle for an agricultural distributor, from KYC and quotation to fulfilment, invoicing and support.",
    overview:
      "Agrim needed a scalable way to manage a large and growing network of customers and vendors while processing high volumes of agricultural product orders. Manual checks, fulfilment coordination, vendor dependency and support work created friction and made scaling difficult. We built a customised Zoho ecosystem around the complete order lifecycle, combining Zoho CRM, Creator, Books, Flow, Analytics and Desk with custom Deluge logic, APIs and interfaces. A complex, manually coordinated operation became an automated lifecycle spanning customer and vendor KYC, quotations, payments, inventory and fulfilment, vendor operations, invoicing, transport, compliance and support.",
    takeaways: [
      "About 90% less manual effort through automation",
      "Revenue growth of about 100% after the change",
      "Order capacity up from 20–50 to 100–150+ orders a day, with peaks above 500",
      "Users grew from about 500 to 900 while the platform kept scaling",
      "Support capacity up about 70–80% through structured ticketing",
      "10 to 12 more warehouses supported as operations expanded",
      "About 80% of the relevant workflows and functions automated",
    ],
    executive: {
      text: "Agrim is an agricultural product distribution business operating across India. Its business model connects agricultural product vendors with retailers, which means coordinating customers, vendors, inventory, warehouses, finance, fulfilment, transport and support. The operation is high-volume and distributed, so fast fulfilment decisions and coordination between many stakeholders are central to customer experience and business growth.",
    },
    challenges: [
      "Manual order processing caused avoidable delays and limited scale",
      "Stock and fulfilment conditions needed repeated manual checks",
      "Vendor selection, allocation and re-alignment depended on the operations team",
      "Customer and vendor KYC needed a structured, central process",
      "Quotation, advance payment, sales order, purchase order, fulfilment and invoicing weren't connected",
      "Vendor acceptance, rejection, packing and proof submission needed their own mechanism",
      "Invoice submission, stock and vendor shortfalls and support needed controlled ticketing and escalation",
      "E-way bills and invoice reporting added compliance overhead",
      "Peak demand raised the risk of bottlenecks and failed fulfilments",
    ],
    businessValue:
      "The platform moved Agrim from a process that depended on manual coordination to an operating model where business rules, fulfilment logic, financial actions and support are connected. The business can scale faster while improving speed, consistency and control.",
    metrics: [
      { metric: "Revenue growth", result: "About 100%" },
      { metric: "Manual effort", result: "About 90% reduction" },
      { metric: "Workflow and function automation", result: "About 80%" },
      { metric: "Ticket-handling capacity", result: "70 to 80% higher" },
      { metric: "Orders per day", result: "20 to 50 before, 100 to 150+ after" },
      { metric: "Peak orders per day", result: "500+" },
      { metric: "Users", result: "500 to 900" },
      { metric: "Additional warehouses supported", result: "10 to 12" },
    ],
    duration: "5 to 6 months",
    stack: [
      "Zoho CRM",
      "Zoho Creator",
      "Zoho Books",
      "Zoho Flow",
      "Zoho Analytics",
      "Zoho Desk",
      "Deluge",
    ],
    flow: [
      { name: "Zoho CRM", does: "Holds customers, vendors and KYC" },
      { name: "Zoho Books", does: "Quotation, payment and sales order" },
      {
        name: "Fulfilment rules",
        does: "Split each order by stock and vendor",
      },
      {
        name: "Vendor app and Desk",
        does: "Vendors pack and prove; issues become tickets",
      },
    ],
    situation:
      "As Agrim's order volumes and business network grew, the process depended more and more on manual verification and coordination. A single order could need several checks before it moved, and exceptions such as stock or vendor unavailability interrupted the normal flow. The business had to support far higher volumes without a matching rise in manual work, so the priority was to automate decisions, standardise execution and see the whole order lifecycle.",
    solution:
      "We turned the order lifecycle into one rules-driven platform. It checks item availability, vendor preference, fulfilment options and payment status, then triggers the next steps on its own. Each Zoho product has one clear job, and custom Deluge logic, APIs and interfaces connect them into a single operating model.",
    approach: {
      intro:
        "We started by mapping the whole order lifecycle, from enquiry to fulfilment and settlement, instead of automating each request on its own. That meant listing every actor, dependency, decision point, exception and hand-off, then answering five questions.",
      points: [
        "Where is manual work slowing orders down?",
        "Which business rules can become automation that always gives the same answer?",
        "How should warehouse and vendor availability decide fulfilment?",
        "Where does standard Zoho fit, and where are custom code and integrations needed?",
        "How can support and exceptions be handled without breaking the main order flow?",
      ],
      finding:
        "This led to a rules-driven architecture: the platform evaluates item availability, vendor preference, fulfilment combinations, payment status and other conditions, then triggers the right downstream actions automatically.",
    },
    roles: [
      {
        name: "Zoho CRM",
        role: "Customer and vendor records, KYC and core process control",
      },
      {
        name: "Zoho Creator",
        role: "Retailer and seller apps, and screens for specialised processes",
      },
      {
        name: "Zoho Books",
        role: "Quotations, sales and purchase orders, invoices, payments, credits and vendor bills",
      },
      {
        name: "Zoho Flow",
        role: "Connects the apps and the stages of each order",
      },
      {
        name: "Zoho Analytics",
        role: "Management reporting and live operational visibility",
      },
      {
        name: "Zoho Desk",
        role: "Tickets for support, invoice submission and stock or vendor shortfalls, with escalation",
      },
      {
        name: "Deluge and APIs",
        role: "Business rules, fulfilment calculations, error handling and outside integrations",
      },
      {
        name: "HTML and CSS",
        role: "Custom interfaces where standard application screens weren't enough",
      },
    ],
    delivery: {
      phases: [
        "Discovery and process mapping",
        "Target process, business rules and exceptions",
        "Configuration and custom development",
        "Deluge functions, APIs and interfaces",
        "Testing every fulfilment combination",
        "Deployment, onboarding and stabilisation",
        "Ongoing enhancement and optimisation",
      ],
      complexity: [
        "Automated fulfilment computation and order splitting",
        "Vendor and warehouse availability logic",
        "Sales orders, purchase orders, packages and invoices created downstream automatically",
        "Vendor-facing acceptance, rejection, packing and proof workflows",
        "Customer and vendor support and exception ticketing through Zoho Desk",
        "Error logging and re-runs for critical order functions",
        "Transport and compliance automation, including e-way bill and IRP processes",
      ],
      aftercare:
        "After the first release we kept enhancing, supporting and optimising the platform as Agrim's operations and requirements evolved.",
    },
    build: [
      {
        title: "Rules-driven fulfilment",
        text: "The platform checks stock, vendor preference and payment status, then splits each order across warehouses and vendors automatically.",
      },
      {
        title: "Documents created for you",
        text: "Sales orders, purchase orders, packages and invoices are created downstream without manual entry.",
      },
      {
        title: "A dedicated vendor app",
        text: "Vendors accept or reject orders, pack them and submit proof in their own Creator app.",
      },
      {
        title: "Structured KYC",
        text: "Customer and vendor KYC is captured and checked in one place in Zoho CRM.",
      },
      {
        title: "Support and exceptions in Zoho Desk",
        text: "Tickets for customer support, invoice submission and stock or vendor shortfalls, with escalation.",
      },
      {
        title: "Compliance and recovery",
        text: "E-way bill and invoice-reporting steps are automated, with error logging and re-runs for critical order functions.",
      },
    ],
    changes: [
      "Faster order-to-delivery through automated progression and fulfilment decisions",
      "Fewer order errors through standardised, rules-driven processing",
      "Less support workload through structured ticketing and clearer exception handling",
      "Fewer failed fulfilments through automatic availability checks and allocation",
      "About 70 to 80% more support tickets handled",
      "Room to scale as the customer, vendor, user and warehouse network grows",
      "Better visibility across customers, vendors, fulfilment, finance and support",
    ],
    results: [
      { value: "~90%", label: "less manual effort" },
      { value: "~100%", label: "revenue growth after the change" },
      { value: "100–150+", label: "orders a day, up from 20–50" },
    ],
    service: { label: "Business automation", href: "/business-automation" },
  },
  {
    /* Source: IGNITE Case Study and Project Scope Document (Dec 1–8, 2026). Left out on
       purpose: the client admin's email and the exact athlete-matching rule.
       Approved by IGNITE: name, logo and results (confirmed 2026-12-09).
       No screenshots or quote yet. */
    kind: "case-study",
    slug: "volleyball-tryouts-zoho",
    category: "Zoho",
    projectName: "Tryout and team selection system",
    profile: {
      client: "IGNITE",
      industry: "Sports management, coaching and tryout operations",
      anonymised: "A US volleyball club",
      location: "USA",
      facts: [
        { label: "Location", value: "USA" },
        { label: "Years in business", value: "13+" },
        {
          label: "Nature of business",
          value: "Sports management, coaching and tryout operations",
        },
        { label: "Company size", value: "10 to 15 employees and coaches" },
      ],
    },
    approvals: {
      name: true,
      logo: true,
      images: false,
      outcomes: true,
      quote: false,
    },
    logo: "/assets/clients/ignite-volleyball.png",
    title:
      "How IGNITE transformed its volleyball tryout and team selection process with a unified Zoho ecosystem",
    summary:
      "A Zoho CRM and Creator system that replaced a manual annual process: registration, tryout numbering, live scoring, team selection and parent updates.",
    overview:
      "IGNITE is a volleyball training and tryout organisation that replaced a manual, fragmented annual tryout process with an integrated Zoho ecosystem. Each year a large number of aspiring athletes must be registered, numbered, evaluated and assigned to a limited number of tournament teams. Manual registration, chaotic numbering and inconsistent evaluations made that hard to do accurately at tryout speed. We designed a unified architecture using Zoho CRM, Creator, Forms and Flow, with Zoho Voice built into the CRM, and automated the tryout lifecycle from registration through team assignment and parent communication.",
    takeaways: [
      "The annual registration cycle is automated and links athletes to their parents or guardians",
      "A custom Zoho Creator Skill Matrix replaced manual tracking with real-time, weighted scoring",
      "Communications and team assignments are centralised, ending the silos between coaches and admin staff",
      "About 80% less administrative processing time and about 95% fewer duplicate athlete records",
      "Final data flows into the right Google Sheets through Zoho Flow",
      "Staff call and text parents from the CRM with Zoho Voice, with every contact logged",
    ],
    executive: {
      text: "IGNITE provides volleyball training, coaching and tournament team tryout management. It runs an annual cycle in which a large influx of aspiring athletes is evaluated for limited team placements. The tryout process combines administrative registration with live, time-sensitive evaluation, so the system had to support both accurate data management and rapid decisions during live events.",
    },
    challenges: [
      "Disjointed registration: new and returning athlete data was captured by hand each year, creating duplicate records and broken parent links",
      "Chaotic tryout numbering: numbers had to follow gender and age rules that were hard to apply during live events",
      "Inconsistent evaluations: capturing objective scores mid-tryout was difficult, so rankings weren't consistent",
      "No central tracking: team assignments, status updates and scholarship hours were spread out, leaving gaps between coaches and admin staff",
      "Fragmented communication: staff needed a consistent way to contact parents and keep it on the athlete record",
      "External registrations: athlete data from outside club registrations had to be re-entered by hand",
    ],
    metrics: [
      { metric: "Administrative processing time", result: "About 80% reduction" },
      { metric: "Duplicate athlete records", result: "About 95% reduction" },
      { metric: "Continuous operational use", result: "3+ years" },
      { metric: "Initial implementation", result: "1 to 2 months" },
    ],
    businessValue:
      "IGNITE has turned its tryout operations from a stressful administrative hurdle into a data-driven process. Coaches evaluate athletes in real time with the Creator Skill Matrix, which produces a ranked dashboard for swift, objective team assignments. When a team is assigned in Creator, the deal in CRM updates immediately and parents get an automatic status update.",
    duration: "1 to 2 months",
    stack: [
      "Zoho CRM",
      "Zoho Creator",
      "Zoho Forms",
      "Zoho Flow",
      "Zoho Voice",
      "Zoho Desk",
      "Google Sheets",
    ],
    flow: [
      { name: "Zoho Forms", does: "Athletes register for the season" },
      {
        name: "Zoho CRM",
        does: "Matches returning athletes and links parents",
      },
      { name: "Zoho Creator", does: "Numbers, scores and ranks athletes live" },
      { name: "CRM and Voice", does: "Records the team and updates parents" },
    ],
    situation:
      "Before Zoho, IGNITE's annual registration and tryout process depended heavily on manual administration. During fast-paced tryout sessions, coaches and staff had to process athletes quickly while keeping athlete and parent information aligned. The bottlenecks disrupted productivity and pulled attention away from evaluating athletes, and staff spent their time coordinating information that should have been generated, matched, calculated or synchronised automatically.",
    solution:
      "The work is split in two. Zoho CRM is the system of record for athletes, parents and communication, and a custom Zoho Creator app runs the tryouts themselves, with numbering, scoring and ranking. When a team is assigned in Creator, the athlete's CRM record updates straight away and parents get an automatic status update.",
    approach: {
      intro:
        "We mapped the club's year from the moment an athlete registers to the final team assignment. It showed that a standard CRM couldn't keep up with the pace of live tryouts, so the system needed two layers.",
      points: [
        "A CRM for records, relationships, administration and contact with parents",
        "A custom, mobile-friendly app for tryout numbering, scoring and ranking during live sessions",
      ],
      finding:
        "Each part of the process runs on the platform best suited to it.",
    },
    roles: [
      {
        name: "Zoho Forms",
        role: "Runs the annual registration",
      },
      {
        name: "Zoho CRM",
        role: "System of record for athletes, parents and staff communication",
      },
      {
        name: "Zoho Creator",
        role: "The tryout app: numbering, the Skill Matrix and the ranking dashboard",
      },
      {
        name: "Zoho Flow",
        role: "Sends finalised athlete data to the right Google Sheets",
      },
      {
        name: "Zoho Voice",
        role: "Calls and texts to parents from inside the CRM, logged on the athlete record",
      },
    ],
    delivery: {
      phases: [
        "Discovery and process mapping",
        "CRM design for athletes and parents",
        "Custom Creator tryout app",
        "Registration and parent integrations",
        "Testing on live tryout scenarios",
        "Rollout and adoption support",
      ],
      complexity: [
        "Numbering and weighted ranking logic that stays accurate when tryout settings change",
        "Results fast enough for organisers to choose teams during the session",
        "Migrating historical athlete records and linking each one to the right parent profile",
        "Connecting Zoho Desk and Zoho Sites without disrupting the club's public-facing operations",
      ],
      aftercare:
        "The rollout was planned around the club's annual tryout cycle, so the live-event workflow had to be fast, reliable and simple for coaches from day one.",
    },
    build: [
      {
        title: "Registration that recognises returning athletes",
        text: "Zoho Forms captures each season's registration. The CRM finds the athlete's existing record or creates one, and links their parent or guardian.",
      },
      {
        title: "Automatic tryout numbering",
        text: "A numbering engine in Creator assigns each athlete a number from the club's gender and age-group sequences, so nobody applies the rules by hand.",
      },
      {
        title: "Live Skill Matrix",
        text: "A mobile-friendly scoring screen for evaluators, with scores weighted by each evaluator's position and combined in real time.",
      },
      {
        title: "Position ranking dashboard",
        text: "Athletes ranked by position from the weighted scores, so coaches can make selection decisions on the spot.",
      },
      {
        title: "Teams and parents in step",
        text: "A team assigned in Creator syncs back to the CRM, updates the athlete's status and sends parents an automatic update.",
      },
      {
        title: "Calls, SMS and shared data",
        text: "Staff call and text parents from the CRM through Zoho Voice, with every contact logged. Zoho Flow sends finalised athlete data to the right Google Sheets.",
      },
    ],
    changes: [
      "Registration is automated and linked to parent records",
      "Team selection is faster and more consistent, using weighted scores",
      "Coaches and staff spend their time on coaching, not coordinating data",
      "In use for registration and tryouts for over three years",
    ],
    results: [
      { value: "~80%", label: "less administrative processing time" },
      { value: "~95%", label: "fewer duplicate athlete records" },
      { value: "3+ years", label: "in use for every tryout season" },
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
  {
    /* Source: Relemac Cables Case Study (Dec 8, 2026). Name and results
       shown at the user's request (2026-12-10). */
    kind: "case-study",
    slug: "manufacturing-erp-zoho-creator",
    category: "Zoho",
    projectName: "Manufacturing ERP",
    profile: {
      client: "Relemac Cables",
      industry: "Cable manufacturing",
      anonymised: "An Indian cable manufacturer",
      location: "Pan India",
      facts: [
        { label: "Industry", value: "Cable manufacturing" },
        { label: "Geography", value: "Pan India" },
        { label: "Company size", value: "About 500 employees" },
        { label: "Operations", value: "2 branches and warehouses" },
        { label: "Product portfolio", value: "100+ customised SKUs" },
        { label: "Core platform", value: "Zoho Creator" },
      ],
    },
    approvals: {
      name: true,
      logo: false,
      images: false,
      outcomes: true,
      quote: false,
    },
    logo: "/assets/clients/relemac-technologies.png",
    title:
      "How Relemac Cables built a centralised manufacturing ERP on Zoho Creator",
    summary:
      "An existing Creator app extended into a complete ERP for custom wire manufacturing, connecting sales, procurement, production, inventory, quality and dispatch, with accounts kept in Busy.",
    overview:
      "Relemac Cables needed to extend an existing Zoho Creator application into a complete ERP for its customised wire-manufacturing operations. The goal was to connect sales with procurement, production, inventory, quality, dispatch and asset management, while reducing reliance on paper records and manual coordination. We enhanced the existing Creator environment into a customised manufacturing ERP. Creator was the core platform because Relemac's team already knew it and was comfortable with the existing app, and the solution was then integrated with Busy accounting software to connect operations and finance.",
    takeaways: [
      "An end-to-end ERP on Zoho Creator for customised wire manufacturing",
      "Sales, procurement, production and dispatch brought into one connected flow",
      "Raw materials, work in progress and finished goods managed centrally",
      "Digital production schedules and customised bills of materials (BOMs)",
      "Asset and tool-repair tracking with better accountability",
      "Automated workflows, approvals, reporting and business visibility",
      "Integration with Busy accounting to connect operational and financial data",
    ],
    executive: {
      text: "Relemac Cables is a Pan-India cable manufacturer specialising in customised wire products made to customer-specific requirements. It serves government departments as an approved vendor, as well as major enterprise customers and other established organisations. Each customer requirement can involve different specifications, quantities and production needs, so accurate coordination between sales, procurement, production, inventory, quality and dispatch matters. The ERP had to reflect how the company actually manufactures rather than force it into a generic structure.",
    },
    challenges: [
      "Leads were managed by hand, with inconsistent follow-up and little view of pending opportunities",
      "Customer orders and purchase history weren't connected to downstream operations",
      "Procurement needs were passed between teams by hand",
      "Production ran on manual records, including paper production schedules",
      "Raw materials, work in progress and finished goods were tracked by hand, inviting discrepancies",
      "Customised BOMs were hard to maintain, and physical copies could be lost or go out of date",
      "Tools sent to outside vendors for repair, and their payments and returns, were tracked by hand",
      "Dispatch was managed separately from sales, production and inventory",
      "Accounting and operational records were kept separately, adding manual work",
    ],
    businessValue:
      "The ERP has given Relemac Cables more control, transparency and traceability across its manufacturing lifecycle. By replacing fragmented manual processes with a centralised, customisable platform, the business can spot operational gaps earlier, coordinate teams better and reduce the risk of avoidable time and financial losses.",
    duration: "4 to 5 months",
    stack: ["Zoho Creator", "Zoho WorkDrive", "WhatsApp", "Busy accounting"],
    flow: [
      { name: "Sales order", does: "Captures the customer's specification" },
      { name: "Procurement", does: "Buys for in-house production or job work" },
      { name: "Production", does: "Runs to a digital schedule and BOM" },
      {
        name: "Dispatch and Busy",
        does: "Ships the order and syncs the accounts",
      },
    ],
    situation:
      "Relemac already used a Zoho Creator application built earlier, but the wider ERP process still depended on manual systems. Lead and sales, customer order, procurement, production, inventory, quality, dispatch and accounting were each handled separately. The core challenge was to close the loop between sales and manufacturing and create a single source of truth, while staying flexible enough for customised wire manufacturing rather than imposing a rigid standard process.",
    solution:
      "We extended the team's existing Zoho Creator app into a complete ERP, shaped around how they actually manufacture rather than a generic structure. Sales, procurement, production, inventory, quality, dispatch and asset management now run as one connected flow, with approvals, automated workflows, daily reporting and role-based access built in.",
    approach: {
      intro:
        "We followed a structured development lifecycle, with one question running through it: could the existing Zoho Creator app be extended rather than replaced?",
      points: [
        "Discovery across manufacturing, sales, procurement, inventory and dispatch",
        "Mapping the current state: manual steps, hand-offs, paper records and the existing app",
        "Finding the gaps in stock allocation, BOM management, scheduling, communication and tool-repair tracking",
        "Designing how sales flows into procurement and production, and production into inventory, quality and dispatch",
        "Deciding what lives in Creator and what syncs to the accounting system",
        "Turning the approved process into modules, workflows, approvals, reports, dashboards and integrations",
        "Testing against real business scenarios before user acceptance testing",
      ],
      finding:
        "A full ERP on Zoho Creator was a better fit than an off-the-shelf system: the team already knew Creator, and it is flexible enough to model customised manufacturing.",
    },
    roles: [
      {
        name: "Zoho Creator",
        role: "The central ERP: sales, procurement, production, inventory, quality, dispatch and assets",
      },
      {
        name: "Zoho WorkDrive",
        role: "Central storage and controlled sharing of documents, in place of physical copies",
      },
      {
        name: "WhatsApp",
        role: "Notifications to customers and the internal team",
      },
      {
        name: "Busy accounting",
        role: "Receives operational data, so accounts stay in step without re-entry",
      },
    ],
    delivery: {
      phases: [
        "Discovery",
        "Design",
        "Development",
        "Migration",
        "Testing",
        "UAT",
        "Deployment",
        "Training",
      ],
      complexity: [
        "Customer requirements that change mid-order, handled through design reviews at each stage",
        "Production breakdowns that turn part of a job into outside job work",
        "Separate purchase orders for in-house production and for job work",
        "Room for customised manufacturing, with standard controls still in place",
      ],
      aftercare:
        "We stayed on as the technology partner: administration, support, maintenance, workflow monitoring and ongoing improvements, including extending the accounting integration.",
    },
    build: [
      {
        title: "Sales to dispatch in one flow",
        text: "Customer orders feed procurement and production, and production feeds inventory, quality checks and dispatch.",
      },
      {
        title: "Custom BOMs and schedules",
        text: "A bill of materials for each customer's product and daily production schedules, managed digitally instead of on paper.",
      },
      {
        title: "Job work when production breaks down",
        text: "Separate purchase orders for in-house production and job work, so a breakdown mid-order doesn't stall it.",
      },
      {
        title: "Stock at every stage",
        text: "Raw materials, work in progress and finished goods tracked in one place.",
      },
      {
        title: "Assets and tool repairs",
        text: "Tools sent to outside vendors are tracked from dispatch through repair payment and return.",
      },
      {
        title: "Connected accounts and alerts",
        text: "Operational data syncs to Busy, files live in WorkDrive, and WhatsApp keeps customers and the team updated.",
      },
    ],
    changes: [
      "Less manual dependency across departments, and better overall efficiency",
      "Sales information connects with procurement, production and dispatch",
      "Production schedules are managed digitally, not on paper sheets",
      "Customised BOMs are kept centrally and are easy to update, access and control",
      "Inventory is centralised across raw materials, work in progress and finished goods",
      "Management sees pending activities, exceptions and bottlenecks",
      "Tool repairs are tracked from dispatch to the repair vendor and back",
      "Automated notifications keep customers and internal teams informed",
      "Operational data syncs with Busy, so nothing is entered twice",
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
   {
    /* Source: Splendid Project Scope Document (Dec 8, 2026). Left out on
       purpose: the client admin's email and internal organisation and tax
       data. Name and results shown at the user's request (2026-12-10). */
    kind: "case-study",
    slug: "vendor-portal-zoho-inventory",
    category: "Zoho",
    projectName: "Splendid Vendor Portal",
    profile: {
      client: "Splendid Group",
      industry: "Global supply chain for airlines and mobility providers",
      anonymised: "A global supply chain company",
      location: "50+ countries",
      facts: [
        { label: "Countries", value: "50+" },
        { label: "Offices", value: "12" },
        { label: "Warehouses", value: "25+ across five continents" },
        { label: "Experience", value: "15 years" },
        { label: "Products delivered", value: "150 million+ a year" },
        {
          label: "Zoho products",
          value: "Zoho Creator, Zoho Inventory, Zoho Desk",
        },
      ],
    },
    approvals: {
      name: true,
      logo: false,
      images: false,
      outcomes: true,
      quote: false,
    },
    logo: "/assets/clients/splendid-group.png",
    title:
      "A centralised vendor portal with Zoho Creator, Zoho Inventory and Zoho Desk",
    summary:
      "A Zoho Creator portal that gives vendors one place to see stock, purchase orders and shipments from several Zoho Inventory organisations, with Zoho Desk for support.",
    overview:
      "As a Zoho Authorised Partner, we designed a customised Zoho Creator vendor portal connected to Splendid's Zoho Inventory organisations, and added Zoho Desk for ticketing and support. The engagement covered solutioning and implementation, with custom application development and Zoho-to-Zoho integration.",
    executive: {
      text: "Splendid Group is a global supply chain partner offering end-to-end solutions for airlines and mobility service providers. Its services span inbound and outbound logistics, inventory management, order fulfilment, warehousing and storage, and value-added services, supporting complex, multi-location supply chains across a global network. Splendid already used Zoho Inventory across multiple organisations for sales orders, shipments, purchase orders and inventory accounting, and it worked well for the internal team.",
    },
    challenges: [
      "No consolidated view: vendors needed stock and related information across organisations from one place",
      "Shipment-status gap: vendors couldn't see the status of shipments for the materials they supplied",
      "Fragmented experience: vendors needed one portal instead of several organisation-specific systems",
      "Manual admin risk: new vendors had to get portal access with the right permissions without extra manual work",
      "Support management: issues needed sorting by location and assigning to the right agents",
    ],
    businessValue:
      "Vendors get the visibility they need without Splendid adding a parallel inventory process or more manual administration. Zoho Inventory stays the single source for inventory, and support issues are categorised by location and routed to the right agents.",
    duration: "About 1 month",
    stack: ["Zoho Creator", "Zoho Inventory", "Zoho Desk", "Deluge"],
    flow: [
      {
        name: "Zoho Inventory",
        does: "Stock, orders and shipments per organisation",
      },
      { name: "Deluge sync", does: "On a schedule and on every change" },
      { name: "Vendor portal", does: "One dashboard across organisations" },
      { name: "Zoho Desk", does: "Tickets routed by location" },
    ],
    situation:
      "Splendid's Zoho Inventory setup worked as intended for the internal team. The gap was not inventory management itself but external visibility: vendors needed more than the standard vendor portal offers, and Splendid also needed structured support management.",
    solution:
      "We extended the existing Zoho Inventory setup rather than replacing any of it. Every relevant Inventory organisation connects to one Zoho Creator app, which becomes the vendor-facing portal, kept current by custom Deluge sync on a schedule and whenever Inventory changes. Zoho Desk sits alongside for ticketing. The hard part was combining data from separate organisations while keeping the context needed to show each vendor the right records.",
    approach: {
      intro:
        "Over several discussions we mapped the vendor journey: what vendors needed to see, and how that information changes in Zoho Inventory. The question was how to show data from several Inventory organisations without duplicating any inventory process. The portal had to:",
      points: [
        "Let vendors sign up, with control over what each one can access",
        "Show several Inventory organisations through one interface",
        "Sync items, stock, purchase orders and shipments",
        "Keep the organisation details needed to fetch the right records",
        "Stay current through scheduled and event-driven syncs",
      ],
      finding:
        "Zoho Creator fit best: it customises deeply, Deluge handles the integration, and the existing Inventory setup stays exactly as it was.",
    },
    roles: [
      {
        name: "Zoho Inventory",
        role: "The operational source for items, stock, purchase orders and shipments",
      },
      {
        name: "Zoho Creator",
        role: "The vendor-facing portal, dashboard and permissions",
      },
      {
        name: "Zoho Desk",
        role: "Support tickets, sorted by location and assigned to the right agents",
      },
    ],
    delivery: {
      phases: [
        "Connect the Inventory organisations",
        "Organisation data structures",
        "Item, order and shipment sync",
        "Sign-up, permissions and invitations",
        "Reports and dashboard",
        "Zoho Desk support",
      ],
      complexity: [
        "Bringing data from separate Inventory organisations together while keeping each one's context, so every vendor sees the right records",
        "Custom Deluge integration and permission logic at the centre of the build",
      ],
      aftercare:
        "No third-party tools were needed: the solution connects Zoho products to each other.",
    },
    build: [
      {
        title: "Vendor sign-up and login",
        text: "A self-service sign-up page designed to match the company's website.",
      },
      {
        title: "One dashboard, every organisation",
        text: "Vendors see information from all organisations on one screen and can switch between them.",
      },
      {
        title: "Stock, orders and shipments",
        text: "Item, stock, purchase order and shipment reports, so vendors can follow their materials.",
      },
      {
        title: "Always in sync",
        text: "Data syncs from Zoho Inventory on a schedule and whenever a relevant record changes.",
      },
      {
        title: "Automatic onboarding",
        text: "Vendors added in Inventory are invited to the portal with the right permissions.",
      },
      {
        title: "Support in Zoho Desk",
        text: "Tickets are categorised by location and assigned to the right agents.",
      },
    ],
    changes: [
      "Vendors see relevant stock across multiple organisations from one portal",
      "Item, purchase order and shipment information without switching systems",
      "Shipment visibility shows vendors how their materials are moving",
      "Data syncs from Zoho Inventory on a schedule and whenever it changes",
      "Vendor onboarding is automated through self-signup, invitations and permissions",
      "Zoho Desk gives Splendid structured ticketing, categorisation and agent assignment",
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
  {
    /* Source: GCIA Case Study and Project Scope Document (Dec 7–8, 2026).
       Left out on purpose: the client admin's email. Name and results shown
       at the user's request (2026-12-10). */
    kind: "case-study",
    slug: "export-operations-zoho-creator-books",
    category: "Zoho",
    projectName: "Export operations management",
    profile: {
      client: "Great Cheer America Inc. (GCIA)",
      industry: "Commodity export",
      anonymised: "A US export company",
      location: "U.S.A.",
      facts: [
        { label: "Location", value: "U.S.A." },
        {
          label: "Nature of business",
          value: "Export of commodities from U.S. suppliers to overseas buyers",
        },
      ],
    },
    approvals: {
      name: true,
      logo: false,
      images: false,
      outcomes: true,
      quote: false,
    },
    title:
      "How Great Cheer America Inc. (GCIA) streamlined its export operations with Zoho Creator and Zoho Books",
    summary:
      "An operational layer in Zoho Creator, connected to Zoho Books, that moves purchase orders, container bookings, ITN filing and packing lists out of spreadsheets and into one system.",
    overview:
      "GCIA runs an export business that buys commodities from U.S. suppliers and resells them to overseas buyers. Purchase orders, bookings, container details, ITN filing, packing lists, customs tracking, invoices, bills and payments each sat at a different stage of the process, and GCIA needed one streamlined system for the whole flow. Zoho Creator became the operational layer, and Zoho Books stayed the financial system of record. The two are integrated, so export operations flow into financial management.",
    takeaways: [
      "Export operations are centralised in Zoho Creator",
      "Operational records connect to Zoho Books for financial processing",
      "Purchase order, booking, ITN, bill and packing list workflows are automated",
      "Dashboards, shipment metrics, booking stages and task tracking improve visibility",
      "Booking and packing list PDFs are standardised",
    ],
    executive: {
      text: "GCIA is a U.S. export company. It buys export commodities from U.S. suppliers and resells them to overseas buyers, so it sits between the supplier and the overseas customer throughout each transaction. The workflow depends on the shipping terms: for FAS and FOB shipments GCIA makes the ocean booking, and for CIF shipments the supplier books and sends GCIA the confirmation. A typical transaction runs in this order:",
      steps: [
        "A sale is agreed and a purchase order goes to the supplier",
        "A container is booked and the supplier loads it",
        "GCIA files export compliance documents, including the ITN, before a hard deadline",
        "GCIA tracks the shipment and invoices the overseas customer once it reaches port",
        "GCIA checks and pays for the customs release documents and sends them to the customer",
        "The supplier is paid; GCIA finances the deal in the middle for most of the process",
      ],
    },
    challenges: [
      "Disconnected spreadsheets: separate invoice, booking, ITN, shipping line and ocean freight sheets had to be kept in sync by hand",
      "Manual entry across systems: supplier paperwork, pictures and shipping line invoices were logged in Zoho, two spreadsheets and Dropbox",
      "Packing lists built in Excel: the Zoho Books packing list didn't group like items",
      "Invoice timing and pricing: customers are billed when the container reaches the terminal, from a pricing formula tracked by hand",
      "Hard ITN deadlines: container information must reach the shipping lines on time, tracked in a spreadsheet",
      "Limited visibility: no single view of shipment metrics, active shipments, booking stages or to-dos",
      "Inconsistent booking documents: booking details had to be re-created in GCIA's own format for every supplier",
    ],
    businessValue:
      "The result is one view of every shipment, and time-critical steps like ITN filing no longer depend on staff remembering deadlines.",
    duration: "About 1.5 months",
    stack: ["Zoho Creator", "Zoho Books"],
    flow: [
      { name: "Zoho Books", does: "Purchase order raised and synced" },
      { name: "Booking", does: "Containers booked and tracked" },
      { name: "ITN filing", does: "Record, task and deadline created" },
      { name: "Port arrival", does: "Hand-off to Books for invoicing" },
    ],
    situation:
      "Before the project, GCIA ran its export process on a mix of Zoho Books, spreadsheets, Excel and Dropbox. Shipment information was logged in several places and tied together by hand. Time-critical steps, such as ITN filing and customs checks, depended on staff remembering deadlines and checking shipping line websites.",
    solution:
      "Zoho Creator runs the operations and Zoho Books keeps the finances, with records handing off between them when a shipment reaches port. Purchase orders, bills, vendors, customers and items sync from Books, so nothing is typed twice, and bookings, ITN records and tasks are created automatically.",
    approach: {
      intro:
        "We walked through the export process end to end, from the sale to the supplier payment, and documented every spreadsheet and tracker involved: what it held, which fields mattered and how the team wanted it to work. That showed a clear split.",
      points: [
        "Operations before money changes hands: purchase orders, bookings, containers, ITN filing and customs tracking",
        "Finance from port arrival onwards: invoices, bills and payments, already handled in Zoho Books",
      ],
      finding:
        "We also reviewed the dashboard layouts the team liked, agreed which steps would stay manual, and assessed whether ITN data could come straight from the shipping lines through an API, webhook or EDI.",
    },
    roles: [
      {
        name: "Zoho Creator",
        role: "The operational layer: purchase orders, bookings, containers, ITN filing, tasks, packing lists and dashboards",
      },
      {
        name: "Zoho Books",
        role: "The financial system of record for purchase orders, bills and invoices, synced with Creator",
      },
    ],
    delivery: {
      phases: ["Forms and reports", "Automations and Books sync", "Dashboard"],
      complexity: [
        "Zoho Books didn't group like items on packing lists, so we built a custom page and widget, and a function that attaches the PDF to the Books invoice",
        "Booking PDFs had to keep a line-item order the user chooses, so we rebuilt the widget to pass that order through and preserve it",
      ],
    },
    build: [
      {
        title: "Purchase orders synced from Books",
        text: "Purchase orders, bills, vendors, customers and items sync into Creator, with booked and open container quantities.",
      },
      {
        title: "Bookings with full history",
        text: "Open and archived bookings, status tracking, and a record of every schedule and vessel change.",
      },
      {
        title: "ITN deadlines tracked automatically",
        text: "Each booking creates an ITN record and task, with a calendar of pending submissions and notifications.",
      },
      {
        title: "Packing lists that group like items",
        text: "A custom page groups items, converts pounds to kilograms and attaches the PDF to the Books invoice.",
      },
      {
        title: "Booking documents in the house format",
        text: "A booking details PDF for each purchase order, with line items in the order the user chooses.",
      },
      {
        title: "One dashboard",
        text: "Booking counts and stages, tasks due today, recent shipments and a revenue overview.",
      },
    ],
    changes: [
      "Purchase orders, bills, vendors, customers and items sync from Zoho Books, with no re-keying",
      "Bookings, ITN records and ITN tasks are created automatically, with a calendar and notifications",
      "Packing lists and booking PDFs are produced by the system instead of Excel",
      "The dashboard shows bookings by status, tasks due today, milestones and monthly revenue",
    ],
    service: { label: "Zoho Books", href: "/zoho/zoho-books" },
  },
    {
    /* Source: Referral Partner and Client Portals Case Study (Dec 9, 2026).
       The document doesn't name the client, so it stays anonymous. Left out
       on purpose: the dashboard screenshots (they show the client's brand
       and people's details) and security specifics (session tokens, rate
       limits, internal Catalyst services), per the brief's rule on
       architecture details.
       VERIFY: switch each approval on only once the client agrees. */
    kind: "case-study",
    slug: "referral-and-client-portals-zoho-catalyst",
    category: "Zoho",
    projectName: "Referral Partner Portal and Client Portal",
    profile: {
      client: "Credit repair client (name to confirm)",
      industry: "Credit repair services",
      anonymised: "A credit repair company",
      facts: [
        { label: "Industry", value: "Credit repair services" },
        {
          label: "Applications modernised",
          value: "Referral Partner Portal and Client Portal",
        },
        { label: "Previous technology", value: "Legacy PHP" },
        { label: "New platform", value: "Zoho Catalyst with React.js" },
        { label: "System of record", value: "Zoho CRM" },
      ],
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: true,
      quote: false,
    },
    title:
      "How legacy PHP portals became modern, secure and intuitive digital experiences on Zoho Catalyst",
    summary:
      "Two legacy PHP portals rebuilt as modern, secure apps on Zoho Catalyst and React, with Zoho CRM kept as the single source of truth for partners, organisations and clients.",
    overview:
      "The client ran two separate portals on legacy PHP: a Referral Partner Portal where individual partners and organisations submitted and tracked leads, and a Client Portal where clients followed their credit repair process, including repaired and deleted accounts, outstanding accounts, invoices and assigned tasks. Both supported essential operations, but the client wanted to modernise the experience, address security concerns and add new functionality. We rebuilt both portals on Zoho Catalyst and React.js, keeping Zoho CRM as the central backend and single source of truth.",
    takeaways: [
      "Both legacy PHP portals were replaced with modern apps on Zoho Catalyst and React.js",
      "The modern architecture addresses the security concerns of the legacy apps",
      "Individual partners and organisations each have a dedicated experience, with team-level visibility for organisations",
      "The partner portal works in English and Spanish, with direct email and notification preferences",
      "Duplicate lead checks, document uploads, in-app notifications, CSV/PDF exports and a resources library",
      "Clients see credit repair progress, account statuses, invoices and pending tasks in one place",
    ],
    executive: {
      text: "The client runs a credit repair business supported by a network of referral partners, both individuals and organisations. Its operations depend on two portals: one where partners submit and track leads, and one where clients follow their credit repair progress. The project had to modernise both while preserving the existing business processes, and keep both driven by Zoho CRM data so partners, organisations and clients always see consistent information.",
    },
    challenges: [
      "Both portals ran on legacy PHP and needed modernising",
      "Security was a significant concern with the existing portal infrastructure",
      "The client wanted a more modern, maintainable architecture",
      "Lead submission and tracking needed to be more intuitive",
      "Both individual partners and organisations needed referral tracking",
      "Organisations needed visibility into their team's submissions and conversions",
      "Clients needed a simpler way to follow their credit repair progress",
      "Credit reports had to show repaired, deleted and outstanding accounts clearly",
      "Clients needed easy access to invoices and a structured to-do section",
    ],
    businessValue:
      "Legacy business applications became modern, user-friendly digital platforms without disrupting the processes underneath. Beyond the technology change, the client gained better communication, bilingual support, organisation-level performance tracking and clearer visibility into client credit repair activity.",
    duration: "3 to 4 weeks per portal",
    stack: ["Zoho Catalyst", "React.js", "Zoho CRM", "Node.js"],
    flow: [
      { name: "Partner portal", does: "Partners submit and track referrals" },
      { name: "Zoho Catalyst", does: "Checks, secures and syncs each request" },
      { name: "Zoho CRM", does: "The single source of truth" },
      { name: "Client portal", does: "Clients follow their credit repair" },
    ],
    situation:
      "The project involved modernising two distinct applications while preserving their existing business processes. The legacy PHP portals raised security concerns, partners and organisations needed better tools to submit and track referrals, and clients needed a clearer view of their credit repair journey.",
    solution:
      "Both portals are now purpose-built React apps on Zoho Catalyst. The partner portal serves individual partners and organisations in one place, and the client portal brings progress, invoices and tasks together. Both read from and write to Zoho CRM, so everyone sees the same information, and the existing processes kept running while the old portals were replaced.",
    approach: {
      intro:
        "We assessed both portals against the needs of three audiences: individual referral partners, partner organisations and clients. The goal was to improve the portals, not copy them, which led to three decisions.",
      points: [
        "Rebuild both portals on Zoho Catalyst and React, in place of the legacy PHP apps",
        "Keep Zoho CRM as the backend and single source of truth",
        "Design a dedicated, simple experience for each audience, with non-technical users in mind",
      ],
    },
    roles: [
      {
        name: "React",
        role: "The two apps partners and clients use, designed for non-technical users",
      },
      {
        name: "Zoho Catalyst",
        role: "Hosts both apps and handles sign-in, notifications and syncing with the CRM",
      },
      {
        name: "Zoho CRM",
        role: "The single source of truth for partners, organisations and clients",
      },
    ],
    delivery: {
      complexity: [
        "Replacing both portals without interrupting the CRM-driven processes that depended on them",
        "Serving individual partners and organisation admins from one portal, each with the right access",
        "Redesigning each experience and adding new features, rather than copying the old screens",
      ],
    },
    build: [
      {
        title: "Lead submission with checks built in",
        text: "Partners submit leads with phone and email duplicate checks, client consent and document uploads attached straight to the Zoho CRM record.",
      },
      {
        title: "Every referral, from lead to client",
        text: "Each referral is tracked from lead to converted client, and partners can request status updates and add notes that sync to the CRM.",
      },
      {
        title: "Dashboards for partner organisations",
        text: "Organisation admins see their team's performance, the leads each member submitted and the conversions, with reports to export as CSV or PDF.",
      },
      {
        title: "Bilingual, with live notifications",
        text: "The partner portal works in English and Spanish. CRM updates reach partners as in-app notifications, partners can email prospects directly, and a resources library holds guides, templates and training.",
      },
      {
        title: "A clear view for clients",
        text: "Clients see their credit repair progress, which accounts are repaired, deleted or still outstanding, their invoices, and a to-do list of the tasks waiting on them.",
      },
      {
        title: "Secure by design",
        text: "Modern sign-in with a password change on first login and self-service reset, separate access for partners and organisation admins, and protection against misuse.",
      },
    ],
    changes: [
      "Legacy PHP portals replaced with modern apps on Zoho Catalyst and React.js",
      "Security concerns addressed through a modernised architecture",
      "A dedicated experience for individual partners and for organisations",
      "Duplicate checks, consent logging and document uploads keep CRM records accurate",
      "The partner portal works in English and Spanish",
      "Direct email, in-app notifications and notification preferences",
      "Organisation admins see team performance, with CSV and PDF exports",
      "A resources library equips partners with guides, templates and training",
      "Clients see progress, account statuses, invoices and pending tasks in one place",
    ],
    service: { label: "Zoho Catalyst", href: "/zoho/zoho-catalyst" },
  },
 
  {
    kind: "case-study",
    slug: "srg-digi-world-website",
    category: "Website",
    projectName: "Company website",
    /* Our own project, so every item is ours to publish. */
    profile: {
      client: "SRG Digi World",
      industry: "Zoho and Salesforce consultancy",
      anonymised: "A technology consultancy",
    },
    approvals: {
      name: true,
      logo: true,
      images: true,
      outcomes: true,
      quote: true,
    },
    title: "Our own website, connected to Zoho CRM",
    summary:
      "We designed and built the site you are reading, then wired its enquiry form and live chat into the Zoho tools our team works in.",
    image: {
      src: "/assets/case-studies/srg-website.webp",
      alt: "The SRG Digi World homepage",
    },
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Zoho CRM",
      "Zoho SalesIQ",
      "Zoho PageSense",
    ],
    flow: [
      { name: "Enquiry form", does: "Checks the details before sending" },
      { name: "Site API", does: "Validates again and signs in to Zoho" },
      {
        name: "Zoho CRM",
        does: "Creates the lead with its source and service",
      },
      { name: "Sales team", does: "Follows up from the CRM record" },
    ],
    situation:
      "We recommend connected systems to clients, so our own site had to be one. It needed to explain Zoho, Salesforce and development work clearly, and turn an enquiry into a CRM lead without anyone copying it across by hand.",
    objectives: [
      "Explain Zoho, Salesforce and development services clearly",
      "Send every website enquiry to Zoho CRM as a lead, with no manual entry",
      "Keep live chat and lead data inside our existing Zoho setup",
      "Make new service pages possible without new layout work",
    ],
    solution:
      "A Next.js site built on one shared design system. Its enquiry form posts to a small server API that validates the details and creates the lead in Zoho CRM, and Zoho SalesIQ runs live chat behind the site's own chat button.",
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
      {
        title: "A pipeline that matches the sale",
        text: "Stages, fields and layouts mapped to how the team sells, with Blueprint guiding each step.",
      },
      {
        title: "CRM and Books in sync",
        text: "Contacts, products and prices shared between the two, so a won deal can start an invoice.",
      },
      {
        title: "Follow-up automation",
        text: "Assignment rules, reminders and Deluge functions for the steps people forget.",
      },
      {
        title: "Clean migration",
        text: "Existing records deduplicated, mapped and checked with the team before go-live.",
      },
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
      {
        title: "Mobile job sheets",
        text: "Forms for visits, materials, photos and signatures, usable on a phone.",
      },
      {
        title: "Role-based views",
        text: "Technicians, supervisors and the office each see the jobs and fields they need.",
      },
      {
        title: "Approval workflow",
        text: "Completed jobs move to a supervisor, with rejections returned with a reason.",
      },
      {
        title: "Connected billing",
        text: "Approved work passes to Books with the customer and line items attached.",
      },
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
    stack: [
      "Zoho One",
      "Zoho CRM",
      "Zoho Desk",
      "Zoho People",
      "Zoho Analytics",
    ],
    flow: [
      { name: "Current tools", does: "Audited and mapped" },
      { name: "Sales and support", does: "CRM and Desk go live first" },
      { name: "Finance and HR", does: "Books and People follow" },
      { name: "Analytics", does: "Reports across every team" },
    ],
    situation:
      "Each department chose its own software. Subscriptions overlap, customer data disagrees, and company-wide reporting is a monthly spreadsheet.",
    build: [
      {
        title: "App and data map",
        text: "Which Zoho app replaces which tool, and which system owns each record.",
      },
      {
        title: "Phased launch",
        text: "One department at a time, so daily work continues during the move.",
      },
      {
        title: "Access and security",
        text: "Central users, roles and sign-in policies across the suite.",
      },
      {
        title: "Training by role",
        text: "Sessions built around each team's real tasks.",
      },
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
      {
        title: "Process and layout cleanup",
        text: "Unused fields removed, stages defined and layouts reduced to what each role needs.",
      },
      {
        title: "Flow automation",
        text: "Routing, tasks and field updates handled by Flow, with Apex where the logic needs it.",
      },
      {
        title: "Discount approvals",
        text: "Thresholds and approvers set up in Salesforce with a full audit trail.",
      },
      {
        title: "Dashboards",
        text: "Pipeline, activity and forecast views for reps and managers.",
      },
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
      {
        title: "Case intake",
        text: "Email-to-Case, web forms and chat feeding one set of queues.",
      },
      {
        title: "Routing and targets",
        text: "Omni-Channel routing with entitlements and milestones for response times.",
      },
      {
        title: "Agent console",
        text: "Customer history, related cases and macros on one screen.",
      },
      {
        title: "Knowledge base",
        text: "Reviewed articles agents can search and share.",
      },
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
      {
        title: "Data ownership",
        text: "Agreement on which system owns each field before any sync is written.",
      },
      {
        title: "API integration",
        text: "Events and APIs that pass orders out and bring status back.",
      },
      {
        title: "Error handling",
        text: "Retries, logging and alerts so a failed record is noticed and fixed.",
      },
      {
        title: "Test and release",
        text: "Sandbox testing with real scenarios and a planned cutover.",
      },
    ],
    changes: [
      "No second entry of closed deals",
      "Sales sees order and invoice status",
      "Sync failures are visible and recoverable",
    ],
    service: {
      label: "Integration and automation",
      href: "/services/integration-automation",
    },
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
      {
        title: "Page structure",
        text: "Navigation and page content planned around what buyers ask.",
      },
      {
        title: "Design system",
        text: "Reusable sections that keep new pages consistent.",
      },
      {
        title: "Performance and access",
        text: "Optimised images, keyboard support and semantic markup.",
      },
      {
        title: "Search continuity",
        text: "Redirects and metadata planned to protect existing rankings.",
      },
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
      {
        title: "Secure accounts",
        text: "Sign-in and permissions tied to the customer's CRM record.",
      },
      {
        title: "Self-service pages",
        text: "Orders, invoices, documents and requests in one place.",
      },
      {
        title: "CRM integration",
        text: "Live reads and controlled updates through the Zoho or Salesforce API.",
      },
      {
        title: "Notifications",
        text: "Email updates when a request or order changes.",
      },
    ],
    changes: [
      "Customers get routine answers themselves",
      "Requests reach the CRM with context",
      "Staff work from one record",
    ],
    service: { label: "Custom development", href: "/custom-development" },
  },
];

/** Short labels used on every card and page, so the two kinds never blur. */
export const kindLabel: Record<Project["kind"], string> = {
  "case-study": "Client case study",
  example: "Illustrative example",
};

/** What a case study may show publicly, given what the client approved. */
export function publicView(s: CaseStudy) {
  const a = s.approvals;
  return {
    client: a.name ? s.profile.client : s.profile.anonymised,
    industry: s.profile.industry,
    logo: a.logo ? s.logo : undefined,
    image: a.images ? s.image : undefined,
    liveUrl: a.name ? s.liveUrl : undefined,
    changes: a.outcomes ? s.changes : [],
    results: a.outcomes ? s.results : undefined,
    metrics: a.outcomes ? s.metrics : undefined,
    quote: a.quote ? s.quote : undefined,
  };
}

export const caseStudies = projects.filter(
  (p): p is CaseStudy => p.kind === "case-study",
);
export const exampleProjects = projects.filter(
  (p): p is ExampleProject => p.kind === "example",
);
export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
