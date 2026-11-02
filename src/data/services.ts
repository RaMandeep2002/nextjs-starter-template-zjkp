import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  Cloud,
  Code2,
  Layers3,
  Megaphone,
  Palette,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

export type Service = {
  slug: string;
  category: "Zoho" | "Salesforce" | "Website Development" | "Custom Development";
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
      "Zoho One is a comprehensive and integrated suite of over 45 applications designed to streamline business operations and improve productivity such as Zoho CRM, Zoho Books, Zoho Campaigns, Zoho Projects, Zoho Desk, Zoho Social, Zoho Inventory, Zoho People, and many more, covering a wide range of business functions.",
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

export const allServices = [...services, webService, marketingService];
export const serviceBySlug = Object.fromEntries(
  allServices.map((service) => [service.slug, service]),
) as Record<string, Service>;
