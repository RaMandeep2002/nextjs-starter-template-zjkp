"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, FileText, Info, Upload } from "lucide-react";
import { btnPrimary, fieldLabel, inputBase } from "./home-ui";

/* DESIGN PREVIEW of the job application form.
   Same fields, labels, options and required flags as the Zoho Creator
   "Job_Application" form embedded below it, laid out in the site's own style.
   It does not submit anywhere yet: wiring it up means posting these values
   to Zoho Creator (or an API route) instead of the iframe. */

const roles = [
  "Zoho Developer",
  "Business Development Specialist",
  "AI Engineer",
];

const zohoProducts = [
  "Zoho CRM",
  "Zoho SalesIQ",
  "Zoho Campaigns",
  "Zoho Social",
  "Zoho Forms",
  "Zoho Marketing Automation",
  "Zoho Survey",
  "Zoho Sites",
  "Zoho Backstage",
  "Zoho PageSense",
  "Zoho LandingPage",
  "Zoho Thrive",
  "Zoho Books",
  "Zoho Invoice",
  "Zoho Expense",
  "Zoho Payroll",
  "Zoho Inventory",
  "Zoho Checkout",
  "Zoho Subscriptions",
  "Zoho Mail",
  "Zoho MCP",
  "Zoho QEngine",
  "Zoho Cliq",
  "Zoho Connect",
  "Zoho WorkDrive",
  "Zoho Meeting",
  "Zoho Projects",
  "Zoho Sprints",
  "Zoho Office Suite",
  "Zoho Notebook",
  "Zoho Desk",
  "Zoho ServiceDesk Plus",
  "Zoho Assist",
  "Zoho Vault",
  "Zoho Directory",
  "Zoho Site24x7",
  "Zoho Log360 Cloud",
  "Zoho People",
  "Zoho Recruit",
  "Zoho Shifts",
  "Zoho Creator",
  "Zoho Analytics",
  "Zoho Flow",
  "Zoho DataPrep",
  "Zoho Catalyst",
  "Zoho Orchestly",
  "Deluge Scripting",
  "3rd Party API integration",
  "Widgets",
  "Extensions",
  "Client Script",
];

const states = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (National Capital Territory of Delhi)",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const languages = ["Hindi", "English", "Other"];

const pill =
  "inline-flex items-center rounded-full border border-line text-sm font-medium text-fg-2 transition-colors duration-150 hover:border-fg/20 hover:text-fg " +
  "peer-checked:border-fg peer-checked:bg-fg peer-checked:text-canvas " +
  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand";

export function CareerFormPreview() {
  const [working, setWorking] = useState("");
  const [zohoKnowledge, setZohoKnowledge] = useState("");
  const [servingNotice, setServingNotice] = useState("");
  const [resume, setResume] = useState<string>("");
  const [tried, setTried] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    // Preview only: never sends.
    e.preventDefault();
    setTried(true);
  }

  return (
    <div className="mx-auto mt-12 max-w-[960px] overflow-hidden rounded-3xl border border-line bg-sheet lg:mt-16">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-line px-6 py-6 sm:flex-row sm:items-start sm:justify-between sm:px-10 sm:py-8">
        <div>
          <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg">
            Job application
          </h3>
          <p className="mt-2 max-w-lg text-[15px] leading-[24px] text-fg-2">
            Five short sections, about five minutes. Keep your resume and
            LinkedIn link handy. Fields marked{" "}
            <span className="text-red-600 dark:text-red-400">*</span> are
            required.
          </p>
        </div>
        <span className="inline-flex h-8 shrink-0 items-center gap-1.5 self-start rounded-full bg-amber-300 px-3 text-[13px] font-medium text-neutral-900">
          <Info size={14} strokeWidth={1.75} aria-hidden="true" />
          Design preview
        </span>
      </div>

      <form onSubmit={onSubmit} noValidate>
        {/* 01 ROLE */}
        <Section
          n={1}
          title="The role"
          text="Pick the position you're applying for."
        >
          <fieldset className="sm:col-span-2">
            <legend className={`mb-3 ${fieldLabel}`}>
              Applying for <Req />
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {roles.map((r) => (
                <label key={r} className="cursor-pointer">
                  <input
                    type="radio"
                    name="applying_for"
                    value={r}
                    className="peer sr-only"
                  />
                  <span
                    className={
                      "flex h-full min-h-20 items-end rounded-2xl border border-line bg-canvas p-4 text-[15px] font-medium leading-snug text-fg transition-colors duration-150 hover:border-fg/20 " +
                      "peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white " +
                      "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
                    }
                  >
                    {r}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </Section>

        {/* 02 ABOUT YOU */}
        <Section n={2} title="About you" text="How we can reach you.">
          <Field label="First name" required>
            {(id) => (
              <input id={id} autoComplete="given-name" className={inputBase} />
            )}
          </Field>
          <Field label="Last name" required>
            {(id) => (
              <input id={id} autoComplete="family-name" className={inputBase} />
            )}
          </Field>
          <Field label="Email" required>
            {(id) => (
              <input
                id={id}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputBase}
              />
            )}
          </Field>
          <Field label="Mobile" required>
            {(id) => (
              <Affix prefix="+91">
                <input
                  id={id}
                  type="tel"
                  autoComplete="tel-national"
                  className={`${inputBase} pl-14`}
                />
              </Affix>
            )}
          </Field>
          <Field label="City" required>
            {(id) => (
              <input
                id={id}
                autoComplete="address-level2"
                className={inputBase}
              />
            )}
          </Field>
          <Field label="State" required>
            {(id) => (
              <select
                id={id}
                defaultValue=""
                className={`${inputBase} appearance-none`}
              >
                <option value="" disabled>
                  Select a state
                </option>
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}
          </Field>
          <Field label="LinkedIn profile link" required full>
            {(id) => (
              <input
                id={id}
                type="url"
                placeholder="https://linkedin.com/in/…"
                className={inputBase}
              />
            )}
          </Field>
        </Section>

        {/* 03 EXPERIENCE */}
        <Section
          n={3}
          title="Experience"
          text="Where you are now and what you've worked with."
        >
          <Choice
            label="Currently working"
            required
            name="currently_working"
            value={working}
            onChange={setWorking}
          />
          {working === "Yes" ? (
            <Field label="Company name">
              {(id) => (
                <input
                  id={id}
                  autoComplete="organization"
                  className={inputBase}
                />
              )}
            </Field>
          ) : (
            <Field label="Last company name">
              {(id) => <input id={id} className={inputBase} />}
            </Field>
          )}
          <Field label="Overall experience" required>
            {(id) => (
              <Affix suffix="years">
                <input
                  id={id}
                  type="number"
                  min={0}
                  step={0.5}
                  className={`${inputBase} pr-16`}
                />
              </Affix>
            )}
          </Field>
          <Field label="Experience in IT sales">
            {(id) => (
              <Affix suffix="years">
                <input
                  id={id}
                  type="number"
                  min={0}
                  step={0.5}
                  className={`${inputBase} pr-16`}
                />
              </Affix>
            )}
          </Field>
          <Choice
            label="Zoho knowledge"
            name="zoho_knowledge"
            value={zohoKnowledge}
            onChange={setZohoKnowledge}
          />
          {zohoKnowledge === "Yes" && (
            <>
              <Field label="Zoho experience">
                {(id) => (
                  <Affix suffix="years">
                    <input
                      id={id}
                      type="number"
                      min={0}
                      step={0.5}
                      className={`${inputBase} pr-16`}
                    />
                  </Affix>
                )}
              </Field>
              <fieldset className="sm:col-span-2">
                <legend className={`mb-3 ${fieldLabel}`}>
                  Zoho products you&apos;ve worked with
                </legend>
                <div className="flex max-h-64 flex-wrap gap-2 overflow-y-auto rounded-2xl border border-line bg-canvas p-3">
                  {zohoProducts.map((p) => (
                    <label key={p} className="cursor-pointer">
                      <input
                        type="checkbox"
                        name="zoho_products"
                        value={p}
                        className="peer sr-only"
                      />
                      <span className={`${pill} h-8 px-3`}>{p}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}
          <Field label="Other skills" full>
            {(id) => (
              <textarea id={id} rows={3} className={`${inputBase} resize-y`} />
            )}
          </Field>
        </Section>

        {/* 04 AVAILABILITY AND PAY */}
        <Section
          n={4}
          title="Notice and pay"
          text="When you could start and what you expect."
        >
          <Choice label="Immediate joining" required name="immediate_joining" />
          <Field label="Notice period" required>
            {(id) => (
              <Affix suffix="days">
                <input
                  id={id}
                  type="number"
                  min={0}
                  className={`${inputBase} pr-14`}
                />
              </Affix>
            )}
          </Field>
          <Choice
            label="Currently serving notice period"
            name="serving_notice"
            value={servingNotice}
            onChange={setServingNotice}
          />
          {servingNotice === "Yes" ? (
            <Field label="Days left in notice period">
              {(id) => (
                <Affix suffix="days">
                  <input
                    id={id}
                    type="number"
                    min={0}
                    className={`${inputBase} pr-14`}
                  />
                </Affix>
              )}
            </Field>
          ) : (
            <div className="hidden sm:block" />
          )}
          <Choice label="Willing to relocate" required name="relocate" />
          <div className="hidden sm:block" />
          <Field
            label="Current annual CTC"
            required
            hint="Full figure, e.g. 2,00,000"
          >
            {(id) => (
              <Affix prefix="₹">
                <input
                  id={id}
                  inputMode="numeric"
                  className={`${inputBase} pl-9`}
                />
              </Affix>
            )}
          </Field>
          <Field label="Expected CTC" required>
            {(id) => (
              <Affix prefix="₹">
                <input
                  id={id}
                  inputMode="numeric"
                  className={`${inputBase} pl-9`}
                />
              </Affix>
            )}
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className={`mb-1 ${fieldLabel}`}>
              Languages <Req />
            </legend>
            <p className="mb-3 text-sm text-fg-3">
              Select in order of fluency.
            </p>
            <div className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <label key={l} className="cursor-pointer">
                  <input
                    type="checkbox"
                    name="language"
                    value={l}
                    className="peer sr-only"
                  />
                  <span className={`${pill} h-10 px-4`}>{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </Section>

        {/* 05 RESUME AND INTERVIEW */}
        <Section
          n={5}
          title="Resume and interview"
          text="Your resume and three times that suit you."
          last
        >
          <div className="sm:col-span-2">
            <p className={`mb-2 ${fieldLabel}`}>
              Resume <Req />
            </p>
            <label className="group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-fg/20 bg-canvas px-6 py-10 text-center transition-colors duration-150 hover:border-brand hover:bg-brand/[0.04] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => setResume(e.target.files?.[0]?.name ?? "")}
              />
              <span className="grid size-12 place-items-center rounded-full bg-raised text-fg transition-colors duration-150 group-hover:bg-brand group-hover:text-white">
                {resume ? (
                  <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Upload size={20} strokeWidth={1.5} aria-hidden="true" />
                )}
              </span>
              <span className="text-[15px] font-medium text-fg">
                {resume || "Drop your resume here, or browse"}
              </span>
              <span className="text-sm text-fg-3">PDF or Word</span>
            </label>
          </div>
          <Field label="Interview availability 1" required>
            {(id) => (
              <input id={id} type="datetime-local" className={inputBase} />
            )}
          </Field>
          <Field label="Interview availability 2" required>
            {(id) => (
              <input id={id} type="datetime-local" className={inputBase} />
            )}
          </Field>
          <Field label="Interview availability 3">
            {(id) => (
              <input id={id} type="datetime-local" className={inputBase} />
            )}
          </Field>
          <div className="hidden sm:block" />
          <Field label="Additional info" full hint="Optional">
            {(id) => (
              <textarea
                id={id}
                rows={4}
                placeholder="Anything else relevant, like other available time slots"
                className={`${inputBase} resize-y`}
              />
            )}
          </Field>
        </Section>

        {/* Footer */}
        <div className="flex flex-col gap-4 border-t border-line bg-canvas px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p
            className="max-w-sm text-sm leading-[20px] text-fg-3"
            role="status"
          >
            {tried
              ? "This is a design preview, so nothing was sent. Please use the application form below."
              : "We read every application and reply if there's a potential fit."}
          </p>
          <button type="submit" className={`${btnPrimary} justify-center`}>
            Send application
            <ArrowRight size={16} strokeWidth={1.75} />
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- Pieces ---------------- */

function Req() {
  return (
    <span aria-hidden="true" className="text-red-600 dark:text-red-400">
      *
    </span>
  );
}

/** A numbered step: title and hint on the left, fields on the right. */
function Section({
  n,
  title,
  text,
  last = false,
  children,
}: {
  n: number;
  title: string;
  text: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`grid gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[200px_1fr] lg:gap-12 ${
        last ? "" : "border-b border-line"
      }`}
    >
      <div>
        <span className="font-mono text-sm tabular-nums text-fg-3">
          {String(n).padStart(2, "0")} / 05
        </span>
        <h4 className="mt-3 text-lg font-medium tracking-[-0.01em] text-fg">
          {title}
        </h4>
        <p className="mt-1 text-sm leading-[20px] text-fg-3">{text}</p>
      </div>
      <div className="grid content-start gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({
  label,
  required = false,
  full = false,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  full?: boolean;
  hint?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={fieldLabel}>
          {label} {required && <Req />}
        </label>
        {hint && <span className="text-xs text-fg-3">{hint}</span>}
      </div>
      {children(id)}
    </div>
  );
}

/** Yes / No as a two-option segmented control. */
function Choice({
  label,
  name,
  required = false,
  value,
  onChange,
}: {
  label: string;
  name: string;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className={`mb-2 ${fieldLabel}`}>
        {label} {required && <Req />}
      </legend>
      <div className="grid grid-cols-2 gap-1 rounded-[12px] border border-line bg-canvas p-1">
        {["Yes", "No"].map((o) => (
          <label key={o} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === undefined ? undefined : value === o}
              onChange={() => onChange?.(o)}
              className="peer sr-only"
            />
            <span className="flex h-10 items-center justify-center rounded-[9px] text-sm font-medium text-fg-2 transition-colors duration-150 hover:text-fg peer-checked:bg-fg peer-checked:text-canvas peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-brand">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Puts a fixed prefix (₹, +91) or suffix (years, days) inside an input. */
function Affix({
  prefix,
  suffix,
  children,
}: {
  prefix?: string;
  suffix?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {prefix && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[15px] text-fg-3"
        >
          {prefix}
        </span>
      )}
      {children}
      {suffix && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-fg-3"
        >
          {suffix}
        </span>
      )}
    </div>
  );
}
