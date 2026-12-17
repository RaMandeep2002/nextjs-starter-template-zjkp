"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// zod/mini: same validation, a fraction of the client bundle of full "zod".
// (The API route keeps full zod: it runs on the server.)
import * as z from "zod/mini";
import Link from "@/components/ui/Link";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { Turnstile } from "@/components/ui/Turnstile";
import { siteConfig } from "@/data/site-config";
import { readAttribution } from "@/lib/attribution";
import { isInternationalPhone, phoneHint } from "@/lib/phone";
import { isWebsite } from "@/lib/website";
import { btnPrimary, btnSecondary, fieldLabel, focusRing, inputBase } from "./home-ui";

/* Where enquiries are sent. The default build has its own /api/contact route;
   the static build (npm run build:static) has no server, so it posts to the
   Catalyst function set in NEXT_PUBLIC_CONTACT_URL at build time. */
const CONTACT_URL = process.env.NEXT_PUBLIC_CONTACT_URL || "/api/contact";

/* Longest wait for an answer before showing an error. The server allows
   Zoho CRM 10s, plus the captcha check; past this the connection is stuck. */
const SUBMIT_TIMEOUT_MS = 25_000;

const services = [
  "Zoho",
  "Salesforce",
  "Custom software",
  "Business automation",
  "AI-powered solutions",
  "Website development",
  "Something else",
] as const;

/* Older links still say ?service=Custom development */
const serviceAliases: Record<string, (typeof services)[number]> = {
  "custom development": "Custom software",
  "custom software development": "Custom software",
  automation: "Business automation",
  ai: "AI-powered solutions",
};

/* Limits match the API route */
const MAX_MESSAGE = 2000;

const schema = z.object({
  name: z.string().check(
    z.trim(),
    z.minLength(2, "Please enter your name"),
    z.maxLength(400, "Please use a shorter name"),
  ),
  email: z.email("Please enter a valid email address, like jane@company.com"),
  phone: z.string().check(
    z.trim(),
    z.minLength(1, "Please enter your phone number"),
    z.refine(isInternationalPhone, phoneHint),
  ),
  website: z.string().check(
    z.trim(),
    z.minLength(1, "Please enter your company website"),
    z.maxLength(200, "Please use a shorter address"),
    z.refine(isWebsite, "Please enter a website address, like acme.com"),
  ),
  service: z.string().check(z.minLength(1, "Please choose a service")),
  message: z.string().check(
    z.trim(),
    z.minLength(10, "Tell us a little more about your project"),
    z.maxLength(MAX_MESSAGE, `Please keep it under ${MAX_MESSAGE} characters`),
  ),
  captchaToken: z.string().check(z.minLength(1, "Please complete the security check")),
  consent: z
    .boolean()
    .check(z.refine((v) => v === true, "Please agree so we can reply to your enquiry")),
});
type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "offline" | "captcha"
  >("idle");
  const alertRef = useRef<HTMLDivElement>(null);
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
    defaultValues: { service: "", captchaToken: "", consent: false },
  });

  // Preselect the service from the link, e.g. /contact?service=Zoho
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search)
      .get("service")
      ?.toLowerCase();
    if (!wanted) return;
    const match =
      services.find((s) => s.toLowerCase() === wanted) ?? serviceAliases[wanted];
    if (match) setValue("service", match);
  }, [setValue]);

  const onCaptchaToken = useCallback(
    (token: string) =>
      // Only re-validate on a pass, so it clears the error but never raises one.
      setValue("captchaToken", token, { shouldValidate: token !== "" }),
    [setValue],
  );

  const messageLength = watch("message")?.length ?? 0;

  // Bring a failed send into view: the form is long and the banner may be off-screen.
  useEffect(() => {
    if (status === "error" || status === "offline" || status === "captcha")
      alertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    try {
      const response = await fetch(CONTACT_URL, {
        method: "POST",
        /* Cross-site (the Catalyst function): sent as text/plain, a "simple"
           request, so the browser skips the CORS preflight that Catalyst's
           gateway answers without CORS headers. The body is JSON either way. */
        headers: {
          "Content-Type": CONTACT_URL.startsWith("/")
            ? "application/json"
            : "text/plain;charset=UTF-8",
        },
        body: JSON.stringify({ ...data, attribution: readAttribution() }),
        signal: AbortSignal.timeout(SUBMIT_TIMEOUT_MS),
      });
      if (response.ok) {
        setStatus("success");
        reset();
        return;
      }
      const body = await response.json().catch(() => null);
      setStatus(body?.code === "captcha" ? "captcha" : "error");
    } catch {
      // fetch only throws when no answer came back: offline, dropped or timed out.
      setStatus(navigator.onLine ? "error" : "offline");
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
          Enquiry received
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-[24px] text-fg-2">
          Thank you. Our team will review your enquiry and get in touch to
          understand how we can help. A copy is on its way to your inbox.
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
        <Field id="name" label="Full name" error={errors.name?.message}>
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

        <Field id="email" label="Business email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="jane@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputBase}
            {...register("email")}
          />
        </Field>

        <Field
          id="phone"
          label="Phone number"
          hint="With country code"
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputBase}
            {...register("phone")}
          />
        </Field>

        <Field id="website" label="Company website" error={errors.website?.message}>
          <input
            id="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={200}
            placeholder="acme.com"
            aria-invalid={!!errors.website}
            aria-describedby={errors.website ? "website-error" : undefined}
            className={inputBase}
            {...register("website")}
          />
        </Field>

        {/* Service chips (radio group) */}
        <fieldset className="sm:col-span-2">
          <legend className={`mb-3 ${fieldLabel}`}>
            Service of interest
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
                    "peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-checked:hover:bg-brand-hover " +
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
          label="Brief description of your requirements"
          error={errors.message?.message}
          full
          hint={`${messageLength} / ${MAX_MESSAGE}`}
        >
          <textarea
            id="message"
            rows={5}
            maxLength={MAX_MESSAGE}
            placeholder="What would you like to improve, and what are you using today?"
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

      {(status === "captcha" || status === "error" || status === "offline") && (
        <div
          ref={alertRef}
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[10px] border border-red-500/30 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
          <span>
            {status === "captcha" ? (
              <>
                The security check expired. Please complete it again and resend
                your message.
              </>
            ) : (
              <>
                {status === "offline"
                  ? "You appear to be offline, so your message wasn't sent."
                  : "We couldn't send your message."}{" "}
                Your details are still here: complete the security check and try
                again, or email us at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`rounded font-medium underline underline-offset-2 ${focusRing}`}
                >
                  {siteConfig.email}
                </a>
                .
              </>
            )}
          </span>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Consent: required, and checked again by the server. */}
        <div className="max-w-sm">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              type="checkbox"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className={`mt-0.5 size-4 shrink-0 cursor-pointer rounded accent-brand ${focusRing}`}
              {...register("consent")}
            />
            <label
              htmlFor="consent"
              className="cursor-pointer text-sm leading-[20px] text-fg-2"
            >
              I agree to SRG Digi World using these details to respond to my
              enquiry, as described in the{" "}
              <Link
                href="/privacy-policy"
                className={`rounded text-fg underline decoration-fg/20 underline-offset-2 transition-colors hover:decoration-fg ${focusRing}`}
              >
                Privacy Policy
              </Link>
              .
            </label>
          </div>
          {errors.consent && (
            <p
              id="consent-error"
              role="alert"
              className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={16} strokeWidth={1.5} /> {errors.consent.message}
            </p>
          )}
        </div>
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