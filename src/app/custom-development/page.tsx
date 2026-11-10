import type { Metadata } from "next";
import { ServiceTemplate } from "@/components/sections/ServiceTemplate";
import { marketingService } from "@/data/services";
export const metadata: Metadata = { title: marketingService.title, description: marketingService.description };
export default function CustomDevelopmentPage() { return <ServiceTemplate service={marketingService}/>; }
