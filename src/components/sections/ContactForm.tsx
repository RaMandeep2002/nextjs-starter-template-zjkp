"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// zod/mini: same validation, a fraction of the client bundle of full "zod".
// (The API route keeps full zod: it runs on the server.)
import * as z from "zod/mini";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const services = [
  "Zoho",
  "Salesforce",
  "Website development",
  "Custom development",
  "Digital marketing",
  "Something else",
] as const;

const schema = z.object({
  name: z.string().check(z.minLength(2, "Please enter your name")),
  email: z.email("Please enter a valid email"),
  phone: z.string().check(z.minLength(7, "Please enter a phone number")),
  service: z.string().check(z.minLength(1, "Please choose a service")),
  message: z.string().check(z.minLength(10, "Tell us a little more about your project")),
});
type FormData = z.infer<typeof schema>;

const inputBase =
  "block w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-base text-slate-950 placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 " +
  "border-slate-200 hover:border-slate-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3F56F1]/15 focus:border-[#3F56F1] " +
  "dark:bg-white/[0.04] dark:border-white/10 dark:text-white dark:placeholder:text-neutral-500 dark:hover:border-white/20 dark:focus:bg-white/[0.07] dark:focus:ring-[#a3ff12]/15 dark:focus:border-[#a3ff12] " +
  "aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:ring-red-500/15 motion-reduce:transition-none";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: "" },
  });

  const messageLength = watch("message")?.length ?? 0;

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

  /* ---------- Success state replaces the form ---------- */
  if (status === "success") {
    return (
      <div
        role="status"
        className="grid place-items-center rounded-2xl bg-[#3F56F1]/5 px-6 py-16 text-center dark:bg-[#a3ff12]/5"
      >
        <span className="grid size-16 place-items-center rounded-full bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950">
          <Check size={28} strokeWidth={3} />
        </span>
        <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-base leading-7 text-slate-600 dark:text-neutral-400">
          Thanks for reaching out. We&apos;ll reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:border-white/20 dark:text-white dark:hover:bg-white/10 dark:focus-visible:outline-[#a3ff12]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            placeholder="Jane Smith"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputBase}
            {...register("name")}
          />
        </Field>

        <Field id="email" label="Work email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputBase}
            {...register("email")}
          />
        </Field>

        <Field id="phone" label="Phone number" error={errors.phone?.message} full>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputBase}
            {...register("phone")}
          />
        </Field>

        {/* Service chips (radio group) */}
        <fieldset className="sm:col-span-2">
          <legend className="mb-3 text-sm font-semibold text-slate-800 dark:text-neutral-200">
            I need help with
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {services.map((s) => (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  value={s}
                  className="peer sr-only"
                  {...register("service")}
                />
                <span
                  className={
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 motion-reduce:transition-none " +
                    "border-slate-200 bg-white text-slate-700 hover:border-slate-400 " +
                    "peer-checked:border-[#3F56F1] peer-checked:bg-[#3F56F1] peer-checked:text-white " +
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#3F56F1] " +
                    "dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:border-white/30 " +
                    "dark:peer-checked:border-[#a3ff12] dark:peer-checked:bg-[#a3ff12] dark:peer-checked:text-slate-950 dark:peer-focus-visible:outline-[#a3ff12]"
                  }
                >
                  {s}
                </span>
              </label>
            ))}
          </div>
          {errors.service && (
            <p
              id="service-error"
              className="mt-2 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={14} /> {errors.service.message}
            </p>
          )}
        </fieldset>

        <Field
          id="message"
          label="Tell us about the project"
          error={errors.message?.message}
          full
          hint={`${messageLength} characters`}
        >
          <textarea
            id="message"
            rows={5}
            placeholder="What are you working towards?"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputBase} min-h-36 resize-y`}
            {...register("message")}
          />
        </Field>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>
            We couldn&apos;t send your message. Please try again, or email us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2">
              {siteConfig.email}
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-6 text-slate-500 dark:text-neutral-500">
          We only use your details to reply to this enquiry.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F56F1] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#3F56F1]/25 transition-all duration-200 hover:bg-[#3347d6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#a3ff12] dark:text-slate-950 dark:shadow-none dark:hover:bg-[#b6ff3d] dark:focus-visible:outline-[#a3ff12] motion-reduce:transition-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending...
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
  full = false,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <div className="mb-2 flex items-baseline justify-between">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-800 dark:text-neutral-200"
        >
          {label}
        </label>
        {hint && !error && (
          <span className="text-xs text-slate-400 dark:text-neutral-500">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400"
        >
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </div>
  );
}