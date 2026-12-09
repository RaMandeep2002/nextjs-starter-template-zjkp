import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  Bot,
  Cloud,
  Code2,
  Database,
  Layers3,
  LayoutTemplate,
  Map as MapIcon,
  CreditCard,
  MessageSquare,
  ScanSearch,
  Server,
  Smartphone,
  Target,
  Megaphone,
  Palette,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

export type Service = {
  slug: string;
  category:
    | "Zoho"
    | "Salesforce"
    | "Website Development"
    | "Custom Development"
    | "Business Automation & AI"
    | "Services";
  title: string;
  eyebrow: string;
  description: string;
  overview: string;
  icon: LucideIcon;
  accent: string;
  features: { title: string; text: string; icon: LucideIcon }[];
  benefits: string[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

const sharedFaqs = [
  {
    question: "How quickly can we get started?",
    answer:
      "We typically begin with a focused discovery session within one week, then share a practical roadmap with clear milestones and owners.",
  },
  {
    question: "Do you support existing implementations?",
    answer:
      "Yes. We can audit, improve, migrate, or take over an existing setup without forcing you into a ground-up rebuild.",
  },
];

export const services: Service[] = [
  {
    slug: "zoho-one",
    category: "Zoho",
    title: "Zoho One",
    eyebrow: "One operating system for your business",
    icon: Workflow,
    accent: "from-cyan-500 to-blue-600",
    description:
      "Connect every team, process, and customer touchpoint in one intelligent business suite.",
    overview:
      "Zoho One is a comprehensive and integrated suite of applications designed to streamline business operations and improve productivity such as Zoho CRM, Zoho Books, Zoho Campaigns, Zoho Projects, Zoho Desk, Zoho Social, Zoho Inventory, Zoho People, and many more, covering a wide range of business functions.",
    features: [
      {
        title: "Comprehensive suite of integrated business applications ",
        text: "With Zoho One, you get a unified suite that ensures your business processes will run like clockwork.",
        icon: Cloud,
      },
      {
        title: "Centralized management and administration ",
        text: "Zoho One provides a unified platform for all your operations, activities, and employees and helps you run your business just the way you want. ",
        icon: Bot,
      },
      {
        title: "Scalable and customizable solutions ",
        text: "With Zoho One, your business data is automatically structured, blended, and displayed in pre-built reports and dashboards ",
        icon: BarChart3,
      },
      {
        title: "Streamlined business processes ",
        text: "Zoho One helps you with sales, marketing, analytics, HR, productivity, employee management, back-office tasks, collaboration, and document storage needs.",
        icon: BarChart3,
      },
    ],
    benefits: [
      "Faster cross-team handoffs",
      "More visibility across the business",
      "A scalable system your people will use",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-crm",
    category: "Zoho",
    title: "Zoho CRM",
    eyebrow: "Turn relationships into revenue",
    icon: Users,
    accent: "from-amber-400 to-orange-600",
    description:
      "Give your sales team a clearer pipeline, better context, and more time for the conversations that matter.",
    overview:
      "Zoho CRM is a cloud-based customer relationship management software that helps businesses manage their sales, marketing, and customer support activities. It helps you harness the power of omni-channel presence, segmentation, KPIs, predictive intelligence, and more to deliver personalized experiences to your customers.",
    features: [
      {
        title: "Pipeline clarity",
        text: "Know what is moving, what is stuck, and where to focus next.",
        icon: BarChart3,
      },
      {
        title: "Smart automation",
        text: "Keep follow-ups, routing, and updates consistent without manual nudging.",
        icon: Bot,
      },
      {
        title: "Connected context",
        text: "Give every customer-facing teammate the full story in one place.",
        icon: Users,
      },
    ],
    benefits: [
      "More qualified conversations",
      "Shorter sales cycles",
      "A CRM people enjoy using",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-creator",
    category: "Zoho",
    title: "Zoho Creator",
    eyebrow: "Build the exact app your business needs",
    icon: Code2,
    accent: "from-violet-500 to-fuchsia-600",
    description:
      "Create flexible low-code applications that turn unique processes into a competitive advantage.",
    overview:
      "Zoho Creator is a low-code application development platform that allows businesses to build custom web and mobile applications without needing extensive coding skills or resources. This platform combines intuitive, visual builders and readymade code blocks to help you build modern business apps fast and with ease.",
    features: [
      {
        title: "Purpose-built apps",
        text: "Digitize the processes that make your business different.",
        icon: Code2,
      },
      {
        title: "Low-code speed",
        text: "Launch useful tools quickly and evolve them without heavy overhead.",
        icon: Sparkles,
      },
      {
        title: "Connected data",
        text: "Keep your applications in sync with the rest of your tech stack.",
        icon: Workflow,
      },
    ],
    benefits: [
      "Less spreadsheet dependency",
      "Processes designed around your reality",
      "Faster internal innovation",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-analytics",
    category: "Zoho",
    title: "Zoho Analytics",
    eyebrow: "Make every number useful",
    icon: BarChart3,
    accent: "from-emerald-400 to-teal-600",
    description:
      "Turn scattered data into the sharp, visual insight your teams need to move with intent.",
    overview:
      "Zoho Analytics allows you to gather, analyze, and visualize your data and enables you to make informed decisions and gain a competitive edge by leveraging the full potential of their data. You can track key business metrics, see longtime trends, identify outliers and predict the future.",
    features: [
      {
        title: "Live dashboards",
        text: "See the health of your business at a glance with role-based views.",
        icon: BarChart3,
      },
      {
        title: "Data storytelling",
        text: "Turn complex metrics into narratives that are easy to understand.",
        icon: Sparkles,
      },
      {
        title: "Trusted foundations",
        text: "Create a consistent reporting layer across your key systems.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      "Fewer reporting bottlenecks",
      "Better forecast confidence",
      "A shared language for performance",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-books",
    category: "Zoho",
    title: "Zoho Books",
    eyebrow: "Finance that keeps pace",
    icon: ShoppingCart,
    accent: "from-sky-400 to-cyan-600",
    description:
      "Bring order to your finances with a connected, practical accounting experience.",
    overview:
      "Zoho Books is a cloud-based accounting software designed for small and medium-sized businesses. It provides businesses with the tools they need to manage their finances effectively and make informed decisions about their operations.",
    features: [
      {
        title: "Invoice faster",
        text: "Create professional invoices and keep collections moving.",
        icon: Sparkles,
      },
      {
        title: "Stay in control",
        text: "Know your cash position without waiting for month-end surprises.",
        icon: ShieldCheck,
      },
      {
        title: "Connect the dots",
        text: "Tie finance activity back to your customer and operations data.",
        icon: Workflow,
      },
    ],
    benefits: [
      "Cleaner books",
      "Faster collections",
      "A finance process built for growth",
    ],
     process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "sales-cloud",
    category: "Salesforce",
    title: "Sales Cloud",
    eyebrow: "A clearer path from lead to loyal customer",
    icon: Users,
    accent: "from-blue-500 to-indigo-700",
    description:
      "Bring your sales process, customer context, and growth teams into sharper focus.",
    overview:
      "Sales Cloud is a CRM platform offered by Salesforce that allows businesses to manage their sales processes, track leads and opportunities, and engage with customers in real-time. It helps you follow up on leads, identify key contacts and see a clear, customizable view of all your sales details.",
    features: [
      {
        title: "Pipeline intelligence",
        text: "Make the next best action visible across every opportunity.",
        icon: BarChart3,
      },
      {
        title: "Sales productivity",
        text: "Automate the updates and admin that slow your team down.",
        icon: Bot,
      },
      {
        title: "Revenue alignment",
        text: "Create shared visibility between sales, marketing, and leadership.",
        icon: Users,
      },
    ],
    benefits: [
      "More reliable forecasts",
      "Higher seller productivity",
      "A consistent customer journey",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "service-cloud",
    category: "Salesforce",
    title: "Service Cloud",
    eyebrow: "Service that feels human at scale",
    icon: Sparkles,
    accent: "from-rose-500 to-orange-500",
    description:
      "Help your service teams resolve issues faster and build relationships that last.",
    overview:
      "Service Cloud is a customer service management platform offered by Salesforce that allows businesses to provide exceptional customer service and support.",
    features: [
      {
        title: "Omnichannel support",
        text: "Meet customers where they are with a consistent service experience.",
        icon: Users,
      },
      {
        title: "Agent clarity",
        text: "Put the right history, tools, and next action in one view.",
        icon: Sparkles,
      },
      {
        title: "Proactive care",
        text: "Use insight to spot friction before it becomes a complaint.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      "Faster resolution times",
      "More consistent service",
      "Higher customer confidence",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "marketing-cloud",
    category: "Salesforce",
    title: "Marketing Cloud",
    eyebrow: "More relevant marketing, at every stage",
    icon: Megaphone,
    accent: "from-purple-500 to-pink-600",
    description:
      "Design connected campaigns that turn attention into meaningful customer relationships.",
    overview:
      "Marketing Cloud is a digital marketing automation platform offered by Salesforce that allows businesses to create, execute, and manage their marketing campaigns across multiple channels. It’s a data-first digital marketing platform that saves time and helps you deliver relevant content across email, web, mobile, and more.",
    features: [
      {
        title: "Journey orchestration",
        text: "Build useful, timely experiences around how people actually engage.",
        icon: Workflow,
      },
      {
        title: "Audience intelligence",
        text: "Turn customer signals into more relevant marketing decisions.",
        icon: Users,
      },
      {
        title: "Measured growth",
        text: "Connect campaign effort to the outcomes your business cares about.",
        icon: BarChart3,
      },
    ],
    benefits: [
      "More relevant engagement",
      "Better campaign visibility",
      "A stronger relationship with your audience",
    ],
    process: [
      {
        title: "Discuss",
        text: "We start with a focused discovery session to map your sales funnel, team roles, and revenue goals — building a shared picture of what success looks like.",
      },
      {
        title: "Analyze",
        text: "We dig into your existing data, workflows, and pain points to surface gaps, inefficiencies, and the highest-impact opportunities for your CRM.",
      },
      {
        title: "Prioritize and Develop",
        text: "We rank improvements by business impact and begin building — configuring pipelines, automations, and integrations tailored to how your team actually sells.",
      },
      {
        title: "Train",
        text: "We deliver hands-on training for every user role so your team feels confident, productive, and ready to get value from the CRM from day one.",
      },
      {
        title: "Develop",
        text: "We stay close post-launch — measuring adoption, gathering feedback, and continuously refining the system as your sales process evolves.",
      },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-catalyst",
    category: "Zoho",
    title: "Zoho Catalyst",
    eyebrow: "Serverless apps that plug into Zoho",
    icon: Server,
    accent: "from-red-500 to-blue-600",
    description:
      "Custom apps and backends on Zoho's serverless platform: functions, data store and jobs that plug straight into the rest of your Zoho stack.",
    overview:
      "Zoho Catalyst is Zoho's full-stack serverless platform. It lets us build the pieces Zoho's ready-made apps don't cover, such as customer portals, custom APIs, scheduled data jobs and AI features, without you managing a single server. Because it lives inside the Zoho ecosystem, everything we build talks directly to your CRM, Books, Creator and Desk, with authentication and scaling handled for you.",
    features: [
      {
        title: "Functions and AppSail",
        text: "Serverless functions and AppSail-hosted web apps in Node.js, Java or Python that scale automatically with demand.",
        icon: Code2,
      },
      {
        title: "Data Store and Cron",
        text: "A managed relational data store plus scheduled jobs for syncs, reports and clean-ups that run on time, every time.",
        icon: Database,
      },
      {
        title: "Custom integrations",
        text: "Connect Zoho to payment gateways, ERPs, marketplaces and in-house systems through secure Catalyst APIs.",
        icon: Workflow,
      },
      {
        title: "Built-in AI and search",
        text: "Use Catalyst's Zia services, QuickML and search to add OCR, predictions and smart search to your apps.",
        icon: Sparkles,
      },
    ],
    benefits: [
      "No servers to patch or manage",
      "Apps that talk to Zoho natively",
      "Pay only for what you use",
      "Launch custom tools in weeks, not months",
    ],
    process: [
      { title: "Scope", text: "We define what the app or integration must do and how it fits your Zoho stack." },
      { title: "Architect", text: "We design functions, data models and APIs on Catalyst for security and scale." },
      { title: "Build and test", text: "We develop in short cycles with staging environments and demos along the way." },
      { title: "Deploy and support", text: "We push to production, set up monitoring and keep improving after launch." },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zoho-pos",
    category: "Zoho",
    title: "Zoho POS",
    eyebrow: "Retail and billing, synced in real time",
    icon: ShoppingCart,
    accent: "from-blue-500 to-sky-600",
    description:
      "Point of sale set up for your stores, with inventory, pricing and payments synced to Zoho Books and Inventory in real time.",
    overview:
      "Zoho POS brings billing, stock and customer data together at the counter. We set it up for how your stores actually run, with catalogues, pricing rules, taxes, registers and staff roles, then connect it to Zoho Inventory and Books so every sale updates stock and accounts instantly. Whether you run one shop or a chain across cities, your team gets fast checkout and you get a live view of the business.",
    features: [
      {
        title: "Store setup",
        text: "Products, variants, price lists, taxes, registers and staff permissions configured for each location.",
        icon: ShoppingCart,
      },
      {
        title: "Inventory sync",
        text: "Real-time stock updates across stores and warehouses, with low-stock alerts and transfers.",
        icon: Layers3,
      },
      {
        title: "Books integration",
        text: "Sales, refunds and payments posted to Zoho Books automatically, ready for reconciliation and GST.",
        icon: BarChart3,
      },
      {
        title: "Payments and hardware",
        text: "Card terminals, UPI, barcode scanners and receipt printers set up and tested before go-live.",
        icon: CreditCard,
      },
    ],
    benefits: [
      "Faster checkout at the counter",
      "Accurate stock across every store",
      "Accounts that update themselves",
      "One live view of all locations",
    ],
    process: [
      { title: "Discover", text: "We review your stores, products, pricing and current billing process." },
      { title: "Configure", text: "We set up catalogues, taxes, registers, hardware and user roles." },
      { title: "Integrate", text: "We connect POS to Zoho Inventory, Books and your payment providers." },
      { title: "Train and launch", text: "We train store staff, run a pilot and support you through go-live." },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "zia-agents",
    category: "Zoho",
    title: "Zia Agents",
    eyebrow: "AI agents that work inside Zoho",
    icon: Bot,
    accent: "from-emerald-500 to-blue-600",
    description:
      "AI agents built on Zoho Zia that answer, qualify and act inside your CRM and apps, trained on your own data and processes.",
    overview:
      "Zia Agents are AI teammates that live inside your Zoho apps. We design agents that answer customer questions, qualify leads, update records, draft replies and trigger workflows, grounded in your own knowledge base and CRM data. Each agent has clear limits on what it can see and do, with humans kept in the loop for the decisions that matter.",
    features: [
      {
        title: "Agent design",
        text: "We define each agent's role, tone, knowledge sources and guardrails around a real business task.",
        icon: Bot,
      },
      {
        title: "Custom actions",
        text: "Agents that do real work: create leads, update deals, raise tickets or call your own APIs.",
        icon: Code2,
      },
      {
        title: "CRM workflows",
        text: "Agents wired into Zoho CRM and Desk workflows so tasks move forward without manual nudging.",
        icon: Workflow,
      },
      {
        title: "Conversational channels",
        text: "Deploy agents on your website, WhatsApp, SalesIQ chat or inside Zoho apps for your own team.",
        icon: MessageSquare,
      },
    ],
    benefits: [
      "Instant answers for customers, day and night",
      "Leads qualified before a rep picks up",
      "Less repetitive data entry",
      "AI that stays within your rules",
    ],
    process: [
      { title: "Identify", text: "We find the repetitive tasks where an agent can save the most time." },
      { title: "Design", text: "We define the agent's knowledge, actions, permissions and hand-off rules." },
      { title: "Build and test", text: "We configure the agent, connect actions and test it on real scenarios." },
      { title: "Launch and tune", text: "We roll it out, review conversations and refine it as it learns." },
    ],
    faqs: sharedFaqs,
  },
];

export const webService: Service = {
  slug: "website-development",
  category: "Website Development",
  title: "Website Development",
  eyebrow: "Digital experiences with a point of view",
  icon: Palette,
  accent: "from-blue-500 to-violet-600",
  description:
    "High-performing websites that make your brand easier to trust, understand, and choose.",
  overview:
    "Your website is often the first meaningful moment someone has with your business. We combine strategy, design, content, and engineering to make that moment feel clear, premium, and useful.",
  features: [
    {
      title: "Strategy-led design",
      text: "Every page earns its place in the customer journey.",
      icon: Sparkles,
    },
    {
      title: "Built to perform",
      text: "Fast, accessible experiences that feel considered on every screen.",
      icon: Code2,
    },
    {
      title: "Ready to grow",
      text: "Flexible foundations your team can build on after launch.",
      icon: Workflow,
    },
  ],
  benefits: [
    "A sharper first impression",
    "More qualified enquiries",
    "A website that works as hard as you do",
  ],
  process: [
    {
      title: "Discover",
      text: "We understand your audience, offer, and ambition.",
    },
    {
      title: "Design",
      text: "We turn strategy into a distinctive, conversion-minded experience.",
    },
    {
      title: "Build",
      text: "We launch a fast, polished, easy-to-manage digital home.",
    },
  ],
  faqs: sharedFaqs,
};

export const marketingService: Service = {
  slug: "custom-development",
  category: "Custom Development",
  title: "Custom Development",
  eyebrow: "Technology built around your business",
  icon: Code2,
  accent: "from-blue-500 to-indigo-700",
  description:
    "Build tailored websites, web applications, APIs, and software solutions designed around your unique business needs.",
  overview:
    "Off-the-shelf software cannot solve every business challenge. We build custom digital solutions that fit your workflows, connect your systems, and help your business operate more efficiently. From powerful web applications to scalable backend systems, every solution is designed with performance, security, and long-term growth in mind.",
  features: [
    {
      title: "Custom web applications",
      text: "Develop responsive, user-friendly web applications tailored to your business workflows and customer needs.",
      icon: Code2,
    },
    {
      title: "API development & integration",
      text: "Connect your tools, automate data exchange, and build reliable APIs that make your systems work together.",
      icon: Workflow,
    },
    {
      title: "Scalable software solutions",
      text: "Create secure, maintainable applications with an architecture designed to support future growth.",
      icon: Layers3,
    },
  ],
  benefits: [
    "Solutions tailored to your business requirements",
    "Improved efficiency through automation and integration",
    "Secure, scalable, and maintainable software",
  ],
  process: [
    {
      title: "Discover",
      text: "We understand your goals, workflows, technical requirements, and the problems your software needs to solve.",
    },
    {
      title: "Develop",
      text: "We design, build, and test your solution using suitable technologies and proven development practices.",
    },
    {
      title: "Deploy & improve",
      text: "We launch your application, monitor its performance, and help you refine it as your business evolves.",
    },
  ],
  faqs: sharedFaqs,
};

/** Optional extras ServiceTemplate renders when present. */
type ServiceWithExtras = Service & {
  tools?: string[];
  related?: { title: string; href: string }[];
};

/**
 * Supporting services from the "More ways we help" list on /services.
 * Each renders at /services/[slug].
 */
export const supportServices: ServiceWithExtras[] = [
  {
    slug: "crm-implementation",
    category: "Services",
    title: "CRM implementation and strategy",
    eyebrow: "A CRM shaped around how you sell",
    icon: Users,
    accent: "from-blue-500 to-indigo-600",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use. We map how you sell and support today, then design the CRM around it.",
    overview:
      "Most CRM projects stall because the tool was set up before anyone agreed how the business sells. We start with your real process: who owns a lead, what moves a deal forward, where handoffs break. Then we design pipelines, fields and automations around it, migrate your data cleanly, and train every role so the CRM becomes the place work actually happens.",
    features: [
      {
        title: "Process mapping",
        text: "Workshops with sales, support and ops to document how leads, deals and cases move today and where they get stuck.",
        icon: MapIcon,
      },
      {
        title: "Pipeline design",
        text: "Stages, fields, scoring and automations that reflect your sales motion, not a generic template.",
        icon: Target,
      },
      {
        title: "Data migration",
        text: "Contacts, accounts and history moved from spreadsheets or an old CRM, deduplicated and mapped correctly.",
        icon: Database,
      },
      {
        title: "User training",
        text: "Role-based sessions and short guides so reps, managers and admins are confident from the first day.",
        icon: Sparkles,
      },
    ],
    benefits: [
      "One source of truth for every customer",
      "Forecasts you can trust",
      "Less manual follow-up for reps",
      "Higher CRM adoption across teams",
    ],
    process: [
      { title: "Discover", text: "We interview each team and map your current sales and support process end to end." },
      { title: "Design", text: "We turn that map into a CRM blueprint: objects, stages, automations and reports." },
      { title: "Build and migrate", text: "We configure the CRM, connect your tools and move your data across safely." },
      { title: "Train and refine", text: "We train every role, watch adoption after launch and adjust what isn't working." },
    ],
    tools: ["Zoho CRM", "Salesforce Sales Cloud", "Zoho Desk", "Service Cloud", "Zoho Flow", "MuleSoft"],
    related: [
      { title: "Zoho CRM", href: "/zoho/zoho-crm" },
      { title: "Sales Cloud", href: "/salesforce/sales-cloud" },
      { title: "Data and business intelligence", href: "/services/data-intelligence" },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "data-intelligence",
    category: "Services",
    title: "Data and business intelligence",
    eyebrow: "Decisions grounded in a sharper picture",
    icon: BarChart3,
    accent: "from-emerald-500 to-teal-600",
    description:
      "Bring scattered data together so every decision is grounded in a sharper picture, with dashboards people open every morning.",
    overview:
      "Your numbers live in the CRM, the accounting system, spreadsheets and a dozen apps, and they rarely agree. We pull them into one model, clean and reconcile them, and build dashboards around the questions your leaders actually ask, so the weekly meeting starts with answers instead of arguments about whose report is right.",
    features: [
      {
        title: "Data cleanup",
        text: "Deduplicate, standardise and reconcile records so every report starts from the same trustworthy base.",
        icon: ScanSearch,
      },
      {
        title: "Dashboards and reports",
        text: "Focused dashboards for leadership, sales, finance and ops, built around the decisions each team makes.",
        icon: BarChart3,
      },
      {
        title: "KPI tracking",
        text: "Clear definitions, targets and alerts for the metrics that matter, updated automatically.",
        icon: Activity,
      },
      {
        title: "Data pipelines",
        text: "Scheduled syncs that bring data from your apps and databases into one reporting model.",
        icon: Workflow,
      },
    ],
    benefits: [
      "One version of the numbers",
      "Hours of manual reporting saved each week",
      "Problems spotted before they grow",
      "Dashboards people actually open",
    ],
    process: [
      { title: "Audit", text: "We list your data sources and the questions each team needs answered." },
      { title: "Model", text: "We clean the data and design one reporting model that ties the sources together." },
      { title: "Visualise", text: "We build dashboards and reports, reviewing each one with the people who use it." },
      { title: "Automate", text: "We schedule refreshes and alerts so the numbers stay current without manual work." },
    ],
    tools: ["Zoho Analytics", "Salesforce CRM Analytics", "Power BI", "Google Looker Studio", "SQL", "Zoho DataPrep"],
    related: [
      { title: "Zoho Analytics", href: "/zoho/zoho-analytics" },
      { title: "CRM implementation and strategy", href: "/services/crm-implementation" },
      { title: "Integration and automation", href: "/services/integration-automation" },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "integration-automation",
    category: "Services",
    title: "Integration and automation",
    eyebrow: "Your platforms, finally talking to each other",
    icon: Workflow,
    accent: "from-sky-500 to-blue-700",
    description:
      "Connect Zoho, Salesforce and the rest of your tools so data moves on its own and nobody types the same thing twice.",
    overview:
      "Most teams run Zoho or Salesforce next to accounting, e-commerce, telephony and a long tail of spreadsheets. When those systems don't talk, people copy data by hand and errors creep in. We map how information should flow, connect the platforms with native connectors or APIs, and automate the repetitive steps in between, with logging so you always know what ran and why.",
    features: [
      {
        title: "Zoho and Salesforce sync",
        text: "Two-way sync between Zoho apps, Salesforce clouds and each other, with clear rules for which system owns which field.",
        icon: Layers3,
      },
      {
        title: "API integrations",
        text: "Custom connectors to ERPs, payment gateways, telephony, WhatsApp and your own databases.",
        icon: Code2,
      },
      {
        title: "Workflow automation",
        text: "Approvals, assignments, reminders and document generation that run without anyone pressing a button.",
        icon: Workflow,
      },
      {
        title: "Monitoring and alerts",
        text: "Logs and failure alerts on every integration, so a broken sync is caught in minutes, not at month end.",
        icon: Activity,
      },
    ],
    benefits: [
      "No more double data entry",
      "Records that match across every system",
      "Hours of manual work automated each week",
      "Integrations you can see and trust",
    ],
    process: [
      { title: "Map", text: "We list your systems and trace how data should move between them." },
      { title: "Design", text: "We choose the right connector, API or middleware for each flow and agree field ownership." },
      { title: "Build", text: "We build and test each integration and automation against real data." },
      { title: "Monitor", text: "We add logging and alerts, hand over documentation and keep an eye on things after launch." },
    ],
    tools: ["Zoho Flow", "Deluge", "Salesforce Flow", "MuleSoft", "Zapier", "REST APIs"],
    related: [
      { title: "Zoho One", href: "/zoho/zoho-one" },
      { title: "Sales Cloud", href: "/salesforce/sales-cloud" },
      { title: "Custom development", href: "/custom-development" },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "managed-support",
    category: "Services",
    title: "Training and managed support",
    eyebrow: "A team that stays after go-live",
    icon: MessageSquare,
    accent: "from-amber-500 to-orange-600",
    description:
      "Ongoing admin, health checks and training for your Zoho and Salesforce setup, so it keeps up as your business changes.",
    overview:
      "Launch day is the start, not the finish. New hires join, processes change and every platform ships updates. We act as your extended admin team: handling change requests, fixing issues, reviewing your setup on a regular schedule and training people as they join, so your Zoho or Salesforce investment keeps paying off long after implementation.",
    features: [
      {
        title: "Admin on demand",
        text: "New fields, reports, users and automations handled by certified admins, usually within a day.",
        icon: Users,
      },
      {
        title: "Health checks",
        text: "Regular reviews of data quality, unused features, permissions and release updates, with clear recommendations.",
        icon: ScanSearch,
      },
      {
        title: "Team training",
        text: "Role-based training and refreshers for new hires, managers and power users.",
        icon: Sparkles,
      },
      {
        title: "Priority help",
        text: "A named contact and agreed response times when something stops working.",
        icon: MessageSquare,
      },
    ],
    benefits: [
      "Higher adoption across every team",
      "Issues fixed before they slow people down",
      "A setup that grows with the business",
      "Predictable monthly support costs",
    ],
    process: [
      { title: "Onboard", text: "We review your current setup and document how it works today." },
      { title: "Agree", text: "We set priorities, response times and a monthly support plan that fits your team." },
      { title: "Support", text: "We handle requests, fixes and improvements as they come in." },
      { title: "Review", text: "We meet regularly to review usage, upcoming releases and what to improve next." },
    ],
    tools: ["Zoho One", "Zoho CRM", "Zoho Desk", "Salesforce Sales Cloud", "Service Cloud", "Trailhead"],
    related: [
      { title: "CRM implementation and strategy", href: "/services/crm-implementation" },
      { title: "Zoho CRM", href: "/zoho/zoho-crm" },
      { title: "Service Cloud", href: "/salesforce/service-cloud" },
    ],
    faqs: sharedFaqs,
  },
  {
    slug: "app-development",
    category: "Services",
    title: "App development and UI/UX",
    eyebrow: "Products designed around real people",
    icon: Smartphone,
    accent: "from-violet-500 to-fuchsia-600",
    description:
      "Useful, intuitive products designed around the people who rely on them every day, from first wireframe to shipped app.",
    overview:
      "Good apps start with understanding the people who will use them. We research their day, sketch and test ideas quickly, and only then build, so you ship something people want to use. Our designers and developers work as one team, from wireframes and design systems to web and mobile apps connected to your existing platforms.",
    features: [
      {
        title: "Wireframes and prototypes",
        text: "Clickable prototypes tested with real users before a line of production code is written.",
        icon: LayoutTemplate,
      },
      {
        title: "Design systems",
        text: "Reusable components, colours and type that keep every screen consistent and speed up future work.",
        icon: Palette,
      },
      {
        title: "Mobile-ready apps",
        text: "Responsive web apps and cross-platform mobile apps that work well on every screen size.",
        icon: Smartphone,
      },
      {
        title: "Platform integration",
        text: "Apps connected to Zoho, Salesforce and your own APIs so data flows without double entry.",
        icon: Code2,
      },
    ],
    benefits: [
      "Products people enjoy using",
      "Fewer costly changes late in the build",
      "A consistent look across every screen",
      "Faster delivery of new features",
    ],
    process: [
      { title: "Research", text: "We talk to users and stakeholders to understand goals, tasks and pain points." },
      { title: "Design", text: "We wireframe, prototype and test, refining until the flow feels obvious." },
      { title: "Build", text: "We develop the app on a solid design system, with regular demos along the way." },
      { title: "Launch and iterate", text: "We ship, measure how people use it and keep improving." },
    ],
    tools: ["Figma", "React", "Next.js", "React Native", "Zoho Creator", "Zoho Catalyst"],
    related: [
      { title: "Website development", href: "/website-development" },
      { title: "Custom development", href: "/custom-development" },
      { title: "Integration and automation", href: "/services/integration-automation" },
    ],
    faqs: sharedFaqs,
  },
];

/* Business Automation & AI: its own page at /business-automation.
   Not in allServices, so the /zoho and /salesforce routes never pick it up.
   VERIFY: list only the AI and document-automation work the team supports. */
export const automationService: ServiceWithExtras = {
  slug: "business-automation",
  category: "Business Automation & AI",
  title: "Business Automation & AI",
  eyebrow: "Less manual work, more time for what matters",
  icon: Bot,
  accent: "from-blue-500 to-indigo-700",
  description:
    "Workflow automation, AI-enabled applications, AI agents, and document and process automation.",
  overview:
    "Repetitive tasks, manual handoffs and documents that someone has to read and re-type slow every team down. We find the steps that can run on their own, automate them inside the systems you already use, and add AI where it does useful work: answering questions, drafting, classifying and extracting, always with a clear hand-off to your people.",
  features: [
    {
      title: "Workflow automation",
      text: "Approvals, assignments, reminders and updates that run on their own across Zoho, Salesforce and your other tools.",
      icon: Workflow,
    },
    {
      title: "AI agents",
      text: "Agents that answer, qualify and update records inside your CRM and apps, with rules for when to hand over to a person.",
      icon: Bot,
    },
    {
      title: "Document and process automation",
      text: "Invoices, forms and emails read, classified and turned into records, so nobody has to type them in by hand.",
      icon: ScanSearch,
    },
    {
      title: "AI-enabled applications",
      text: "Custom apps and portals with AI built into the steps where it saves the most time.",
      icon: Sparkles,
    },
  ],
  benefits: [
    "Faster processes with fewer manual steps",
    "Fewer errors from re-keying data",
    "More time for work that needs people",
    "Automation that runs inside the tools you already use",
  ],
  process: [
    { title: "Identify", text: "We map your processes and find the repetitive steps where automation or AI saves the most time." },
    { title: "Design", text: "We define what runs automatically, what the AI may do, and where a person reviews or takes over." },
    { title: "Build and test", text: "We build the automations and integrations and test them on real scenarios before launch." },
    { title: "Launch and refine", text: "We roll out in stages, monitor results and keep improving as your processes change." },
  ],
  tools: ["Zoho Flow", "Zoho Catalyst", "Zia", "Salesforce Flow"],
  related: [
    { title: "Custom software development", href: "/custom-development" },
    { title: "Zia Agents", href: "/zoho/zia-agents" },
    { title: "Integration and automation", href: "/services/integration-automation" },
  ],
  faqs: sharedFaqs,
};

export const allServices = [
  ...services,
  webService,
  marketingService,
  ...supportServices,
];
export const serviceBySlug = Object.fromEntries(
  allServices.map((service) => [service.slug, service]),
) as Record<string, Service>;
