import type { Metadata } from "next";

export const metadata: Metadata = {
  // The root layout's template appends the site name.
  title: "Privacy Policy",
  description:
    "Learn how SRG Digi World collects, uses, discloses, and protects your personal information.",
};

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    intro:
      "We may collect various types of information from you when you visit our website or use our services:",
    items: [
      {
        label: "Personal Information",
        body: "This includes information that can personally identify you, such as your name, email address, postal address, phone number, or any other information you provide voluntarily when interacting with our website or services.",
      },
      {
        label: "Non-Personal Information",
        body: "We may collect non-personal information about you that does not directly identify you. This may include demographic information, IP addresses, browser type, device information, and other anonymous data.",
      },
      {
        label: "Cookies and Tracking Technologies",
        body: "We use cookies, web beacons, and similar tracking technologies to enhance your experience on our website. These technologies collect information about your browsing activities and help us analyse trends, administer the site, track users' movements around the site, and gather demographic information.",
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    intro:
      "We may use the information we collect from you for the following purposes:",
    items: [
      {
        label: "Provide and Improve Our Services",
        body: "We use your information to deliver and improve the services we offer. This includes personalising your experience, responding to your enquiries, processing transactions, and providing customer support.",
      },
      {
        label: "Communicate with You",
        body: "We may use your email address or other contact information to send you updates, newsletters, promotional materials, or other communications related to our products and services. You have the option to opt-out of receiving such communications at any time.",
      },
      {
        label: "Analyse and Aggregate Data",
        body: "We may use your information to analyse trends, track user behaviour, and gather demographic information for research and statistical purposes. This helps us understand and improve our website and services.",
      },
      {
        label: "Legal Compliance",
        body: "We may use and disclose your information to comply with applicable laws, regulations, legal processes, or enforceable governmental requests.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas dark:bg-[#111c2e]">
      {/* Header */}
      <section className="border-b border-slate-200 bg-slate-50 mt-30">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
            Legal
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            How SRG Digi World collects, uses, discloses, and protects your
            information.
          </p>
          <p className="mt-6 text-sm text-slate-500">
            Last updated: <time dateTime="2026-10-23">October 23, 2026</time>
          </p>
        </div>
      </section>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
        {/* Intro */}
        <p className="text-lg leading-relaxed text-slate-700">
          At SRG Digi World, we value the privacy of our users and are committed
          to protecting their personal information. This Privacy Policy explains
          how we collect, use, disclose, and protect the information we gather
          from users of our website and services.
        </p>

        {/* Numbered sections */}
        {sections.map((section) => (
          <section key={section.id} className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              {section.title}
            </h2>
            <p className="mt-3 text-slate-700">{section.intro}</p>

            <ul className="mt-6 space-y-5">
              {section.items.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                  />
                  <p className="text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-950">
                      {item.label}:
                    </span>{" "}
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* How We Protect Your Information */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            How We Protect Your Information
          </h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            We take reasonable measures to protect the information we collect
            from unauthorised access, disclosure, alteration, or destruction. We
            employ industry-standard security practices and procedures to
            safeguard your data.
          </p>
        </section>

        {/* Information Sharing and Disclosure */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Information Sharing and Disclosure
          </h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            We do not sell, trade, or rent your personal information to third
            parties for their marketing purposes. However, we may share your
            information with trusted third-party service providers who assist us
            in operating our website, conducting our business, or servicing you.
            These third parties are contractually obligated to keep your
            information confidential and use it only for the purposes we specify.
          </p>
          <p className="mt-3 text-slate-700 leading-relaxed">
            We may also disclose your information in the following circumstances:
          </p>
          <ul className="mt-6 space-y-5">
            {[
              {
                label: "Compliance with Laws",
                body: "We may share your information when we believe it is necessary to comply with applicable laws, regulations, legal processes, or enforceable governmental requests.",
              },
              {
                label: "Business Transfers",
                body: "In the event of a merger, acquisition, or sale of our assets, your information may be transferred to the acquiring entity or successor.",
              },
              {
                label: "With Your Consent",
                body: "We may share your information with third parties if you have given us consent to do so.",
              },
            ].map((item) => (
              <li key={item.label} className="flex gap-4">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                />
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-950">
                    {item.label}:
                  </span>{" "}
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Third-Party Links */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Third-Party Links
          </h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Our website may contain links to third-party websites or services
            that are not operated or controlled by us. Please note that this
            Privacy Policy does not apply to those third-party websites or
            services. We encourage you to review the privacy policies of any
            third-party sites or services before providing them with your
            personal information.
          </p>
        </section>

        {/* Children's Privacy */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Children&rsquo;s Privacy
          </h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Our website and services are not intended for use by individuals
            under the age of 16. We do not knowingly collect personal
            information from children under 16. If we become aware that we have
            collected personal information from a child under the age of 16, we
            will take steps to delete it promptly.
          </p>
        </section>

        {/* Contact note */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-950">
            Questions about this policy?
          </h2>
          <p className="mt-2 text-slate-700">
            If you have any questions about this Privacy Policy or how we handle
            your information, please contact us at{" "}
            <a
              href="mailto:privacy@srgdigiworld.com"
              className="font-semibold text-blue-600 underline-offset-4 hover:underline"
            >
              privacy@srgdigiworld.com
            </a>
            .
          </p>
        </div>
      </article>
    </div>
  );
}