import { ShieldCheck } from "lucide-react";
import { Container } from "../layout/layoutsection";
import Image from "next/image";

export function CertificationSection() {
  const certs = [
    {
      title: "Zoho",
      subtitle: "Advanced Partner",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "enterprise",
    },
    {
      title: "Salesforce",
      subtitle: "Administrator",
      image: "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
    {
      title: "Zoho CRM",
      subtitle: "Certified Administrator",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "salesforce",
    },
    {
      title: "Salesforce",
      subtitle: "Platform Dev I",
      image: "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
    {
      title: "Zoho Creator",
      subtitle: "Certified Developer Associate",
      image: "https://personal1234-development.zohostratus.in/zoho.png",
      brand: "zoho",
    },
    {
      title: "Salesforce",
      subtitle: "Platform Dev II",
      image: "https://personal1234-development.zohostratus.in/salesforce-original.png",
      brand: "salesforce",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#090d1c]">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] bg-white/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#090d1c] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] md:p-12 lg:p-16">
          <div className="relative z-10 mb-16 max-w-7xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#16068f]/20 bg-[#16068f]/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#16068f] dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/[0.08] dark:text-[#a3ff12]">
              <ShieldCheck size={14} />
              Enterprise Verification 
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl">
              Proven credentials.{" "}
              <span className="bg-gradient-to-r from-[#16068f] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">
                Zero guesswork.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              We maintain expertise across Salesforce, Zoho, and enterprise
              security standards to deliver secure, reliable, and maintainable
              solutions.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certs.map((c) => {
              //   const Icon = c.icon;

              return (
                <div
                  key={`${c.title}-${c.subtitle}`}
                  className="group relative flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-800 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/10 dark:border-white/10 dark:bg-slate-900/60"
                >
                  {/* Hover background */}
                  <div className="absolute inset-0 z-0 translate-y-full bg-gradient-to-br from-blue-700 to-indigo-800 transition-transform duration-500 ease-in-out group-hover:translate-y-0" />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* Logo or Image Container */}
                    <div
                      className={`mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-50 p-2 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/15 dark:bg-white/5 
                     ${
                       c.brand === "salesforce"
                         ? "text-[#00A1E0]"
                         : c.brand === "zoho"
                           ? "text-[#E42527]"
                           : "text-blue-700 dark:text-blue-400"
                     }`}
                    >
                      <Image
                        src={c.image}
                        alt={`${c.title} ${c.subtitle}`}
                        width={64}
                        height={64}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <h3 className="text-lg font-bold leading-tight tracking-tight text-neutral-900 transition-colors duration-300 group-hover:text-white dark:text-white">
                      {c.title}
                      <span className="mt-1 block text-base font-semibold">
                        {c.subtitle}
                      </span>
                    </h3>

                    <p className="mt-3 max-w-[200px] text-[13px] leading-relaxed text-neutral-500 transition-colors duration-300 group-hover:text-blue-100 dark:text-neutral-400">
                      {c.brand === "enterprise"
                        ? "Enterprise security standard"
                        : "Certification and platform expertise"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
{/* 
     <div className="absolute top-40 right-[30%] z-30 hidden lg:block">
  <AwardBadge />
</div> */}
    </section>
  );
}

function AwardBadge() {
  return (
    <div className="relative flex h-36 w-36 items-center justify-center drop-shadow-xl">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {/* Starburst background */}
        <polygon
          points="50,0 55,10 65,5 68,15 80,12 80,25 92,25 88,38 98,42 90,52 100,60 90,68 98,80 85,82 88,95 75,92 72,100 60,92 50,100 40,92 28,100 25,92 12,95 15,82 2,80 10,68 0,60 10,52 2,42 12,38 8,25 20,25 20,12 32,15 35,5 45,10"
          fill="#123a9e"
        />
        {/* Inner Gold Circle */}
        <circle
          cx="50"
          cy="50"
          r="32"
          fill="#1b1b1b"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center pt-1 text-white">
        <span className="font-serif text-2xl italic text-[#d4af37]">Best</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white">
          Award
        </span>
        <div className="mt-1 flex gap-1 text-[#d4af37]">
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
        </div>
      </div>
    </div>
  );
}
