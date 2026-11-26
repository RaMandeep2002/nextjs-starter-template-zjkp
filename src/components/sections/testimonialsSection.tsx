"use client";

import Image from "next/image";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Rise, Stagger, Item } from "../ui/motion-kit";
import { ScrollHighlightText } from "../ui/ScrollHighlightText";

type Testimonial = {
  id: number;
  quote: string;
  author: string;
  role: string;
  tag: string;
};

/* 1 featured + 3 supporting. Replace with real, attributable quotes. */
const featured: Testimonial = {
  id: 3,
  quote:
    "Our Next.js storefront loads instantly now. We saw a 34% jump in conversion rate just from the speed improvements alone.",
  author: "Elena Rodriguez",
  role: "Founder, Bloom & Co.",
  tag: "Web development",
};

const supporting: Testimonial[] = [
  {
    id: 2,
    quote:
      "The new Zoho architecture saved our sales team 20+ hours a week. The ROI was visible within the first month.",
    author: "Marcus Chen",
    role: "Director of Sales, Apex Dynamics",
    tag: "Zoho",
  },
  {
    id: 4,
    quote:
      "The custom Salesforce CPQ integration was flawless. No more manual quotes, no more data errors.",
    author: "David Alaba",
    role: "Enterprise Architect, NovaCorp",
    tag: "Salesforce",
  },
  {
    id: 5,
    quote:
      "Finding a partner who understands both the technical architecture and the business strategy is rare. SRG delivered on both.",
    author: "Priya Sharma",
    role: "Chief Digital Officer, Horizon Group",
    tag: "Strategy",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className={`border-t border-line ${sectionY}`}>
      <div className={wrap}>
        <div className="max-w-3xl">
          <Label>Client stories</Label>
          <Heading id="testimonials-heading" className={`mt-4 ${h2}`}>
            In our clients&apos; own <Serif>words</Serif>
          </Heading>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {/* Featured: the one inverted card on the page.
              The quote lights up word by word as it scrolls through. */}
          <Rise className="lg:col-span-3">
          <figure className="relative isolate flex flex-col justify-between gap-12 overflow-hidden rounded-3xl bg-brand p-8 text-white sm:p-12">
            {/* Brand-blue card: the fluid photo blended in for depth, darkened at the bottom-left behind the text */}
            <Image
              src="/assets/img-42.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="-z-20 object-cover opacity-40 mix-blend-soft-light"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
            />
            <div>
              <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm text-white/90">
                {featured.tag}
              </span>
              <blockquote className="mt-6 max-w-4xl">
                <ScrollHighlightText
                  text={`\u201C${featured.quote}\u201D`}
                  className="text-2xl leading-[1.3] tracking-[-0.01em] sm:text-[2rem]"
                />
              </blockquote>
            </div>
            <figcaption className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-white text-sm font-medium text-brand">
                {initials(featured.author)}
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-medium">{featured.author}</span>
                <span className="mt-1 block text-sm text-white/75">{featured.role}</span>
              </span>
            </figcaption>
          </figure>
          </Rise>

          <Stagger className="grid gap-4 lg:col-span-3 lg:grid-cols-3 lg:gap-6">
          {supporting.map((t) => (
            <Item key={t.id} className="h-full">
            <figure className="flex h-full flex-col justify-between rounded-3xl border border-line bg-sheet p-6 sm:p-8">
              <div>
                <span className="text-sm text-fg-3">{t.tag}</span>
                <blockquote className="mt-4 text-[17px] leading-[28px] text-fg">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-raised text-sm font-medium text-fg">
                  {initials(t.author)}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[15px] font-medium text-fg">
                    {t.author}
                  </span>
                  <span className="mt-1 block truncate text-sm text-fg-2">{t.role}</span>
                </span>
              </figcaption>
            </figure>
            </Item>
          ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
