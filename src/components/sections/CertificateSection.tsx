import { ShieldCheck } from "lucide-react";
import { Container } from "../layout/layoutsection";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function CertificationSection() {
  const certs = [
    {
      title: "Zoho",
      subtitle: "Advanced Partner",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "zoho",
    },
    {
      title: "Salesforce",
      subtitle: "Administrator",
      image:
        "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
    {
      title: "Zoho CRM",
      subtitle: "Certified Administrator",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "zoho",
    },
    {
      title: "Salesforce",
      subtitle: "Platform Dev I",
      image:
        "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
    {
      title: "Zoho Creator",
      subtitle: "Certified Developer",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "zoho",
    },
    {
      title: "Salesforce",
      subtitle: "Platform Dev II",
      image:
        "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
  ];

    const sectionRef = useRef<HTMLDivElement>(null);

  // Track whether we're on a mobile viewport.
  // Starts as `null` so we can distinguish "not yet measured"
  // from "measured and it's mobile".
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(mq.matches);
    update(); // set on first render

    // Re-evaluate on breakpoint cross (e.g. rotating device, resizing)
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Hooks must run unconditionally, so always call them.
  // But we neutralize the values when on mobile.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // On mobile → constant 1 (no scaling). Otherwise → the animated values.
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.85, 1, 0.85],
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [0.6, 1, 1, 0.6],
  );

  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"],
  );

  // While we don't yet know the viewport (SSR / first paint),
  // render with no animation to avoid a flash on mobile.
  const shouldAnimate = isMobile === false;

  return (
     <div ref={sectionRef} className="relative">
       <motion.section
       style={
          shouldAnimate
            ? { scale, opacity, borderRadius }
            : { borderRadius: "2.5rem" }
        } className="relative isolate mx-auto my-8 w-[calc(100%-2rem)] max-w-560 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24">
      {/* Giant Background Watermark Text - Dark Mode Compatible */}
      <div className="pointer-events-none absolute -top-10 right-0 -z-10 select-none text-[12rem] font-black leading-none tracking-tight text-black/[0.03] dark:text-white/[0.03] sm:text-[18rem] md:text-[24rem]">
        Certified
      </div>

      <Container className="relative z-10">
        {/* Header Section */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
            <ShieldCheck size={16} />
            Enterprise Verification
          </span>

          <h2 className="font-display text-4xl font-black leading-[1.1] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-7xl">
            Proven credentials. <br />
            <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">
              Zero guesswork.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            We maintain active certifications with Salesforce, Zoho, and cloud
            infrastructure bodies so every architecture we recommend adheres to
            strict enterprise security, performance, and maintainability
            standards.
          </p>
        </div>

        {/* Certification Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => {
            return (
              <div
                key={`${c.title}-${c.subtitle}`}
                className="group relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl dark:border-white/10 dark:bg-[#0c1022] dark:hover:border-blue-500/50"
              >
                {/* Hover Gradient Background - Dark Mode turns into a bright Lime/Blue gradient */}
                <div className="absolute inset-0 z-0 translate-y-full bg-gradient-to-br from-blue-600 to-indigo-700 transition-transform duration-500 ease-in-out group-hover:translate-y-0 dark:from-blue-700 dark:to-indigo-800" />

                {/* Subtle Glow behind logo */}
                <div className="absolute top-10 z-0 h-32 w-32 rounded-full bg-white/20 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-white/30" />

                <div className="relative z-10 flex flex-col items-center">
                  {/* Logo Image Container */}
                  <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-3 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 dark:bg-white/5 dark:shadow-none">
                    <Image
                      src={c.image}
                      alt={`${c.title} ${c.subtitle}`}
                      width={80}
                      height={80}
                      /* Keeping the image as-is, no forced invert */
                      className="h-full w-full object-contain transition-all duration-500"
                    />
                  </div>

                  {/* Text Content */}
                  <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white">
                    {c.title}
                    <span className="mt-2 block text-base font-semibold text-slate-500 transition-colors duration-300 group-hover:text-blue-100 dark:text-slate-400">
                      {c.subtitle}
                    </span>
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </motion.section>
     </div>
   
  );
}
