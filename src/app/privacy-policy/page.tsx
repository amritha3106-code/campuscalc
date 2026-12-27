import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for CampusCalc. All academic data stays in your browser's localStorage.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1. Local-First Data Storage
          </h2>
          <p className="mt-1.5">
            CampusCalc does not require accounts, emails, or logins. Subjects, grades,
            semester history, attendance counts, and theme preferences are stored solely
            in your browser&rsquo;s <code>localStorage</code>. We do not collect, transmit,
            or store your academic records on any backend server.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            2. Shareable Semester Card Links
          </h2>
          <p className="mt-1.5">
            When you click &ldquo;Share Link&rdquo; in the Semester Card Studio, the
            values you chose to include are encoded directly into the URL query string.
            You may uncheck &ldquo;Show on card&rdquo; to keep cards anonymous.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            3. Advertising &amp; Cookies
          </h2>
          <p className="mt-1.5">
            To support free hosting and maintenance, CampusCalc may serve third-party
            advertisements (such as Google AdSense). Third-party vendors, including
            Google, may use cookies to serve ads based on a user&rsquo;s prior visits to
            this or other websites. Users may opt out of personalized advertising by
            visiting Google Ad Settings.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4. Affiliate Links
          </h2>
          <p className="mt-1.5">
            Some outbound links to laptops, online courses, or exam-prep resources may be
            affiliate links. If you make a purchase through those links, we may earn a
            small commission at no additional cost to you.
          </p>
        </section>
      </div>
    </div>
  );
}
