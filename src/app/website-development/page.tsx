import type { Metadata } from "next";
import { ServiceTemplate } from "@/components/sections/ServiceTemplate";
import { webService } from "@/data/services";
export const metadata: Metadata = { title: webService.title, description: webService.description };
export default function WebsiteDevelopmentPage() { return <ServiceTemplate service={webService}/>; }
