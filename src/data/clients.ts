/* Client logos for the "Trusted by businesses" marquee on the home page.
   Files live in public/assets/clients, trimmed to the logo's edges so they
   size evenly. VERIFY: each client has agreed to their logo being shown.

   darkLogo: a copy for dark mode, made from the original with the dark ink
   turned light (black and grey to white, dark brand colours brightened, same
   hue). Leave it out when the logo already reads on dark, e.g. one that sits
   on its own black box. */

export type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
  darkLogo?: string;
};

export const clients: Client[] = [
  { name: "Agrim", logo: "/assets/clients/agrim.png", darkLogo: "/assets/clients/agrim-dark.png", width: 1306, height: 405 },
  { name: "Informed Perspectives", logo: "/assets/clients/informed-perspectives.png", darkLogo: "/assets/clients/informed-perspectives-dark.png", width: 296, height: 93 },
  { name: "PVJ Power", logo: "/assets/clients/pvj-power.png", darkLogo: "/assets/clients/pvj-power-dark.png", width: 1088, height: 217 },
  { name: "Splendid Group", logo: "/assets/clients/splendid-group.png", width: 283, height: 37 },
  { name: "Relemac Technologies", logo: "/assets/clients/relemac-technologies.png", darkLogo: "/assets/clients/relemac-technologies-dark.png", width: 391, height: 94 },
  { name: "Ignite Volleyball Club & Foundation", logo: "/assets/clients/ignite-volleyball.png", width: 1071, height: 403 },
  { name: "U.S. Tax International", logo: "/assets/clients/us-tax-international.png", darkLogo: "/assets/clients/us-tax-international-dark.png", width: 280, height: 95 },
  { name: "Deer Craft", logo: "/assets/clients/deer-craft.png", darkLogo: "/assets/clients/deer-craft-dark.png", width: 451, height: 172 },
  { name: "SG Window Tint", logo: "/assets/clients/sg-window-tint.png", darkLogo: "/assets/clients/sg-window-tint-dark.png", width: 138, height: 72 },
];
