"use client";

import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Rise, Stagger } from "../ui/motion-kit";
import { ScrollHighlightText } from "../ui/ScrollHighlightText";
import {
  featuredTestimonial as featured,
  initials,
  supportingTestimonials as supporting,
} from "@/data/testimonials";

/* Client quotes, word for word (data/testimonials). The featured one is set
   large as a pull quote and lights up word by word as it scrolls through;
   the others sit in one row, divided by hairlines rather than boxed. */
export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className={`border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        <Label>Client stories</Label>
        <Heading id="testimonials-heading" className={`mt-4 max-w-3xl ${h2}`}>
          In our clients&apos; own <Serif>words</Serif>
        </Heading>

        <Rise>
          <figure className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,11fr)] lg:gap-8">
            <QuoteMark className="text-brand dark:text-brand-ink" />
            <div>
              <blockquote>
                <ScrollHighlightText
                  text={featured.quote}
                  className="max-w-[58rem] text-pretty text-[1.625rem] font-medium leading-[1.3] tracking-[-0.02em] text-fg sm:text-[2rem] lg:text-[2.5rem] xl:text-[2.75rem]"
                />
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-3">
                <Initials name={featured.author} strong />
                <span className="text-base font-medium text-fg">
                  {featured.author}
                </span>
              </figcaption>
            </div>
          </figure>
        </Rise>

        <Stagger
          as="ul"
          className="mt-20 grid border-t border-line lg:mt-28 md:grid-cols-3"
        >
          {supporting.map((t, i) => (
            <Item
              as="li"
              key={t.id}
              className={`border-line py-8 md:py-10 ${
                i > 0 ? "border-t md:border-l md:border-t-0 md:pl-8" : ""
              } ${i < supporting.length - 1 ? "md:pr-8" : ""}`}
            >
              <figure className="flex h-full flex-col justify-between gap-8">
                <blockquote className="text-pretty text-[17px] leading-[28px] text-fg">
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Initials name={t.author} />
                  <span className="text-[15px] font-medium text-fg">
                    {t.author}
                  </span>
                </figcaption>
              </figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Initials({ name, strong = false }: { name: string; strong?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-medium ${
        strong ? "bg-brand text-white" : "bg-raised text-fg"
      }`}
    >
      {initials(name)}
    </span>
  );
}

/* Opening mark, in the headline's serif. Stands in for quote characters. */
function QuoteMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-16 font-serif text-[7rem] leading-[0.85] lg:h-24 lg:text-[9rem] ${className}`}
    >
      &ldquo;
    </span>
  );
}
