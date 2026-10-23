"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a phone number"),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().min(10, "Tell us a little more about your project"),
});
type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Unable to send");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input
            {...register("name")}
            placeholder="Jane Smith"
            className="form-input"
          />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input
            type="email"
            {...register("email")}
            placeholder="jane@company.com"
            className="form-input"
          />
        </Field>
        <Field label="Phone number" error={errors.phone?.message}>
          <input
            {...register("phone")}
            placeholder="+1 555 000 0000"
            className="form-input"
          />
        </Field>
        <Field label="I need help with" error={errors.service?.message}>
          <select {...register("service")} className="form-input">
            <option value="">Select a service</option>
            <option>Zoho</option>
            <option>Salesforce</option>
            <option>Website development</option>
            <option>Digital marketing</option>
            <option>Something else</option>
          </select>
        </Field>
        <Field
          label="Tell us about the project"
          error={errors.message?.message}
          full
        >
          <textarea
            {...register("message")}
            placeholder="What are you working towards?"
            className="form-input min-h-32 resize-y"
          />
        </Field>
      </div>
      {status === "success" && (
        <div className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
          <Check size={18} /> Thanks — your message is on its way. We&apos;ll be
          in touch shortly.
        </div>
      )}
      {status === "error" && (
        <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
          Something went wrong. Please email ramandeepsingh1511@gmail.com directly.
        </p>
      )}
      <button
        disabled={isSubmitting}
        className="button-primary mt-7 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send enquiry <ArrowRight size={17} />
          </>
        )}
      </button>
    </form>
  );
}
function Field({
  label,
  error,
  children,
  full = false,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={full ? "sm:col-span-2" : ""}>
      <span className="mb-2 block text-sm font-bold text-slate-700">
        {label}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-red-500">{error}</span>
      )}
    </label>
  );
}
