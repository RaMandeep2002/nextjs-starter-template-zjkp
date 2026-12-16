import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/sections/ServiceTemplate";
import { supportServices } from "@/data/services";

/* Only the pre-built slugs exist; any other URL gets the 404 at once
   instead of rendering the page on demand (it runs on Slate's function). */
export const dynamicParams = false;

const bySlug = Object.fromEntries(supportServices.map((s) => [s.slug, s]));

export function generateStaticParams() {
  return supportServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = bySlug[slug];
  return service
    ? { title: service.title, description: service.description }
    : {};
}

export default async function SupportServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = bySlug[slug];
  if (!service) notFound();
  return <ServiceTemplate service={service} />;
}
