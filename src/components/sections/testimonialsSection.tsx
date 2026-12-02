"use client";

import Image from "next/image";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Rise, Stagger, Item } from "../ui/motion-kit";
import { ScrollHighlightText } from "../ui/ScrollHighlightText";
import {
  featuredTestimonial as featured,
  initials,
  supportingTestimonials as supporting,
} from "@/data/testimonials";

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

        {/* Tall featured card on the left; on the right the longest quote on
            top and the two short ones side by side under it. */}
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[5fr_7fr] lg:gap-6">
          {/* Featured: the one inverted card on the page.
              The quote lights up word by word as it scrolls through. */}
          <Rise>
            <figure className="group relative isolate flex h-full flex-col justify-between gap-12 overflow-hidden rounded-3xl bg-brand p-8 text-white sm:p-10">
              {/* Brand-blue card: the fluid photo blended in for depth, darkened at the bottom-left behind the text */}
              <Image
                src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
                alt=""
                fill
                sizes="(min-width: 1024px) 1100px, 160vw"
                className="-z-20 object-cover opacity-40 mix-blend-soft-light transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
              />
              <div>
                <QuoteMark className="text-white/80" />
                <blockquote className="mt-6">
                  <ScrollHighlightText
                    text={featured.quote}
                    className="text-pretty text-[1.375rem] font-medium leading-[1.45] tracking-[-0.01em] xl:text-[1.625rem] xl:leading-[1.45] 2xl:text-[1.875rem] 2xl:leading-[1.4]"
                  />
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fff] text-sm font-medium text-brand"
                >
                  {initials(featured.author)}
                </span>
                <span className="text-base font-medium">{featured.author}</span>
              </figcaption>
            </figure>
          </Rise>

          <Stagger className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {supporting.map((t, i) => (
              <Item key={t.id} className={i === 0 ? "sm:col-span-2" : ""}>
                <figure className="group flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-sheet p-6 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_40px_-24px_rgba(10,20,60,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
                  <div>
                    <QuoteMark className="origin-bottom-left text-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none dark:text-brand-ink" />
                    <blockquote
                      className={`mt-4 text-pretty text-fg ${
                        i === 0
                          ? "text-lg leading-[30px] xl:text-xl xl:leading-[32px]"
                          : "text-[17px] leading-[28px]"
                      }`}
                    >
                      {t.quote}
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-raised text-sm font-medium text-fg transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
                    >
                      {initials(t.author)}
                    </span>
                    <span className="text-[15px] font-medium text-fg">{t.author}</span>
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

/* Opening mark, in the headline's serif. Stands in for quote characters. */
function QuoteMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-7 font-serif text-[4.5rem] leading-[0.9] ${className}`}
    >
      &ldquo;
    </span>
  );
}
