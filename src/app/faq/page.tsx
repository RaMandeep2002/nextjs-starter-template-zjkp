import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { focusRing, Serif, wrap } from "@/components/sections/home-ui";
import { faqGroups } from "@/data/faqs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about working with SRG Digi World on Zoho, Salesforce, websites and integrations.",
  alternates: { canonical: "/faq" },
};

/* FAQPage structured data, built from the same content the page renders */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="px-2 pb-6 pt-4 sm:px-5 sm:pt-6 lg:pt-10">
        <div className="rounded-[24px] py-12 sm:rounded-[28px] sm:py-20 lg:rounded-[36px] lg:py-28">
          <div className={`mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16 xl:gap-24`}>
            {/* Left: heading + help card, sticky on desktop */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <p className="font-mono text-sm text-fg-3">{"//FAQ"}</p>
                <h1 className="mt-5 text-[2.375rem] font-medium min-[375px]:text-[2.75rem] leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
                  Questions?
                  <span className="block">
                    <Serif>Let&apos;s clear them up</Serif>
                  </span>
                </h1>
                <p className="mt-5 max-w-sm text-base leading-7 sm:mt-6 sm:text-lg sm:leading-[30px] text-fg-2">
                  Straight answers about how we work, what it costs and what
                  happens after launch.
                </p>
              </Reveal>

              <Reveal>
                <HelpCard />
              </Reveal>
            </div>

            {/* Right: filterable accordion */}
            <Reveal>
              <FaqAccordion groups={faqGroups} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* "Need more clarity?" card: frosted panel over the brand fluid image */
function HelpCard() {
  const icons = [Phone, Mail, MessageCircle];

  return (
    <div className="relative isolate mt-8 max-w-md overflow-hidden sm:mt-10 rounded-3xl border border-line bg-white p-6 text-center sm:p-8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.25)] dark:bg-sheet lg:mt-14">
      <Image
        src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
        alt=""
        fill
        sizes="448px"
        className="-z-20 object-cover object-left opacity-35 blur-[2px] dark:opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_45%,rgba(255,255,255,0.97)_35%,rgba(255,255,255,0.6)_100%)] dark:bg-[radial-gradient(120%_90%_at_50%_45%,rgba(17,20,28,0.96)_35%,rgba(17,20,28,0.6)_100%)]"
      />

      {/* Overlapping channel badges */}
      <div aria-hidden="true" className="flex justify-center -space-x-2.5">
        {icons.map((Icon, i) => (
          <span
            key={i}
            className="grid size-11 place-items-center rounded-full border-2 border-white bg-fg text-canvas shadow-sm dark:border-sheet"
          >
            <Icon size={17} strokeWidth={1.75} />
          </span>
        ))}
      </div>

      <h2 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-fg">
        Need more clarity?
      </h2>
      <p className="mx-auto mt-3 max-w-[30ch] text-[15px] leading-6 text-fg-2">
        Our team is here to help. Reach out anytime and we&apos;ll guide you
        through your questions or project needs.
      </p>

      <Link
        href="/contact"
        className={`group mt-7 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-fg px-5 text-[15px] font-medium text-canvas shadow-[0_8px_20px_-6px_rgba(0,0,0,0.4)] transition-transform duration-150 active:scale-[0.98] ${focusRing}`}
      >
        Book a 15 min call
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </Link>

      {siteConfig.email && (
        <>
          <p className="mt-4 text-sm text-fg-3">or</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className={`mt-1 inline-block max-w-full break-all rounded text-[15px] font-medium text-fg underline decoration-fg/20 underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
          >
            {siteConfig.email}
          </a>
        </>
      )}
    </div>
  );
}
