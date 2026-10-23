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
    { label: "Services", href: "/website-development" },
    { label: "Careers", href: "/careers" },
  ],
  stats: [
    { value: 120, suffix: "+", label: "Projects Delivered" },
    { value: 80, suffix: "+", label: "Happy Clients" },
    { value: 8, suffix: "+", label: "Years of Experience" },
    { value: 24, suffix: "+", label: "Team Members" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
