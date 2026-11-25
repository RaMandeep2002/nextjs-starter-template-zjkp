export const siteConfig = {
  name: "SRG DIGI WORLD",
  shortName: "SRG",
  url: "https://srgdigiworld.com",
  description:
    "SRG Digi World makes technology simple, connecting ambitious businesses with the right digital tools, platforms, and people.",
  email: "sales@srgdigiworld.com",
  whatsapp: "917986323571",
  phoneIndia: "+91 7986323571",
  phoneUsa: "+1 (323) 345 1018",
  offices: {
    usa: {
      name: "United States",
      address: "123 S Figueroa St, Los Angeles, CA 90012",
      map: "https://www.google.com/maps?q=123+S+Figueroa+St,+Los+Angeles,+CA+90012&output=embed",
    },
    india: {
      name: "India",
      address: "Plot Number 136-140/49, Industrial Area, Phase 1, Chandigarh 160002",
      map: "https://www.google.com/maps?q=Industrial+Area+Phase+1+Chandigarh&output=embed",
    },
  },
  socials: {
    facebook: "https://facebook.com/Srgdigi",
    linkedin: "https://linkedin.com/company/srgdigiworld",
    instagram: "https://instagram.com/srgdigiworld",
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
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-creator",
    },
    {
      id: "zoho-one",
      category: "zoho",
      title: "Zoho One",
      desc: "One suite to run sales, finance, support and operations together.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-one",
    },
    {
      id: "zoho-crm",
      category: "zoho",
      title: "Zoho CRM",
      desc: "Set up, automate and integrate your CRM so deals keep moving.",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-crm",
    },
    {
      id: "zoho-analytics",
      category: "zoho",
      title: "Zoho Analytics",
      desc: "Dashboards and reports that turn your data into clear decisions.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-analytics",
    },
    {
      id: "zoho-books",
      category: "zoho",
      title: "Zoho Books",
      desc: "Invoicing, expenses and accounting in one place, connected to your CRM.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1000",
      link: "/zoho/zoho-books",
    },

    /* ---- Salesforce ---- */
    {
      id: "sf-sales-cloud",
      category: "salesforce",
      title: "Sales Cloud",
      desc: "Clearer pipelines and forecasts, with automation your reps will actually use.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/sales-cloud",
    },
    {
      id: "sf-service-cloud",
      category: "salesforce",
      title: "Service Cloud",
      desc: "Faster, more connected support, with every customer conversation in one view.",
      image:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/service-cloud",
    },
    {
      id: "sf-marketing-cloud",
      category: "salesforce",
      title: "Marketing Cloud",
      desc: "Journeys and campaigns that reach the right people at the right moment.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
      link: "/salesforce/marketing-cloud",
    },
    // {
    //   id: "sf-experience-cloud",
    //   category: "salesforce",
    //   title: "Experience Cloud",
    //   desc: "Portals and communities that give customers and partners self-service.",
    //   image:
    //     "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000",
    //   link: "/salesforce/experience-cloud",
    // },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
