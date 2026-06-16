import React from 'react';
import Link from 'next/link';
import otherData from "@/data/others.json";

export default function PrivacyPage() {
  return (
    <div className="py-16 bg-[#0b0f19]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-blue-500 hover:text-blue-400 mb-8 transition-colors"
        >
          <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </Link>

        <div className="border-b border-slate-800 pb-8 mb-8">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
            Compliance & legal
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-2 leading-tight">
            Data Privacy & DPDP Consent Policy
          </h1>
          <p className="mt-4 text-sm text-slate-400">
            Last Updated: June 16, 2026 | Effective Date of compliance under India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
          </p>
        </div>

        <div className="space-y-8 text-slate-300 leading-relaxed text-sm">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. Scope and Applicability</h2>
            <p>
              This Privacy Policy explains how <strong>{otherData.agencyName}</strong> collects, processes, and protects personal data (&ldquo;Data&rdquo;) of Data Principals in connection with our B2B consultation requests and digital communication channels. We act as a Data Fiduciary under the tenets of the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> of India.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. What Data We Collect & The Specific Purpose</h2>
            <p>
              Under the DPDP Act, we only collect personal data for specified, lawful, and concrete business purposes based on your explicit consent:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 text-slate-400">
              <li><strong>Contact Name:</strong> Used to personalize communication and identify corporate requests.</li>
              <li><strong>Company Email:</strong> Used to send technical consultations, proposals, and responses.</li>
              <li><strong>Project Requirements/Details:</strong> Processed to assess technical workloads (e.g. migration, compliance) and allocate architectural engineering resources.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Consent & Right of Erasure/Withdrawal</h2>
            <p>
              By submitting our B2B consultation form, you provide clear, specific, unconditional, and unambiguous consent for {otherData.agencyName} to process your submitted fields for consultation purposes.
            </p>
            <p>
              As a Data Principal under Section 6 of the DPDP Act, you have the absolute right to:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 text-slate-400">
              <li>Withdraw your consent at any time.</li>
              <li>Request correction, completion, or updating of your personal data.</li>
              <li>Request erasure of your data when the purpose of collection is satisfied (unless storage is mandated by law).</li>
            </ul>
            <p>
              To exercise these rights, email us at <span className="text-blue-400 font-semibold">{otherData.contactEmail}</span>.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. Technical Security & XSS Protection</h2>
            <p>
              We maintain reasonable security safeguards to prevent personal data breaches:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 text-slate-400">
              <li>All web entry points are validated via strict Zod schemas on compilation layers.</li>
              <li>Input fields undergo proactive XSS (Cross-Site Scripting) sanitization to strip script payloads, tags, and inline handlers.</li>
              <li>Telemetry and endpoint links are encrypted in transit via SSL/TLS tunnels.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Grievance Redressal & Contact Info</h2>
            <p>
              In accordance with Section 13 of the DPDP Act, we have appointed a Grievance Officer. If you have any compliance questions or complaints:
            </p>
            <div className="bg-[#111726] border border-slate-800 rounded-lg p-6 space-y-2 mt-4 text-slate-400">
              <div><strong className="text-white">Designated Officer:</strong> Grievance Redressal Officer, Compliance Dept.</div>
              <div><strong className="text-white">Email:</strong> {otherData.contactEmail}</div>
              <div><strong className="text-white">Office Address:</strong> {otherData.address}</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
