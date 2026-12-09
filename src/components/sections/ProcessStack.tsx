import Image from "next/image";
import type { ReactNode } from "react";
import { Label } from "@/components/sections/home-ui";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* One photo per step, in order: talk, look at the data, build, teach,
   keep improving. Free Unsplash photos. */
const stepImages: { id: string; alt: string }[] = [
  { id: "1522202176988-66273c2fd55f", alt: "Three people talking through a plan over laptops" },
  { id: "1454165804606-c3d57bc86b40", alt: "Hands making notes beside two laptops" },
  { id: "1498050108023-c5249f4df085", alt: "A laptop showing code on a bright desk" },
  { id: "1542744173-8e7e53415bb0", alt: "A trainer presenting to a group with laptops" },
  { id: "1555421689-491a97ff2040", alt: "A hand on a keyboard at a tidy desk" },
];
const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;

/* "How we work": the heading and a short description stay pinned on the
   left while the steps stack up on the right. Each step is a card that
   sticks a little lower than the one before, so the next card slides up
   over it and the earlier ones stay visible as a stack of edges. */
export function ProcessStack({
  heading,
  description,
  steps,
}: {
  heading: ReactNode;
  description: string;
  steps: { title: string; text: string }[];
}) {
  const total = String(steps.length).padStart(2, "0");

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      {/* Left: pinned while the cards scroll */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Label>Our process</Label>
        <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.75rem]">
          {heading}
        </h2>
        <p className="mt-6 max-w-md text-pretty text-lg leading-[30px] text-fg-2">
          {description}
        </p>
        <p className="mt-8 font-mono text-sm tabular-nums text-fg-3">
          {total} steps
        </p>
      </div>

      {/* Right: the stack */}
      <ol className="grid gap-6">
        {steps.map((step, i) => {
          const photo = stepImages[i % stepImages.length];
          return (
            <li
              key={`${step.title}-${i}`}
              className="md:sticky"
              style={{ top: `calc(7rem + ${i * 20}px)` }}
            >
              <article
                className={`group grid overflow-hidden rounded-3xl border border-line bg-sheet p-2 shadow-[0_-12px_32px_-20px_rgba(21,23,30,0.16)] transition-[border-color] duration-300 ${ease} hover:border-brand/40 motion-reduce:transition-none sm:grid-cols-[1fr_1fr] dark:shadow-[0_-12px_32px_-20px_rgba(0,0,0,0.6)]`}
              >
                <div className="flex flex-col p-5 sm:p-6">
                  <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-brand dark:group-hover:text-brand-ink">
                    {String(i + 1).padStart(2, "0")}
                    <span className="text-fg-3/60"> / {total}</span>
                  </span>
                  <h3 className="mt-auto pt-12 text-2xl font-medium tracking-[-0.02em] text-fg sm:text-[1.75rem]">
                    {step.title.trim()}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                    {step.text}
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-raised sm:aspect-auto sm:min-h-[18rem]">
                  <Image
                    src={img(photo.id)}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover transition-transform duration-700 ${ease} group-hover:scale-[1.03] motion-reduce:transition-none`}
                  />
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
