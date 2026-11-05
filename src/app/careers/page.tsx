"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  Mail,
  MapPin,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";

const roles = [
  {
    title: "Zoho Implementation Consultant",
    department: "Consulting",
    location: "Chandigarh / Hybrid",
    type: "Full-time",
    description: "Lead clients from first conversation to a Zoho system that actually makes their work simpler.",
    tags: ["Zoho CRM", "Client success", "2+ years"],
  },
  {
    title: "Salesforce Developer",
    department: "Technology",
    location: "Chandigarh / Hybrid",
    type: "Full-time",
    description: "Build thoughtful Salesforce solutions that connect people, processes, and better customer experiences.",
    tags: ["Salesforce", "Apex", "2+ years"],
  },
  {
    title: "Frontend Developer",
    department: "Technology",
    location: "Remote / India",
    type: "Full-time",
    description: "Shape fast, accessible web experiences with a team that cares about the details behind every interaction.",
    tags: ["React", "Next.js", "2+ years"],
  },
];

const benefits = [
  {
    icon: Sparkles,
    title: "Work with purpose",
    text: "Solve real business problems for people who value good work.",
  },
  {
    icon: Users,
    title: "Small, kind team",
    text: "Have a voice, own your work, and learn alongside thoughtful people.",
  },
  {
    icon: Clock3,
    title: "Flexibility built in",
    text: "Do your best work with a flexible hybrid and remote-friendly rhythm.",
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0].title);
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  function chooseRole(title: string) {
    setSelectedRole(title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  }

  return (
    <div className="min-h-screen px-4 py-8  sm:px-6 lg:px-8">
      
      {/* Main Rounded Wrapper */}
      <div className="relative isolate overflow-hidden">
        
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32 rounded-2xl">
          {/* Background Image & Overlay */}
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-40 dark:opacity-20"
            style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f7f5f0]/80 via-[#f7f5f0]/95 to-[#f7f5f0] dark:from-[#090d1c]/80 dark:via-[#090d1c]/95 dark:to-[#090d1c]" />

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400">
                Careers at SRG Digi World
              </span>
              <h1 className="mt-8 font-display text-5xl font-black leading-[1.05] tracking-tight text-slate-950 dark:text-white sm:text-6xl md:text-7xl">
                Do work that moves <br />
                <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                  businesses forward.
                </span>
              </h1>
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
                Bring your curiosity, craft, and point of view to a team making technology feel more human for ambitious businesses.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#open-roles"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-blue-700 px-8 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-blue-700/25"
                >
                  See open positions
                  <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" />
                </a>
                <a
                  href="#apply"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 text-sm font-bold text-slate-700 transition-all duration-300 hover:border-blue-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Send a general application
                </a>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mx-auto mt-24 grid max-w-3xl grid-cols-3 gap-6 border-t border-slate-200 pt-10 dark:border-white/10">
              {[
                { value: "04", label: "Open Positions" },
                { value: "02", label: "Ways to work" },
                { value: "01", label: "Team to grow with" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BENEFITS SECTION */}
        {/* Added rounded corners and internal padding */}
        <section className="mx-4 mb-8 rounded-[2rem] bg-[#f7f9fc] p-8 dark:bg-[#090d1c] sm:mx-8 sm:p-12 md:p-16 mt-8">
          
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
                Why join us
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Good people do their best work here.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-500 dark:text-slate-400">
                We believe the best teams are built on trust, shared standards, and enough room for every person to bring their full self to the work.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {benefits.map((benefit, i) => (
                <div
                  key={i}
                  className="group rounded-3xl border border-slate-100 bg-[#f7f9fc] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl dark:border-white/5 dark:bg-white/[0.02] dark:hover:border-white/10 dark:hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition-transform duration-300 group-hover:scale-110">
                    <benefit.icon size={22} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{benefit.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. OPEN ROLES SECTION */}
        {/* Added px padding so the cards don't touch the edges */}
        <section id="open-roles" className="mx-4 mb-8 rounded-[2rem] bg-[#f7f9fc] p-8 dark:bg-[#090d1c] sm:mx-8 sm:p-12 md:p-16 mt-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
                  Open positions
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  Find your next chapter.
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Don&apos;t see the perfect fit? We&apos;re always happy to meet great people.
              </p>
            </div>

            <div className="grid gap-6">
              {roles.map((role) => (
                <div
                  key={role.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl dark:border-white/10 dark:bg-[#11111a] dark:hover:border-blue-500/30 md:flex-row md:items-center md:gap-10"
                >
                  <div className="max-w-2xl">
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      <span className="rounded-full bg-blue-50 px-3 py-1 dark:bg-blue-900/30">{role.department}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="text-slate-500">{role.type}</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{role.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-500 dark:text-slate-400">{role.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span key={tag} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex shrink-0 flex-col items-start gap-6 md:mt-0 md:items-end">
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      <MapPin size={16} className="text-blue-500" />
                      {role.location}
                    </span>
                    <button
                      onClick={() => chooseRole(role.title)}
                      className="group/btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-700 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
                    >
                      Apply for this role
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. APPLY FORM SECTION */}
        {/* Rounded box with its own internal padding */}
        <section id="apply" className="mx-4 mb-8 rounded-[2rem] bg-[#f7f9fc] p-8 dark:bg-[#090d1c] sm:mx-8 sm:p-12 md:p-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
              
              {/* Left Sidebar */}
              <div className="lg:pt-10">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
                  Apply now
                </span>
                <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                  Let&apos;s make something meaningful.
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
                  Tell us a little about yourself and the kind of work you want to do. We&apos;ll get back to you if there&apos;s a potential fit.
                </p>
                
                <div className="mt-10 space-y-5">
                  <div className="flex items-center gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                      <Mail size={18} />
                    </div>
                    careers@srgdigiworld.com
                  </div>
                  <div className="flex items-center gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                      <BriefcaseBusiness size={18} />
                    </div>
                    Chandigarh · India
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="relative rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-[#11111a] sm:p-12">
                
                {submitted ? (
                  <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                      <Check size={32} strokeWidth={3} />
                    </div>
                    <h3 className="mt-8 text-3xl font-bold text-slate-950 dark:text-white">
                      Application received!
                    </h3>
                    <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-500 dark:text-slate-400">
                      Thanks for reaching out. Our team will review your application and be in touch within 2-3 business days.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Submit another application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="relative">
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Jane Smith"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-blue-500 dark:focus:bg-white/10"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="jane@email.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-blue-500 dark:focus:bg-white/10"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-blue-500 dark:focus:bg-white/10"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Position Applying For *
                        </label>
                        <select
                          required
                          value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-blue-500 dark:focus:bg-white/10"
                        >
                          {roles.map((role) => (
                            <option key={role.title}>{role.title}</option>
                          ))}
                          <option>General application</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Resume / CV *
                      </label>
                      <div className="relative flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 transition-colors hover:border-blue-400 hover:bg-blue-50 dark:border-white/20 dark:bg-white/5 dark:hover:border-blue-500">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30">
                            <Upload size={16} />
                          </div>
                          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                            {fileName ? fileName : "Upload PDF, DOC, or DOCX"}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Browse</span>
                        <input
                          required
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        A note about you *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="What should we know about you?"
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-blue-500 dark:focus:bg-white/10"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25"
                    >
                      Submit Application
                      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}