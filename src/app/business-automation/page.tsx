import type { Metadata } from "next";
import { ServiceTemplate } from "@/components/sections/ServiceTemplate";
import { automationService } from "@/data/services";

export const metadata: Metadata = {
  title: automationService.title,
  description: automationService.description,
  alternates: { canonical: "/business-automation" },
};

/* Hero photo, beside the text: a live analytics dashboard on a dark
   screen (free Unsplash photo). */
const heroPhoto = {
  // rect crops to the screen, leaving out the pale wall above it
  src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?rect=385,640,3990,2567&auto=format&fit=crop&w=1400&q=75",
  position: "50% 50%",
};

export default function BusinessAutomationPage() {
  // A photo beside the hero in place of the "What you get" card
  return (
    <ServiceTemplate
      service={automationService}
      summary={false}
      image={heroPhoto}
    />
  );
}
