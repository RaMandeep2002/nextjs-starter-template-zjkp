import type { LucideIcon } from "lucide-react";
import { BarChart3, Bot, Cloud, Code2, Megaphone, Palette, Search, ShieldCheck, ShoppingCart, Sparkles, Users, Workflow } from "lucide-react";

export type Service = {
  slug: string;
  category: "Zoho" | "Salesforce" | "Website Development" | "Digital Marketing";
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
  { question: "How quickly can we get started?", answer: "We typically begin with a focused discovery session within one week, then share a practical roadmap with clear milestones and owners." },
  { question: "Do you support existing implementations?", answer: "Yes. We can audit, improve, migrate, or take over an existing setup without forcing you into a ground-up rebuild." },
];

export const services: Service[] = [
  {
    slug: "zoho-one", category: "Zoho", title: "Zoho One", eyebrow: "One operating system for your business", icon: Workflow, accent: "from-cyan-500 to-blue-600",
    description: "Connect every team, process, and customer touchpoint in one intelligent business suite.", overview: "Zoho One brings sales, finance, operations, marketing, and people together so your business can move as one. We design an adoption plan around the way your teams actually work, then configure and connect the tools that will create the most leverage.",
    features: [{ title: "Unified workspace", text: "Bring customer, finance, and operations data into one reliable source of truth.", icon: Cloud }, { title: "Workflow automation", text: "Replace repetitive handoffs with flows that keep work moving forward.", icon: Bot }, { title: "Clearer decisions", text: "Give leaders the dashboards and context they need to act with confidence.", icon: BarChart3 }], benefits: ["Faster cross-team handoffs", "More visibility across the business", "A scalable system your people will use"], process: [{ title: "Map", text: "We understand the current operating model and the gaps holding it back." }, { title: "Configure", text: "We build your Zoho environment around your teams, data, and goals." }, { title: "Enable", text: "We train your people and support adoption beyond launch." }], faqs: sharedFaqs,
  },
  {
    slug: "zoho-crm", category: "Zoho", title: "Zoho CRM", eyebrow: "Turn relationships into revenue", icon: Users, accent: "from-amber-400 to-orange-600",
    description: "Give your sales team a clearer pipeline, better context, and more time for the conversations that matter.", overview: "A CRM should help your team sell with confidence, not create another admin burden. We tailor Zoho CRM to your sales motion, automate the busywork, and create a customer journey that feels personal at every stage.",
    features: [{ title: "Pipeline clarity", text: "Know what is moving, what is stuck, and where to focus next.", icon: BarChart3 }, { title: "Smart automation", text: "Keep follow-ups, routing, and updates consistent without manual nudging.", icon: Bot }, { title: "Connected context", text: "Give every customer-facing teammate the full story in one place.", icon: Users }], benefits: ["More qualified conversations", "Shorter sales cycles", "A CRM people enjoy using"], process: [{ title: "Discover", text: "We map your funnel, roles, and revenue targets." }, { title: "Design", text: "We turn those insights into a simple, intuitive CRM experience." }, { title: "Grow", text: "We measure adoption and keep improving the system with you." }], faqs: sharedFaqs,
  },
  {
    slug: "zoho-creator", category: "Zoho", title: "Zoho Creator", eyebrow: "Build the exact app your business needs", icon: Code2, accent: "from-violet-500 to-fuchsia-600",
    description: "Create flexible low-code applications that turn unique processes into a competitive advantage.", overview: "When off-the-shelf software stops short, Zoho Creator helps you build a better path. We translate your unique workflow into clean, maintainable applications that help teams do their best work.",
    features: [{ title: "Purpose-built apps", text: "Digitize the processes that make your business different.", icon: Code2 }, { title: "Low-code speed", text: "Launch useful tools quickly and evolve them without heavy overhead.", icon: Sparkles }, { title: "Connected data", text: "Keep your applications in sync with the rest of your tech stack.", icon: Workflow }], benefits: ["Less spreadsheet dependency", "Processes designed around your reality", "Faster internal innovation"], process: [{ title: "Frame", text: "We define the people, decisions, and moments your app needs to support." }, { title: "Prototype", text: "You see and shape a working experience before we scale it." }, { title: "Launch", text: "We build, test, train, and stay close as the product grows." }], faqs: sharedFaqs,
  },
  {
    slug: "zoho-analytics", category: "Zoho", title: "Zoho Analytics", eyebrow: "Make every number useful", icon: BarChart3, accent: "from-emerald-400 to-teal-600",
    description: "Turn scattered data into the sharp, visual insight your teams need to move with intent.", overview: "Zoho Analytics gives you the confidence to see around corners. We connect the data that matters, shape it into meaningful views, and help your people build a rhythm of better decisions.",
    features: [{ title: "Live dashboards", text: "See the health of your business at a glance with role-based views.", icon: BarChart3 }, { title: "Data storytelling", text: "Turn complex metrics into narratives that are easy to understand.", icon: Sparkles }, { title: "Trusted foundations", text: "Create a consistent reporting layer across your key systems.", icon: ShieldCheck }], benefits: ["Fewer reporting bottlenecks", "Better forecast confidence", "A shared language for performance"], process: [{ title: "Connect", text: "We bring the relevant sources and stakeholders into the conversation." }, { title: "Model", text: "We shape metrics around the questions your business needs answered." }, { title: "Activate", text: "We embed dashboards into the way your teams plan and perform." }], faqs: sharedFaqs,
  },
  {
    slug: "zoho-books", category: "Zoho", title: "Zoho Books", eyebrow: "Finance that keeps pace", icon: ShoppingCart, accent: "from-sky-400 to-cyan-600",
    description: "Bring order to your finances with a connected, practical accounting experience.", overview: "Zoho Books gives growing businesses a clearer view of cash, customers, and commitments. We configure a finance workflow that is accurate, approachable, and ready to scale.",
    features: [{ title: "Invoice faster", text: "Create professional invoices and keep collections moving.", icon: Sparkles }, { title: "Stay in control", text: "Know your cash position without waiting for month-end surprises.", icon: ShieldCheck }, { title: "Connect the dots", text: "Tie finance activity back to your customer and operations data.", icon: Workflow }], benefits: ["Cleaner books", "Faster collections", "A finance process built for growth"], process: [{ title: "Review", text: "We understand your current accounting rhythm and pain points." }, { title: "Set up", text: "We configure workflows, roles, tax, and reporting for your business." }, { title: "Support", text: "We help your team feel confident long after go-live." }], faqs: sharedFaqs,
  },
  {
    slug: "sales-cloud", category: "Salesforce", title: "Sales Cloud", eyebrow: "A clearer path from lead to loyal customer", icon: Users, accent: "from-blue-500 to-indigo-700",
    description: "Bring your sales process, customer context, and growth teams into sharper focus.", overview: "Sales Cloud becomes a powerful growth engine when it reflects how your people sell. We design a Salesforce environment that is structured enough for scale and simple enough for daily momentum.",
    features: [{ title: "Pipeline intelligence", text: "Make the next best action visible across every opportunity.", icon: BarChart3 }, { title: "Sales productivity", text: "Automate the updates and admin that slow your team down.", icon: Bot }, { title: "Revenue alignment", text: "Create shared visibility between sales, marketing, and leadership.", icon: Users }], benefits: ["More reliable forecasts", "Higher seller productivity", "A consistent customer journey"], process: [{ title: "Align", text: "We connect your revenue process to the Salesforce model." }, { title: "Implement", text: "We configure, integrate, and test the experience with your teams." }, { title: "Optimize", text: "We keep improving based on real adoption and business results." }], faqs: sharedFaqs,
  },
  {
    slug: "service-cloud", category: "Salesforce", title: "Service Cloud", eyebrow: "Service that feels human at scale", icon: Sparkles, accent: "from-rose-500 to-orange-500",
    description: "Help your service teams resolve issues faster and build relationships that last.", overview: "Service Cloud brings every customer conversation into focus. We create connected service journeys that help agents act with context and customers feel genuinely looked after.",
    features: [{ title: "Omnichannel support", text: "Meet customers where they are with a consistent service experience.", icon: Users }, { title: "Agent clarity", text: "Put the right history, tools, and next action in one view.", icon: Sparkles }, { title: "Proactive care", text: "Use insight to spot friction before it becomes a complaint.", icon: ShieldCheck }], benefits: ["Faster resolution times", "More consistent service", "Higher customer confidence"], process: [{ title: "Listen", text: "We uncover the moments that matter across your service journey." }, { title: "Connect", text: "We bring channels, knowledge, and customer data together." }, { title: "Improve", text: "We use feedback and insight to make every interaction better." }], faqs: sharedFaqs,
  },
  {
    slug: "marketing-cloud", category: "Salesforce", title: "Marketing Cloud", eyebrow: "More relevant marketing, at every stage", icon: Megaphone, accent: "from-purple-500 to-pink-600",
    description: "Design connected campaigns that turn attention into meaningful customer relationships.", overview: "Marketing Cloud helps teams orchestrate the right message at the right moment. We connect audience insight, creative, automation, and measurement into a growth system that keeps learning.",
    features: [{ title: "Journey orchestration", text: "Build useful, timely experiences around how people actually engage.", icon: Workflow }, { title: "Audience intelligence", text: "Turn customer signals into more relevant marketing decisions.", icon: Users }, { title: "Measured growth", text: "Connect campaign effort to the outcomes your business cares about.", icon: BarChart3 }], benefits: ["More relevant engagement", "Better campaign visibility", "A stronger relationship with your audience"], process: [{ title: "Understand", text: "We map audiences, moments, and messages across the customer journey." }, { title: "Activate", text: "We build campaigns and automations that are designed to learn." }, { title: "Refine", text: "We use performance insight to improve the next interaction." }], faqs: sharedFaqs,
  },
];

export const webService: Service = {
  slug: "website-development", category: "Website Development", title: "Website Development", eyebrow: "Digital experiences with a point of view", icon: Palette, accent: "from-blue-500 to-violet-600", description: "High-performing websites that make your brand easier to trust, understand, and choose.", overview: "Your website is often the first meaningful moment someone has with your business. We combine strategy, design, content, and engineering to make that moment feel clear, premium, and useful.", features: [{ title: "Strategy-led design", text: "Every page earns its place in the customer journey.", icon: Sparkles }, { title: "Built to perform", text: "Fast, accessible experiences that feel considered on every screen.", icon: Code2 }, { title: "Ready to grow", text: "Flexible foundations your team can build on after launch.", icon: Workflow }], benefits: ["A sharper first impression", "More qualified enquiries", "A website that works as hard as you do"], process: [{ title: "Discover", text: "We understand your audience, offer, and ambition." }, { title: "Design", text: "We turn strategy into a distinctive, conversion-minded experience." }, { title: "Build", text: "We launch a fast, polished, easy-to-manage digital home." }], faqs: sharedFaqs,
};

export const marketingService: Service = {
  slug: "digital-marketing", category: "Digital Marketing", title: "Digital Marketing", eyebrow: "Earn attention that compounds", icon: Search, accent: "from-fuchsia-500 to-purple-700", description: "A thoughtful, measurable growth engine across SEO, social, paid media, and content.", overview: "Good marketing is not louder. It is more relevant, more consistent, and more useful. We help you build a connected digital presence that earns trust, creates demand, and gives you a clearer view of what is working.", features: [{ title: "Search visibility", text: "Create an SEO foundation that brings the right people to you.", icon: Search }, { title: "Social momentum", text: "Build a recognizable voice and community around your point of view.", icon: Megaphone }, { title: "Performance media", text: "Put budget behind the ideas and audiences with the most potential.", icon: BarChart3 }], benefits: ["A stronger digital presence", "More efficient acquisition", "Marketing you can explain with confidence"], process: [{ title: "Position", text: "We clarify your story, audience, and growth opportunities." }, { title: "Create", text: "We develop content and campaigns that feel unmistakably yours." }, { title: "Learn", text: "We measure, share the signal, and make the next move smarter." }], faqs: sharedFaqs,
};

export const allServices = [...services, webService, marketingService];
export const serviceBySlug = Object.fromEntries(allServices.map((service) => [service.slug, service])) as Record<string, Service>;
