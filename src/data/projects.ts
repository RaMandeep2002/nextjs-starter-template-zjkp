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

/* Never name the client in the story text (title, summary, situation,
   objectives, solution, build, changes). The name lives only in
   profile.client, so it stays hidden until approvals.name is true. */
export type CaseStudy = ProjectBase & {
  kind: "case-study";
  profile: {
    /** Real client name. Shown only when approvals.name is true. */
    client: string;
    industry: string;
    /** Shown in place of the name until it is approved, e.g. "An agriculture trading company". */
    anonymised: string;
  };
  /** What the client was trying to achieve, and their requirements. */
  objectives: string[];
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
    /* Source: Agrim Case Study (Dec 8, 2026). Left out on purpose: exact customer, vendor and staff counts.
       VERIFY: switch each approval on only once the client agrees. */
    kind: "case-study",
    slug: "agricultural-order-management-zoho",
    category: "Zoho",
    profile: {
      client: "Agrim",
      industry: "Agricultural product distribution",
      anonymised: "An Indian agricultural distributor",
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: false,
      quote: false,
    },
    logo: "/assets/clients/agrim.png",
    title: "High-volume agricultural order management on Zoho",
    summary:
      "A connected Zoho platform that automates the whole order lifecycle for an agricultural distributor, from KYC and quotation to fulfilment, invoicing and support.",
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
      "The business connects agricultural product vendors with retailers across India. As order volumes and its network grew, each order needed several manual checks before it could move, and stock or vendor shortfalls interrupted the flow. Quotations, payments, sales and purchase orders, fulfilment and invoicing weren't connected, compliance steps such as e-way bills added overhead, and peak demand made bottlenecks and failed fulfilments more likely.",
    objectives: [
      "Handle far higher order volumes without adding manual work",
      "Decide fulfilment automatically from stock and vendor availability",
      "Connect quotation, payment, sales order, purchase order and invoice in one flow",
      "Give vendors a way to accept, pack and submit proof of orders",
      "Route support requests and exceptions through structured tickets",
      "Automate compliance steps such as e-way bills and invoice reporting",
    ],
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
    ],
    delivery: {
      phases: [
        "Discovery and process mapping",
        "Target process and business rules",
        "Configuration and custom development",
        "Testing every fulfilment combination",
        "Rollout and onboarding",
        "Ongoing enhancement",
      ],
      complexity: [
        "Working out fulfilment automatically and splitting each order across warehouses and vendors",
        "Testing single and multi-warehouse, single and multi-vendor combinations",
        "Large customer and vendor data sets, with financial, support and compliance steps in the same journey",
        "Error logging and re-runs for critical order functions",
      ],
      aftercare:
        "After go-live we kept enhancing and supporting the platform as the business and its requirements grew.",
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
      "Orders move faster from placement to delivery",
      "Fewer order errors and failed fulfilments",
      "Support handles 70 to 80% more tickets",
      "The platform supported 10 to 12 new warehouses as the business grew",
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
    profile: {
      client: "Ignite Volleyball Club & Foundation",
      industry: "Sports management and coaching",
      anonymised: "A US volleyball club",
    },
    approvals: {
      name: true,
      logo: true,
      images: false,
      outcomes: true,
      quote: false,
    },
    logo: "/assets/clients/ignite-volleyball.png",
    title: "Volleyball tryouts and team selection, run on Zoho",
    summary:
      "A Zoho CRM and Creator system that replaced a manual annual process: registration, tryout numbering, live scoring, team selection and parent updates.",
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
      "Every year the club registers athletes, numbers them, evaluates them in fast live tryouts and places them on a limited number of teams. All of it ran on manual administration. Returning athletes were entered again each season, numbering rules were hard to apply mid-session, scores were inconsistent, and team assignments and parent contact were spread across people and tools.",
    objectives: [
      "One record per athlete across seasons, linked to their parent or guardian",
      "Tryout numbers that follow the club's gender and age rules automatically",
      "Consistent scoring that evaluators can enter during live sessions",
      "Team assignments and athlete status tracked in one place",
      "Calls and texts to parents, with the history kept on the athlete record",
      "No re-entry of registration data from external clubs",
    ],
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
    /* Source: Relemac Cables Case Study (Dec 8, 2026). Left out on purpose: headcount and government-vendor details.
       VERIFY: switch each approval on only once the client agrees. */
    kind: "case-study",
    slug: "manufacturing-erp-zoho-creator",
    category: "Zoho",
    profile: {
      client: "Relemac Cables",
      industry: "Cable manufacturing",
      anonymised: "An Indian cable manufacturer",
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: false,
      quote: false,
    },
    logo: "/assets/clients/relemac-technologies.png",
    title: "A manufacturing ERP built on Zoho Creator",
    summary:
      "An existing Creator app extended into a complete ERP for custom wire manufacturing, connecting sales, procurement, production, inventory, quality and dispatch, with accounts kept in Busy.",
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
      "The company makes customised wire products to each customer's specification, across two branches and warehouses and more than 100 SKUs. It already had a Zoho Creator app, but the wider process ran on manual systems. Orders weren't connected to production, schedules and bills of materials lived on paper, raw materials and work in progress were tracked by hand, and tools sent out for repair were hard to follow. Management had no single view of the business.",
    objectives: [
      "Close the loop between sales and manufacturing",
      "Centralise production, inventory, quality and dispatch",
      "Replace paper schedules and BOMs with controlled digital records",
      "Improve coordination between procurement and production",
      "Track assets and tool repairs with clear accountability",
      "Keep the existing Busy accounting system, connected to operations",
    ],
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
      "Production schedules and BOMs are digital, not on paper",
      "Sales information flows through to procurement, production and dispatch",
      "Management can see pending work, exceptions and bottlenecks",
      "Tool repairs are tracked through to their return",
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
   {
    /* Source: Splendid Project Scope Document (Dec 8, 2026). Left out on purpose: the client admin's email and internal organisation and tax data.
       VERIFY: switch each approval on only once the client agrees. */
    kind: "case-study",
    slug: "vendor-portal-zoho-inventory",
    category: "Zoho",
    profile: {
      client: "Splendid Group",
      industry: "Supply chain and logistics",
      anonymised: "A global supply chain company",
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: false,
      quote: false,
    },
    logo: "/assets/clients/splendid-group.png",
    title: "A vendor portal across several Zoho Inventory organisations",
    summary:
      "A Zoho Creator portal that gives vendors one place to see stock, purchase orders and shipments from several Zoho Inventory organisations, with Zoho Desk for support.",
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
      "The company is a global supply chain partner for airlines and mobility providers. Its team ran sales orders, purchase orders and shipments in Zoho Inventory across several organisations, and that worked well internally. Vendors, though, couldn't see stock across organisations or follow shipments of what they'd supplied, and the standard vendor portal didn't go far enough. It also needed a structured way to handle support.",
    objectives: [
      "One portal for vendors instead of several organisation-specific systems",
      "Stock, purchase order and shipment visibility across organisations",
      "Self-registration and automatic onboarding with the right permissions",
      "Keep Zoho Inventory as the operational source, undisturbed",
      "Support tickets categorised by location and assigned to the right agent",
    ],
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
      "Vendors see stock, orders and shipments in one place",
      "One dashboard replaces several organisation-specific systems",
      "New vendors onboard themselves, with less admin",
      "Zoho Inventory stays the single source of truth",
    ],
    service: { label: "Zoho Creator", href: "/zoho/zoho-creator" },
  },
  {
    /* Source: GCIA Case Study and Project Scope Document (Dec 7–8, 2026). Left out on purpose: the client admin's email.
       VERIFY: switch each approval on only once the client agrees. */
    kind: "case-study",
    slug: "export-operations-zoho-creator-books",
    category: "Zoho",
    profile: {
      client: "Great Cheer America Inc. (GCIA)",
      industry: "Commodity export",
      anonymised: "A US export company",
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: false,
      quote: false,
    },
    title: "Export operations run on Zoho Creator and Books",
    summary:
      "An operational layer in Zoho Creator, connected to Zoho Books, that moves purchase orders, container bookings, ITN filing and packing lists out of spreadsheets and into one system.",
    duration: "About 1.5 months",
    stack: ["Zoho Creator", "Zoho Books"],
    flow: [
      { name: "Zoho Books", does: "Purchase order raised and synced" },
      { name: "Booking", does: "Containers booked and tracked" },
      { name: "ITN filing", does: "Record, task and deadline created" },
      { name: "Port arrival", does: "Hand-off to Books for invoicing" },
    ],
    situation:
      "The company buys commodities from US suppliers and sells them to overseas buyers, financing each deal in the middle. Its export process ran across Zoho Books, several spreadsheets, Excel and Dropbox, tied together by hand. Packing lists were typed in Excel, booking documents were re-created for every supplier, and time-critical steps such as ITN filing depended on staff remembering deadlines.",
    objectives: [
      "One set of records for every shipment, instead of several spreadsheets",
      "Keep Zoho Books as the financial system of record",
      "Never miss an ITN filing deadline",
      "Produce packing lists and booking documents from the system, in the company's own format",
      "Give management one view of shipments, bookings and pending tasks",
    ],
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
      "No re-keying between Zoho Books and operations",
      "ITN filings no longer depend on someone remembering the deadline",
      "Packing lists and booking documents are generated, not typed in Excel",
      "One view of every shipment",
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
    profile: {
      client: "Credit repair client (name to confirm)",
      industry: "Credit repair services",
      anonymised: "A credit repair company",
    },
    approvals: {
      name: false,
      logo: false,
      images: false,
      outcomes: false,
      quote: false,
    },
    title: "Referral partner and client portals, rebuilt on Zoho Catalyst",
    summary:
      "Two legacy PHP portals rebuilt as modern, secure apps on Zoho Catalyst and React, with Zoho CRM kept as the single source of truth for partners, organisations and clients.",
    duration: "3 to 4 weeks per portal",
    stack: ["Zoho Catalyst", "React.js", "Zoho CRM", "Node.js"],
    flow: [
      { name: "Partner portal", does: "Partners submit and track referrals" },
      { name: "Zoho Catalyst", does: "Checks, secures and syncs each request" },
      { name: "Zoho CRM", does: "The single source of truth" },
      { name: "Client portal", does: "Clients follow their credit repair" },
    ],
    situation:
      "The company runs a credit repair business supported by a network of referral partners, both individuals and organisations. It relied on two portals built on legacy PHP: one where partners submitted and tracked leads, and one where clients followed their credit repair progress. Both supported essential operations, but security was a significant concern and the applications needed a more modern, maintainable architecture. Partners needed an easier way to submit and track leads, organisations couldn't see how their team was performing, and clients needed a simpler view of their accounts, invoices and the tasks waiting on them.",
    objectives: [
      "Replace both legacy PHP portals with a secure, maintainable architecture",
      "Keep the existing CRM-driven business processes running without disruption",
      "A simpler way for partners to submit leads and track their referrals",
      "Team performance, lead and conversion visibility for partner organisations",
      "Better communication tools, in English and Spanish",
      "A clear view of credit repair progress, invoices and client tasks",
    ],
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
      "Both legacy PHP portals replaced with secure, modern apps",
      "Duplicate checks, consent and document uploads keep CRM records accurate",
      "Organisations see team performance, leads and conversions",
      "Clients see progress, invoices and pending tasks in one place",
      "Partners work in English or Spanish, with resources built in",
    ],
    service: { label: "Zoho Catalyst", href: "/zoho/zoho-catalyst" },
  },
 
  {
    kind: "case-study",
    slug: "srg-digi-world-website",
    category: "Website",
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
