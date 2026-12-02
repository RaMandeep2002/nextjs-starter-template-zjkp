import type { Metadata } from "next";
import { PlatformOverview } from "@/components/sections/PlatformOverview";
import { Serif } from "@/components/sections/home-ui";

export const metadata: Metadata = {
  title: "Salesforce",
  description:
    "Sales Cloud, Service Cloud and Marketing Cloud: consultation, custom development, integrations and implementation from SRG Digi World.",
};

export default function SalesforcePage() {
  return (
    <PlatformOverview
      platform="Salesforce"
      logo="/assets/img/salesforce-original.svg"
      heroImage={{
        src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1400&q=75",
        alt: "A laptop showing a sales dashboard",
      }}
      badge="Salesforce certified team"
      headline={
        <>
          <Serif glow={false}>Salesforce</Serif>, shaped around how you sell
        </>
      }
      tagline="We implement, customise and integrate Sales Cloud, Service Cloud and Marketing Cloud around the way your teams sell and support."
      intro="Salesforce is a leading CRM platform that helps businesses manage customer engagement and streamline their sales processes. Possessing a range of powerful features and integrations, Salesforce allows businesses to track leads, manage accounts, and collaborate with team members in real-time. Whether a small business or a large enterprise, Salesforce offers a flexible and scalable solution to help a business grow and succeed. With a strong focus on innovation and customer success, Salesforce is one of the most trusted and widely-used CRM platforms worldwide."
      featured={[
        {
          title: "Consultation",
          text: "Our consultants help you navigate the complex world of Salesforce with ease. They make you familiar with the process of automation and cloud-based sales development and help you recognize the potential of your brand.",
        },
        {
          title: "Custom Development",
          text: "Customizing your business needs means utilising the available tools to their full potential that give you the best result. With a customized software module, you make it familiar and accessible for yourself and our users.",
        },
        {
          title: "Third Party Integrations",
          text: "Integrating third-party applications is vital to jumpstart your business processes and manage all your business applications in the best possible way. We ensure a smooth transition to Salesforce applications, thus optimising your workflows and improving business efficiency.",
        },
        {
          title: "Implementation",
          text: "Our implementation consultants guide you through the process of effective interaction with your Salesforce applications, right from set-up, configuration and implementation to post implementation support.",
        },
      ]}
    />
  );
}
