"use client";

import { ShieldCheck } from "lucide-react";
import { Container } from "../layout/layoutsection";
import Image from "next/image";
import { useEffect, useRef, useState, MouseEvent } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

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

/* ---------------- 3D Tilt Card Component ---------------- */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  
  // Motion values for rotation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth movement
  const rotateX = useSpring(x, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(y, { stiffness: 150, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current || reduce) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Calculate rotation (-10 to 10 degrees)
    const xPct = (mouseX / width - 0.5) * 20;
    const yPct = (mouseY / height - 0.5) * -20;
    
    rotateX.set(yPct);
    rotateY.set(xPct);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Main Section ---------------- */
export function CertificationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.85, 1, 0.85]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [1, 1, 1, 0.6]
  );

  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"]
  );

  const shouldAnimate = isMobile === false;

  // Variants for the stagger effect on the grid
  const gridVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: EASE },
    },
  };

  return (
    <div ref={sectionRef} className="relative">
      <motion.section
        style={
          shouldAnimate
            ? { scale, opacity, borderRadius }
            : { borderRadius: "2.5rem" }
        }
        className="relative isolate mx-auto my-8 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24"
      >
        {/* Giant Background Watermark Text */}
        <div className="pointer-events-none absolute -top-10 right-0 -z-10 select-none text-[12rem] font-black leading-none tracking-tight text-black/[0.03] dark:text-white/[0.03] sm:text-[18rem] md:text-[24rem]">
          Certified
        </div>

        <Container>
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mx-auto mb-20 max-w-4xl text-center"
          >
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
              infrastructure bodies so every architecture we recommend adheres
              to strict enterprise security, performance, and maintainability
              standards.
            </p>
          </motion.div>

          {/* Certification Grid — Enhanced Animations */}
          <motion.div
            variants={gridVariants}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10"
          >
            {certs.map((c) => {
              return (
                <motion.div key={`${c.title}-${c.subtitle}`} variants={cardVariants}>
                  <TiltCard className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-sm transition-all duration-500 hover:border-blue-300 hover:shadow-2xl dark:border-white/10 dark:bg-[#0c1022] dark:hover:border-blue-500/50 lg:min-h-[400px] lg:p-12">
                    
                    {/* Hover Gradient Background */}
                    <div className="absolute inset-0 z-0 translate-y-full bg-gradient-to-br from-blue-600 to-indigo-700 transition-transform duration-500 ease-in-out group-hover:translate-y-0 dark:from-blue-700 dark:to-indigo-800" />

                    {/* Subtle Glow behind logo */}
                    <div className="absolute top-10 z-0 h-40 w-40 rounded-full bg-white/20 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-white/30" />

                    {/* Inner Container for 3D pop effect */}
                    <div className="relative z-10 flex flex-col items-center" style={{ transform: "translateZ(30px)" }}>
                      
                      {/* Logo Image Container — Spring Animation */}
                      <motion.div
                        whileHover={reduce ? undefined : { scale: 1.1, rotate: [0, -5, 5, 0] }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="mb-8 flex h-28 w-28 items-center justify-center rounded-3xl bg-white p-4 shadow-lg transition-colors duration-500 group-hover:bg-white/10 dark:bg-white/5 dark:shadow-none sm:h-32 sm:w-32"
                      >
                        <Image
                          src={c.image}
                          alt={`${c.title} ${c.subtitle}`}
                          width={100}
                          height={100}
                          className="h-full w-full object-contain"
                        />
                      </motion.div>

                      {/* Text Content — Slide up on hover */}
                      <motion.h3 
                        className="text-2xl font-bold leading-tight tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white sm:text-3xl"
                        whileHover={reduce ? undefined : { y: -4 }}
                      >
                        {c.title}
                        <span className="mt-3 block text-base font-semibold text-slate-500 transition-colors duration-300 group-hover:text-blue-100 dark:text-slate-400 sm:text-lg">
                          {c.subtitle}
                        </span>
                      </motion.h3>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </motion.section>
    </div>
  );
}