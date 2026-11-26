/* FAQ page content, grouped by topic. Placeholder wording, edit freely.
   Answers are plain text so they can also go into the FAQPage JSON-LD. */

export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; faqs: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    faqs: [
      {
        q: "How quickly can we get started?",
        a: "Usually within 5 to 7 business days of our first call. We agree the scope, share a short plan with milestones and owners, and the same team stays with you from day one.",
      },
      {
        q: "Do I need a finished brief before contacting you?",
        a: "No. A few lines about what you want to achieve is enough. We'll ask the right questions on the first call and help you shape the brief.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. The first conversation is free and carries no obligation. You'll leave it with a clearer idea of the next step, whether or not you work with us.",
      },
      {
        q: "Do I need technical expertise to work with you?",
        a: "No. We handle the setup, integrations and configuration, and explain each step in plain language. You focus on how your business should run; we take care of the technical side.",
      },
    ],
  },
  {
    id: "zoho-salesforce",
    title: "Zoho & Salesforce",
    faqs: [
      {
        q: "Should we choose Zoho or Salesforce?",
        a: "It depends on your team size, budget and how much customisation you need. We work with both, so we'll recommend the one that fits rather than the one we prefer to sell.",
      },
      {
        q: "Can you improve a setup we already have?",
        a: "Yes. We can audit, fix, extend or take over an existing Zoho or Salesforce implementation without forcing you into a rebuild from scratch.",
      },
      {
        q: "Our data is spread across spreadsheets and old systems. Can you migrate it?",
        a: "Yes. We clean, de-duplicate and map your data before importing it, then check the results with you so nothing important is lost on the way.",
      },
      {
        q: "Will our team be trained on the new system?",
        a: "Yes. Every project ends with hands-on training for the people who will use it day to day, plus short guides they can come back to.",
      },
    ],
  },
  {
    id: "websites-integrations",
    title: "Websites & integrations",
    faqs: [
      {
        q: "Can you build a website that connects to our CRM?",
        a: "Yes. We build websites, client portals and web apps that send leads, orders and customer data straight into Zoho or Salesforce, so nobody has to copy information by hand.",
      },
      {
        q: "Can you connect tools that don't have a ready-made integration?",
        a: "Usually, yes. If a tool has an API or webhooks we can connect it, and we'll tell you up front if something isn't possible.",
      },
    ],
  },
  {
    id: "pricing-support",
    title: "Pricing & support",
    faqs: [
      {
        q: "How do you price projects?",
        a: "Most projects are a fixed price agreed after the first call, based on a written scope. Ongoing work can be a monthly retainer. You'll always know the cost before we start.",
      },
      {
        q: "What happens after launch?",
        a: "We offer support plans that cover fixes, small improvements and regular check-ins, so the system keeps up as your business changes.",
      },
      {
        q: "Can you work with teams in other time zones?",
        a: "Yes. With offices in India and the USA, we can schedule calls and support hours that suit you.",
      },
    ],
  },
];
