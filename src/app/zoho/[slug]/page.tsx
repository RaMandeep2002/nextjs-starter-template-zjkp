import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/sections/ServiceTemplate";
import { serviceBySlug, services } from "@/data/services";

/* Only the pre-built slugs exist; any other URL gets the 404 at once
   instead of rendering the page on demand (it runs on Slate's function). */
export const dynamicParams = false;
export function generateStaticParams() {
  return services
    .filter((s) => s.category === "Zoho")
    .map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  return service
    ? { title: service.title, description: service.description }
    : {};
}
export default async function ZohoProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  if (!service || service.category !== "Zoho") notFound();
  return <ServiceTemplate service={service} />;
}
