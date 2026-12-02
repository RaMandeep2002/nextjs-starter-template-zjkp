import type { Metadata } from "next";
import { PlatformOverview } from "@/components/sections/PlatformOverview";
import { Serif } from "@/components/sections/home-ui";

export const metadata: Metadata = {
  title: "Zoho",
  description:
    "Zoho One, CRM, Creator, Analytics and Books: implementation, customization, integrations and support from SRG Digi World.",
};

export default function ZohoPage() {
  return (
    <PlatformOverview
      platform="Zoho"
      logo="/assets/img/zoho.svg"
      heroImage={{
        src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1400&q=75",
        alt: "A process map pinned to a wall, being rearranged by hand",
      }}
      badge="Zoho Authorized Partner"
      headline={
        <>
          Your whole business, running on <Serif glow={false}>Zoho</Serif>
        </>
      }
      tagline="We set up, customise and connect Zoho One, CRM, Creator, Analytics and Books so your whole business runs on one platform."
      intro="With technology redefining how we look at the world, we need something that helps us understand the nuances of running a business. Zoho offers a comprehensive suite of business tools designed to streamline processes and increase productivity. From customer relationship management (CRM) and marketing automation to accounting and project management, Zoho has everything you need to run your business efficiently. With powerful features, intuitive interfaces, and flexible pricing plans, Zoho services are well-trusted by businesses of all sizes and industries everywhere."
      signup={{
        label: "Free signup",
        href: "https://store.zoho.com/ResellerCustomerSignUp.do?id=6f4fc6ef2db1f72c59e3831e05e3f81c008eff422323fcc42fdf70cadbbcc2be",
      }}
      moreProducts={[
        {
          id: "zoho-catalyst",
          title: "Zoho Catalyst",
          desc: "Custom apps and backends on Zoho's serverless platform, connected to the rest of your stack.",
          link: "/zoho/zoho-catalyst",
          logo: "/assets/img/zoho-catalyst.svg",
          darkLogo: "/assets/img/zoho-catalyst-dark.svg",
        },
        {
          id: "zoho-pos",
          title: "Zoho POS",
          desc: "Point of sale set up for your stores, with stock and payments synced to Books and Inventory.",
          link: "/zoho/zoho-pos",
          logo: "/assets/img/zoho-pos.svg",
          darkLogo: "/assets/img/zoho-pos-dark.svg",
        },
        {
          id: "zia-agents",
          title: "Zia Agents",
          desc: "AI agents that answer, qualify and act inside your CRM and apps, trained on your own data.",
          link: "/zoho/zia-agents",
          logo: "/assets/img/zoho-zia.svg",
          darkLogo: "/assets/img/zoho-zia-dark.svg",
        },
      ]}
      featured={[
        {
          title: "Consultation",
          text: "Our consultants help you navigate the complex world of Zoho with ease. They make you familiar with the process of automation and cloud-based sales development and help you recognize the potential of your brand.",
        },
        {
          title: "Custom Development",
          text: "Customizing your business needs means utilizing the tools to their full potential that give you the best result. With a customized software module, you make it familiar and accessible for yourself and our users.",
        },
        {
          title: "Third Party Integrations",
          text: "Integrating third-party applications is vital to jumpstart your business processes and manage your business applications in the best possible way. We ensure a smooth transition to Zoho applications, optimizing your workflows and improving business efficiency.",
        },
        {
          title: "Implementation",
          text: "Our implementation consultants guide you through the process of effective interaction with your Zoho applications, right from set-up, configuration and implementation to post-implementation support.",
        },
      ]}
    />
  );
}
