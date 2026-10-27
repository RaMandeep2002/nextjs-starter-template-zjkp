import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/site-config";
export const metadata: Metadata = {
  title: "Contact us",
  description: "Start a conversation with SRG Digi World.",
};
export default function ContactPage() {
  return (
    <>
      <section className="service-hero pt-40 sm:pt-48">
        <Container>
          <p className="eyebrow">Start a conversation</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold tracking-[-0.06em] text-slate-950 sm:text-7xl">
            Let&apos;s make something{" "}
            <span className="gradient-text">useful.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-600">
            Tell us what you&apos;re working towards and we&apos;ll help you
            find the clearest next step.
          </p>
        </Container>
      </section>
      <Section className="pt-12">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <ContactForm />
            <div className="space-y-5">
              <ContactDetails />
              <Office office={siteConfig.offices.usa} />
              <Office office={siteConfig.offices.india} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
function ContactDetails() {
  return (
    <div className="grid gap-3 rounded-2xl bg-slate-50 p-6">
      <a
        href={`mailto:${siteConfig.email}`}
        className="flex items-center gap-3 text-sm font-semibold text-slate-700"
      >
        <Mail size={18} className="text-blue-600" />
        {siteConfig.email}
      </a>
      <a
        href={`tel:${siteConfig.phoneIndia}`}
        className="flex items-center gap-3 text-sm font-semibold text-slate-700"
      >
        <Phone size={18} className="text-blue-600" />
        {siteConfig.phoneIndia}
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        className="flex items-center gap-3 text-sm font-semibold text-slate-700"
      >
        <span className="grid size-[18px] place-items-center rounded-full bg-[#25D366] text-[10px] text-white">
          W
        </span>
        WhatsApp us
      </a>
    </div>
  );
}
function Office({
  office,
}: {
  office: { name: string; address: string; map: string };
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex items-start gap-3 p-5">
        <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <h3 className="font-bold text-slate-900">{office.name} office</h3>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {office.address}
          </p>
        </div>
      </div>
      <iframe
        src={office.map}
        title={`${office.name} office map`}
        loading="lazy"
        className="h-40 w-full border-0 grayscale hover:grayscale-0"
      />
    </div>
  );
}
