export const siteConfig = {
  name: "SRG DIGI WORLD",
  shortName: "SRG",
  url: "https://srgdigiworld.com",
  description:
    "SRG Digi World makes technology simple, connecting ambitious businesses with the right digital tools, platforms, and people.",
  email: "sales@srgdigiworld.com",
  whatsapp: "917986323571",
  /* Zoho SalesIQ chat. The widget code is public (it ships in the page). */
  salesiq: {
    widgetCode:
      "e652a84e971cf37847498fc9b12c58eea5dc84975f446fecdd23ae10a12cec7320cc1ec7034aae809ed6ea05fabadf07",
    src: "https://salesiq.zoho.com/widget",
    /** Chat window colour: the brand blue. Zoho documents six names (black,
        gray, blue, green, red, purple) but the widget takes any CSS colour. */
    theme: "#3f56f1",
  },
  phoneIndia: "+91 7986323571",
  phoneUsa: "+1 (323) 345 1018",
  offices: {
    usa: {
      name: "United States",
      address: "123 S Figueroa St, Los Angeles, CA 90012",
      map: "https://www.google.com/maps?q=123+S+Figueroa+St,+Los+Angeles,+CA+90012&output=embed",
      /** Same address in parts, for search engines. */
      postal: {
        streetAddress: "123 S Figueroa St",
        addressLocality: "Los Angeles",
        addressRegion: "CA",
        postalCode: "90012",
        addressCountry: "US",
      },
    },
    india: {
      name: "India",
      address: "Plot Number 136-140/49, Industrial Area, Phase 1, Chandigarh, 160002",
      map: "https://www.google.com/maps?q=Plot+Number+136-140%2F49,+Industrial+Area,+Phase+1,+Chandigarh,+160002&output=embed",
      postal: {
        streetAddress: "Plot Number 136-140/49, Industrial Area, Phase 1",
        addressLocality: "Chandigarh",
        addressRegion: "Chandigarh",
        postalCode: "160002",
        addressCountry: "IN",
      },
    },
  },
  socials: {
    facebook: "https://facebook.com/Srgdigi",
    linkedin: "https://linkedin.com/company/srgdigiworld",
    instagram: "https://instagram.com/srgdigiworld",
  },
  /* Slim banner above the navbar. Change `id` with the message so people who
     closed the last one see the new one. Set to enabled: false to remove it. */
  banner: {
    enabled: true as boolean,
    id: "case-studies",
    text: "See our Zoho, Salesforce and website projects",
    /** Shown on phones, where one line has to fit. */
    shortText: "See projects we work on",
    href: "/case-studies",
  },
  navigation: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },
  ],
  stats: [
    { value: 120, suffix: "+", label: "Projects Delivered" },
    { value: 80, suffix: "+", label: "Happy Clients" },
    { value: 8, suffix: "+", label: "Years of Experience" },
    { value: 24, suffix: "+", label: "Team Members" },
  ],
  /* Cards in the homepage services carousel. */
  services: [
    /* ---- Zoho ---- */
    {
      id: "zoho-creator",
      category: "zoho",
      title: "Zoho Creator",
      desc: "Custom apps built on low-code, shaped around how your team works.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-creator",
      logo: "/assets/img/zoho-creator.svg",
      darkLogo: "/assets/img/zoho-creator-dark.svg",
    },
    {
      id: "zoho-one",
      category: "zoho",
      title: "Zoho One",
      desc: "One suite to run sales, finance, support and operations together.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-one",
      logo: "/assets/img/zoho-one.svg",
      darkLogo: "/assets/img/zoho-one-dark.svg",
    },
    {
      id: "zoho-crm",
      category: "zoho",
      title: "Zoho CRM",
      desc: "Set up, automate and integrate your CRM so deals keep moving.",
      image:
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-crm",
      logo: "/assets/img/zoho-crm.svg",
      darkLogo: "/assets/img/zoho-crm-dark.svg",
    },
    {
      id: "zoho-analytics",
      category: "zoho",
      title: "Zoho Analytics",
      desc: "Dashboards and reports that turn your data into clear decisions.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-analytics",
      logo: "/assets/img/zoho-analytics.svg",
      darkLogo: "/assets/img/zoho-analytics-dark.svg",
    },
    {
      id: "zoho-books",
      category: "zoho",
      title: "Zoho Books",
      desc: "Invoicing, expenses and accounting in one place, connected to your CRM.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-books",
      logo: "/assets/img/zoho-books.svg",
      darkLogo: "/assets/img/zoho-books-dark.svg",
    },

    /* ---- Salesforce ---- */
    {
      id: "sf-sales-cloud",
      category: "salesforce",
      title: "Sales Cloud",
      desc: "Clearer pipelines and forecasts, with automation your reps will actually use.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/sales-cloud",
    },
    {
      id: "sf-service-cloud",
      category: "salesforce",
      title: "Service Cloud",
      desc: "Faster, more connected support, with every customer conversation in one view.",
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/service-cloud",
    },
    {
      id: "sf-marketing-cloud",
      category: "salesforce",
      title: "Marketing Cloud",
      desc: "Journeys and campaigns that reach the right people at the right moment.",
      image:
        "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/marketing-cloud",
    },

    /* ---- Development ---- */
    {
      id: "website-development",
      category: "development",
      title: "Website Development",
      desc: "Fast, accessible websites that make your business easier to trust and choose.",
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1000",
      link: "/website-development",
    },
    {
      id: "custom-development",
      category: "development",
      title: "Custom Development",
      desc: "Web apps, portals and APIs built around your workflows and connected to your systems.",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1000",
      link: "/custom-development",
    },
    // {
    //   id: "sf-experience-cloud",
    //   category: "salesforce",
    //   title: "Experience Cloud",
    //   desc: "Portals and communities that give customers and partners self-service.",
    //   image:
    //     "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000",
    //   link: "/salesforce/experience-cloud",
    // },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
