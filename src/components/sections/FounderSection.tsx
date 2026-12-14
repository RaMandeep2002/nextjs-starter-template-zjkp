"use client";

import Image from "next/image";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { ClipReveal, Heading, Rise } from "../ui/motion-kit";

/* VERIFY before publishing: the founder's preferred title, biography,
   photograph and any personal achievements.
   PLACEHOLDER: `photo` is an illustrated avatar (/assets/founder-avatar.svg,
   made with DiceBear's "Avataaars" style by Pablo Stanley, free for
   commercial use). To use a real photo: put it in /public
   (e.g. /assets/founder.webp), set `photo` to that path and `isAvatar` to
   false. Set `photo` to null to show the monogram instead. */
const founder = {
  name: "Rahul Gupta",
  title: "Founder",
  photo: "/assets/founder-avatar.svg" as string | null,
  isAvatar: true,
  bio: "SRG Digi World was founded to help businesses use technology in practical, meaningful ways. Under the leadership of Rahul Gupta, the team works across Zoho, Salesforce, custom software development and business automation to build solutions that simplify operations and support sustainable growth.",
};

const initials = founder.name
  .split(" ")
  .map((p) => p[0])
  .join("");

export default function FounderSection({ index }: { index?: string } = {}) {
  return (
    <section aria-labelledby="founder-heading" className={`border-t border-line ${sectionY}`}>
      <div
        className={`${wrap} grid items-center gap-12 md:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-16`}
      >
        {/* Avatar or portrait, or a monogram tile if there's neither */}
        <ClipReveal>
          <div className="relative isolate aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-brand">
            {founder.photo ? (
              founder.isAvatar ? (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-sky-300/40 blur-3xl"
                  />
                  {/* Square illustration, sat on the bottom edge of the tile */}
                  <Image
                    src={founder.photo}
                    alt="Illustrated avatar"
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-contain object-bottom"
                  />
                </>
              ) : (
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.title} of SRG Digi World`}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              )
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-sky-300/40 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-20 -left-12 -z-10 size-72 rounded-full bg-indigo-900/60 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="grid size-full place-items-center font-serif text-[7rem] italic leading-none text-white/90 sm:text-[9rem]"
                >
                  {initials}
                </span>
              </>
            )}
          </div>
        </ClipReveal>

        <div>
          <Label index={index}>Meet the founder</Label>
          <Heading id="founder-heading" className={`mt-4 ${h2}`}>
            Technology used in practical, meaningful <Serif>ways</Serif>
          </Heading>
          <Rise delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-[30px] text-fg-2">
              {founder.bio}
            </p>
            <div className="mt-10 border-t border-line pt-6">
              <p className="text-xl font-medium tracking-[-0.01em] text-fg">
                {founder.name}
              </p>
              <p className="mt-1 text-[15px] text-fg-2">
                {founder.title}, SRG Digi World
              </p>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
