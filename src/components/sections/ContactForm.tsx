"use client";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// zod/mini: same validation, a fraction of the client bundle of full "zod".
// (The API route keeps full zod: it runs on the server.)
import * as z from "zod/mini";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { Turnstile } from "@/components/ui/Turnstile";
import { siteConfig } from "@/data/site-config";
import { btnPrimary, btnSecondary, fieldLabel, inputBase } from "./home-ui";

const services = [
  "Zoho",
  "Salesforce",
  "Website development",
  "Custom development",
  "Digital marketing",
  "Something else",
] as const;

/* Limits match the API route */
const MAX_MESSAGE = 2000;

const schema = z.object({
  name: z.string().check(
    z.trim(),
    z.minLength(2, "Please enter your name"),
    z.maxLength(400, "Please use a shorter name"),
  ),
  email: z.email("Please enter a valid email"),
  phone: z.string().check(z.minLength(7, "Please enter a phone number")),
  // Optional. Loose on purpose: "company.com" is as good as a full URL.
  website: z.string().check(
    z.trim(),
    z.maxLength(400, "Please use a shorter address"),
    z.regex(/^$|^\S+\.\S{2,}$/, "Please enter a valid website, like company.com"),
  ),
  service: z.string().check(z.minLength(1, "Please choose a service")),
  message: z.string().check(
    z.trim(),
    z.minLength(10, "Tell us a little more about your project"),
    z.maxLength(MAX_MESSAGE, `Please keep it under ${MAX_MESSAGE} characters`),
  ),
  captchaToken: z.string().check(z.minLength(1, "Please complete the security check")),
});
type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error" | "captcha">("idle");
  // Bumped to remount the captcha: each token only works once.
  const [captchaKey, setCaptchaKey] = useState(0);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: "", website: "", captchaToken: "" },
  });

  const onCaptchaToken = useCallback(
    (token: string) =>
      // Only re-validate on a pass, so it clears the error but never raises one.
      setValue("captchaToken", token, { shouldValidate: token !== "" }),
    [setValue],
  );

  const messageLength = watch("message")?.length ?? 0;

  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setStatus("success");
        reset();
        return;
      }
      const body = await response.json().catch(() => null);
      setStatus(body?.code === "captcha" ? "captcha" : "error");
    } catch {
      setStatus("error");
    }
    // That token is spent, so a retry needs a new one.
    setCaptchaKey((k) => k + 1);
  };

  /* ---------- Success state replaces the form ---------- */
  if (status === "success") {
    return (
      <div
        role="status"
        className="grid place-items-center rounded-2xl border border-line bg-canvas px-6 py-16 text-center"
      >
        <span className="grid size-12 place-items-center rounded-full bg-raised text-fg">
          <Check size={20} strokeWidth={1.5} />
        </span>
        <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-fg">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-[24px] text-fg-2">
          Thanks for reaching out. We&apos;ll reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`mt-8 ${btnSecondary}`}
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

        <Field id="phone" label="Phone number" error={errors.phone?.message}>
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

        <Field
          id="website"
          label="Website link"
          hint="Optional"
          error={errors.website?.message}
        >
          <input
            id="website"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={400}
            placeholder="company.com"
            aria-invalid={!!errors.website}
            aria-describedby={errors.website ? "website-error" : undefined}
            className={inputBase}
            {...register("website")}
          />
        </Field>

        {/* Service chips (radio group) */}
        <fieldset className="sm:col-span-2">
          <legend className={`mb-3 ${fieldLabel}`}>
            I need help with
          </legend>
          <div className="flex flex-wrap gap-2">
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
                    "inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-fg-2 transition-colors duration-150 hover:border-fg/20 hover:text-fg " +
                    "peer-checked:border-fg peer-checked:bg-fg peer-checked:text-canvas " +
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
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
              className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={16} strokeWidth={1.5} /> {errors.service.message}
            </p>
          )}
        </fieldset>

        <Field
          id="message"
          label="Tell us about the project"
          error={errors.message?.message}
          full
          hint={`${messageLength} / ${MAX_MESSAGE}`}
        >
          <textarea
            id="message"
            rows={5}
            maxLength={MAX_MESSAGE}
            placeholder="What are you working towards?"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputBase} min-h-36 resize-y`}
            {...register("message")}
          />
        </Field>

        <div className="sm:col-span-2">
          <Turnstile
            key={captchaKey}
            action="contact"
            onToken={onCaptchaToken}
          />
          {errors.captchaToken && (
            <p
              role="alert"
              className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={16} strokeWidth={1.5} /> {errors.captchaToken.message}
            </p>
          )}
        </div>
      </div>

      {status === "captcha" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[10px] border border-red-500/30 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
          <span>
            The security check expired. Please complete it again and resend your
            message.
          </span>
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[10px] border border-red-500/30 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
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
        <p className="max-w-xs text-sm leading-[20px] text-fg-3">
          We only use your details to reply to this enquiry.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${btnPrimary} justify-center disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} strokeWidth={1.5} className="animate-spin" /> Sending
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight size={16} strokeWidth={1.75} />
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
          className={fieldLabel}
        >
          {label}
        </label>
        {hint && !error && (
          <span className="font-mono text-xs tabular-nums text-fg-3">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
        >
          <AlertCircle size={16} strokeWidth={1.5} /> {error}
        </p>
      )}
    </div>
  );
}