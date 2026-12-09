import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import { sectionY, wrap } from "./home-ui";

/* ---------- Company introduction ----------
   Straight after the hero: a label row across the top, then the
   introduction as one statement across the full width. Each word fills in as the
   paragraph scrolls through, the same treatment as the service pages'
   overview. */
const INTRO =
  "At SRG Digi World, we make technology work around your business. We understand your processes, identify opportunities to improve efficiency, and deliver practical solutions that connect your people, systems and data. From CRM implementation and custom portals to workflow automation and AI integrations, we help turn complex business challenges into simpler, more effective ways of working.";

export default function IntroSection() {
  return (
    <section aria-labelledby="intro-heading" className={sectionY}>
      <div className={wrap}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-6">
          <h2 id="intro-heading" className="text-sm font-medium text-fg-2">
            About SRG Digi World
          </h2>
          <p className="font-mono text-xs text-fg-3">
            CRM · Custom portals · Automation · AI
          </p>
        </div>

        <ScrollHighlightText
          text={INTRO}
          className="mt-10 text-pretty text-xl font-medium leading-[1.4] tracking-[-0.01em] text-fg sm:text-2xl lg:mt-12 lg:text-[2rem] lg:leading-[1.35] lg:tracking-[-0.02em]"
        />
      </div>
    </section>
  );
}
