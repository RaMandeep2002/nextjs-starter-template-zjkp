import { Quote, Star } from "lucide-react";
import { Container, Eyebrow } from "../layout/layoutsection";

const testimonials = [
  {
    id: 1,
    quote:
      "They made a complicated transformation feel clear, collaborative, and completely manageable.",
    author: "Sarah Jenkins",
    role: "VP of Operations, TechFlow",
  },
  {
    id: 2,
    quote:
      "The new Zoho architecture saved our sales team 20+ hours a week. The ROI was visible within the first month.",
    author: "Marcus Chen",
    role: "Director of Sales, Apex Dynamics",
  },
  {
    id: 3,
    quote:
      "Our Next.js storefront loads instantly now. We saw a 34% jump in conversion rate just from the speed improvements alone.",
    author: "Elena Rodriguez",
    role: "Founder, Bloom & Co.",
  },
  {
    id: 4,
    quote:
      "The custom Salesforce CPQ integration was flawless. No more manual quotes, no more data errors. Just pure efficiency.",
    author: "David Alaba",
    role: "Enterprise Architect, NovaCorp",
  },
  {
    id: 5,
    quote:
      "Finding a partner who understands both the technical architecture and the business strategy is rare. SRG delivered on both fronts.",
    author: "Priya Sharma",
    role: "Chief Digital Officer, Horizon Group",
  },
];

// Split into two rows for the marquee effect
const row1 = [...testimonials.slice(0, 3), ...testimonials.slice(0, 3)];
const row2 = [
  ...testimonials.slice(3),
  ...testimonials.slice(3),
  ...testimonials.slice(3),
];

export default function TestimonialsMarquee() {
  return (
    <section className="relative overflow-hidden bg-[#f7f8fb] py-20 dark:bg-slate-950 sm:py-28 rounded-2xl m-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-3xl dark:bg-blue-500/[0.02]" />

      <Container>
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Eyebrow>Client perspective</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
            Trusted by teams who demand{" "}
            <span className="text-blue-700 dark:text-[#a3ff12]">
              excellence.
            </span>
          </h2>
        </div>
      </Container>

      {/* Marquee Container */}
      <div className="relative flex w-full flex-col gap-6 overflow-hidden py-4">
        {/* Left/Right linear Fades for the background color */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-[#f7f8fb] to-transparent dark:from-slate-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-[#f7f8fb] to-transparent dark:from-slate-950" />

        {/* Top Row - Scrolls Left */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max animate-marquee-left gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {row1.map((testimonial, i) => (
              <TestimonialCard
                key={`row1-${testimonial.id}-${i}`}
                data={testimonial}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row - Scrolls Right */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max animate-marquee-right gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {row2.map((testimonial, i) => (
              <TestimonialCard
                key={`row2-${testimonial.id}-${i}`}
                data={testimonial}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind CSS Keyframes for the Marquee */}
      <style jsx>{`
        @keyframes marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
        :global(.animate-marquee-left) {
          animation: marquee-left 40s linear infinite;
        }
        :global(.animate-marquee-right) {
          animation: marquee-right 45s linear infinite;
        }
      `}</style>
    </section>
  );
}

function TestimonialCard({ data }: { data: (typeof testimonials)[0] }) {
  return (
    <div className="relative flex w-[320px] shrink-0 flex-col justify-between rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/60 transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 dark:ring-white/10 sm:w-[400px] sm:p-10">
      <Quote className="absolute right-6 top-6 h-8 w-8 text-slate-100 transition-colors group-hover:text-blue-100 dark:text-white/5 dark:group-hover:text-white/10" />

      <div>
        <div className="mb-4 flex gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
        </div>
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
          “{data.quote}”
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6 dark:border-white/5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
          {data.author.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {data.author}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {data.role}
          </div>
        </div>
      </div>
    </div>
  );
}