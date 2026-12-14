"use client";

import Image from "next/image";
import { LogoMarquee } from "../ui/LogoMarquee";
import { Heading } from "../ui/motion-kit";
import { clients } from "@/data/clients";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";

/* Client logos, bare on the page, in two endless strips drifting in
   opposite directions. In dark mode each logo with dark ink swaps to its
   light-ink copy (see darkLogo in data/clients). A strip pauses on hover;
   both stand still for reduced motion. */

type Client = (typeof clients)[number];

const half = Math.ceil(clients.length / 2);
const secondRow = [...clients.slice(half), ...clients.slice(0, half)];

const fade =
  "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]";
const track = "gap-4 py-4 sm:gap-8";

function renderLogo(c: Client, i: number, hidden: boolean) {
  return (
    <li
      key={`${c.name}-${i}`}
      aria-hidden={hidden || undefined}
      className="shrink-0"
    >
      <div className="grid h-24 w-52 place-items-center px-4 sm:h-28 sm:w-64">
        <Image
          src={c.logo}
          alt={hidden ? "" : c.name}
          width={c.width}
          height={c.height}
          sizes="240px"
          className={`max-h-16 w-auto max-w-full object-contain sm:max-h-20 ${c.darkLogo ? "dark:hidden" : ""}`}
        />
        {c.darkLogo && (
          <Image
            src={c.darkLogo}
            alt={hidden ? "" : c.name}
            width={c.width}
            height={c.height}
            sizes="240px"
            className="hidden max-h-16 w-auto max-w-full object-contain sm:max-h-20 dark:block"
          />
        )}
      </div>
    </li>
  );
}
export default function ClientLogos({ index }: { index?: string } = {}) {
  return (
    <section aria-labelledby="clients-heading" className={`overflow-hidden ${sectionY}`}>
      {/* Heading left, intro right, on one baseline */}
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:items-end`}>
        <div className="lg:col-span-8">
          <Label index={index}>Our clients</Label>
          <Heading id="clients-heading" className={`mt-6 max-w-4xl text-balance ${h2}`}>
            Trusted by businesses, driven by <Serif>success</Serif>
          </Heading>
        </div>
        <p className="max-w-md text-pretty text-lg leading-[30px] text-fg-2 lg:col-span-4">
          Proud to partner with businesses across industries, helping them grow
          through technology and innovation.
        </p>
      </div>

      {/* The two strips sit between hairlines, like a ruled band */}
      <div className="mt-14 space-y-2 border-y border-line py-6 sm:space-y-4 lg:mt-20 lg:py-8">
        <LogoMarquee
          items={clients}
          speed={45}
          viewportClassName={fade}
          trackClassName={track}
          renderItem={renderLogo}
        />
        {/* Same logos, started halfway through the list so the two rows
            never line up. Hidden from screen readers: row one names them. */}
        <div aria-hidden>
          <LogoMarquee
            items={secondRow}
            speed={45}
            direction="right"
            viewportClassName={fade}
            trackClassName={track}
            renderItem={(c, i) => renderLogo(c, i, true)}
          />
        </div>
      </div>
    </section>
  );
}
