import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { CareerFormPreview } from "@/components/sections/CareerFormPreview";

export const metadata: Metadata = {
  // The root layout's template appends the site name.
  title: "Careers",
  description:
    "Join SRG Digi World in Chandigarh or remotely across India. Apply to work on Zoho, Salesforce and web projects that move businesses forward.",
};

const benefits = [
  {
    title: "Work with purpose",
    text: "Solve real business problems for people who value good work.",
  },
  {
    title: "Small, kind team",
    text: "Have a voice, own your work, and learn alongside thoughtful people.",
  },
  {
    title: "Flexibility built in",
    text: "Do your best work with a flexible hybrid and remote-friendly rhythm.",
  },
];

/* Placeholder content: replace with your real hiring process */
const steps = [
  {
    title: "Apply",
    text: "Send your resume and a short note about the work you want to do.",
  },
  {
    title: "Talk with us",
    text: "A relaxed conversation about your experience and how we work.",
  },
  {
    title: "Join the team",
    text: "If it's a fit, we'll agree on a start date and get you set up.",
  },
];

/** Job application form from the Zoho Creator recruitment app (same one the old site embedded). */
const ZOHO_APPLICATION_FORM =
  "https://creatorapp.zohopublic.com/zoho_rahul426/recruitment-app/form-embed/Job_Application/A7BmDgNZpkpOMRjyUPu7M8hj0XGRGu2zCffrNdxR8jqbmF3x6HXsBTKKRvr1pRMeEeqtfjOq8aCbrhd0DQE4p0v069da8ESnWA3C";

/** The form is cross-origin, so our CSS can't reach its fields. Zoho's own embed
    options drop its header bar and outer border, and rename the button. */
const ZOHO_FORM_OPTIONS =
  "?zc_Header=false&zc_BgClr=ffffff&zc_BdrClr=ffffff&zc_SubmitVal=Send%20application";

export default function CareersPage() {
  return (
    <div>
      {/* =====================================================
          1. HERO: headline, intro + CTA, then a wide team photo
      ===================================================== */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <Label>Careers at SRG Digi World</Label>
        <h1 className="mt-6 max-w-5xl text-balance text-[2.75rem] font-medium leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[5.5rem]">
          Do work that moves businesses <Serif>forward</Serif>
        </h1>

        <div className="mt-10 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-xl text-lg leading-[30px] text-fg-2">
            Bring your curiosity, craft, and point of view to a team making
            technology feel more human for ambitious businesses.
          </p>
          <Link
            href="#apply"
            className={`group/cta relative inline-flex shrink-0 items-center self-start rounded-full pr-[3.375rem] lg:self-auto transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
          >
            {/* Text pill */}
            <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
              Apply now
            </span>
            <span
              aria-hidden="true"
              className="absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none"
            >
              <ArrowUpRight
                size={18}
                strokeWidth={1.75}
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none"
              />
              <ArrowUpRight
                size={18}
                strokeWidth={1.75}
                className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none"
              />
            </span>
          </Link>
        </div>

        {/* Replace with a photo of the real team when one exists. */}
        <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-3xl bg-raised sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=2000&q=75"
            alt="An open loft office with people at their desks"
            fill
            preload
            sizes="(min-width: 1600px) 1536px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0"
          />
          <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-6">
            {[
              "Chandigarh, India",
              "Hybrid and remote",
              "Zoho and Salesforce work",
            ].map((t) => (
              <li
                key={t}
                className="flex h-9 items-center rounded-full bg-white/15 px-4 text-sm font-medium text-white backdrop-blur-md"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================
          2. WHY JOIN US
      ===================================================== */}
      <section className={sectionY}>
        <div className={wrap}>
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <Label>Why join us</Label>
              <h2 className={`mt-4 ${h2}`}>
                Good people do their best work <Serif>here</Serif>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              We believe the best teams are built on trust, shared standards,
              and enough room for every person to bring their full self to the
              work.
            </p>
          </div>

          <ol className="mt-12 grid border-t border-line sm:grid-cols-3 lg:mt-16">
            {benefits.map((b, i) => (
              <li
                key={b.title}
                className={`border-b border-line py-8 sm:border-b-0 sm:pr-8 ${
                  i > 0 ? "sm:border-l sm:pl-8" : ""
                }`}
              >
                <span className="font-mono text-sm tabular-nums text-fg-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-medium text-fg">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-fg-2">
                  {b.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          3. HOW HIRING WORKS: the one inverted panel
      ===================================================== */}
      <section className="px-4 sm:px-6">
        <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-3xl bg-brand px-6 py-20 text-white sm:px-12 lg:px-16 lg:py-24 dark:border dark:border-white/10 dark:bg-[#10183a]">
          {/* Same treatment as the featured testimonial: brand blue with the
              fluid photo blended in. Dark mode drops to a deep navy. */}
          <Image
            src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
            alt=""
            fill
            sizes="(min-width: 1600px) 1600px, 100vw"
            className="-z-20 object-cover opacity-40 mix-blend-soft-light dark:opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
          />
          <p className="text-sm font-medium text-white/75">How hiring works</p>
          <h2 className="mt-4 max-w-2xl text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Simple, human and quick to respond
          </h2>
          <ol className="mt-12 grid border-t border-white/20 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`border-b border-white/20 py-8 md:border-b-0 md:pr-8 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                }`}
              >
                <span className="font-mono text-sm tabular-nums text-white/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-white/80">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          4. APPLY FORM
      ===================================================== */}
      <section id="apply" className={`scroll-mt-24 ${sectionY}`}>
        <div className={wrap}>
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <Label>Apply now</Label>
              <h2 className={`mt-4 ${h2}`}>
                Let&apos;s make something <Serif>meaningful</Serif>
              </h2>
            </div>
            <div className="max-w-md lg:justify-self-end">
              <p className="text-lg leading-[30px] text-fg-2">
                Tell us a little about yourself and the kind of work you want to
                do. We&apos;ll get back to you if there&apos;s a potential fit.
              </p>
              {/* <p className="mt-4 text-[15px] text-fg-3">
                Office: <span className="text-fg">Chandigarh, India</span>
              </p> */}
            </div>
          </div>

          {/* DESIGN PREVIEW: the same fields in the site's own style, for
              comparison. It doesn't submit; the Zoho form below is still the
              live one. Remove whichever design you don't keep. */}
          {/* <CareerFormPreview /> */}

          <p className="mx-auto mt-16 max-w-[760px] text-sm font-medium text-fg-3 lg:mt-20">
            Current form (Zoho Creator embed)
          </p>

          {/* Zoho Creator form: submissions go straight into the recruitment app.
              The form draws its own white background, so the card stays white
              in dark mode too. On phones Zoho serves a taller mobile layout. */}
          <div className="mx-auto mt-4 max-w-[760px] overflow-hidden rounded-3xl border border-line bg-white text-neutral-900 shadow-[0_24px_64px_-32px_rgba(15,23,42,0.25)] lg:mt-16">
            <div className="border-b border-neutral-200 bg-neutral-50 px-6 py-6 sm:px-10 sm:py-8">
              <h3 className="text-2xl font-medium tracking-[-0.02em]">
                Job application
              </h3>
              <p className="mt-2 text-[15px] leading-[24px] text-neutral-600">
                Keep your resume and LinkedIn link handy. Fields marked{" "}
                <span className="text-red-600">*</span> are required.
              </p>
            </div>
            <div className="px-2 py-4 md:px-6 md:py-6">
              <iframe
                title="Job application form"
                src={`${ZOHO_APPLICATION_FORM}${ZOHO_FORM_OPTIONS}`}
                loading="lazy"
                className="block h-[2560px] w-full border-0 sm:h-[1640px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
