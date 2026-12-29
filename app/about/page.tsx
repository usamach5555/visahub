import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "VisaProcessInfo is a free, independent visa information site launched in 2026, focused on Gulf visa rules. How we research and source guides, what we do not do, and how to report an error.",
  alternates: { canonical: `${SITE_URL}/about` },
};

const PRINCIPLES = [
  {
    title: "Official and reputable sources first",
    body: "Each guide ends with a source list: the government portal where one exists (ICP, GDRFA, MOFA, Absher, MOI and similar), then established news and legal sources such as Gulf News, Khaleej Times, Saudi Gazette and Deloitte. The official page is always the final word.",
  },
  {
    title: "Conflicts are shown, not hidden",
    body: "Visa fees, grace periods and fine caps are often reported differently by different sources. When they disagree we print both figures, say who reported each, and mark which one we could not confirm.",
  },
  {
    title: "Every guide carries a check date",
    body: "Guides show a last-verified date. Rules change, so treat an old date as a reason to check the official source again.",
  },
  {
    title: "No invented numbers",
    body: "Where we could not confirm a fee or rule, we say so and link to the authority instead of printing a guess. Figures from agencies or secondary sites are labelled as such.",
  },
  {
    title: "Independent",
    body: "We are not a visa agency, law firm or government body. We do not process visas, take agency sponsorships, sell placements or publish reviews written by invented people. Nothing here is legal advice.",
  },
  {
    title: "Corrections welcome",
    body: "If something is out of date, email contact@visaprocessinfo.com with the guide link and, if you have it, the official source. We check it and update the page.",
  },
];

const FOCUS = [
  { label: "Gulf overstay fines and status checks", href: "/gulf-visas" },
  { label: "Saudi, UAE, Qatar, Kuwait and Oman visa updates", href: "/gulf-visas" },
  { label: "Guides for Pakistani expats and travellers", href: "/guides" },
  { label: "Free tools, including the Gulf overstay fine calculator", href: "/tools/gulf-overstay-fine-calculator" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">About VisaProcessInfo</h1>
          <p className="text-lg text-white/90">
            A free, independent guide to visa and immigration processes — written to help you understand the steps and
            find the right official page.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-14 space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-4">What this site is</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            VisaProcessInfo launched in 2026 as a free, independent information site. Our current priority is practical,
            checked guides on Gulf visa rules that affect expats and travellers: overstay fines, visa status checks, exit
            and re-entry, iqama renewal, family visas and the latest rule changes in Saudi Arabia, the UAE, Qatar, Kuwait and
            Oman, with a particular eye on questions Pakistani residents and visitors ask.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            We also keep country overview pages for many other destinations, and free tools such as a document checklist and a
            processing-time estimator. Overview pages are shorter than the guides and point you to the official authority.
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 mt-4">
            {FOCUS.map((f) => (
              <li key={f.label}>
                <Link href={f.href} className="block rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-primary-800 hover:border-primary-300">
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-4">How a guide gets written</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li>We pick a question people actually ask, for example how much an overstay fine is or how to check visa status.</li>
            <li>We collect the official statement first, then reports from news and legal sources published around the same time.</li>
            <li>We compare the figures. Where they differ, we show the difference and name the sources.</li>
            <li>We write the guide in plain language with the steps, a table where it helps, and a source list.</li>
            <li>We set a last-verified date and revisit the guide when a rule changes or a reader reports a problem.</li>
          </ol>
          <p className="text-gray-700 mt-4">
            Our editorial team publishes under the site name. We would rather you judge us by the sources we cite than by
            credentials we cannot prove to you here. See the <Link href="/editorial-policy" className="text-primary-700 underline">editorial policy</Link> for the full standards.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-6">Our standards</h2>
          <ul className="space-y-5">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-700 shrink-0 mt-1" aria-hidden />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-amber-900 mb-2">Important</h2>
          <p className="text-amber-900 text-sm leading-relaxed">
            Visa decisions are made only by the relevant government. Always confirm requirements, fees and timelines on the
            official website before you apply or pay anything. For complex cases, speak to a registered immigration adviser
            or lawyer in the destination country.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-4">Contact and corrections</h2>
          <p className="text-gray-700 leading-relaxed">
            Found an error or an outdated fee? Email contact@visaprocessinfo.com or use the <Link href="/contact" className="text-primary-700 underline">contact page</Link>,
            and include the link to the official source if you have it.
          </p>
        </section>
      </div>
    </>
  );
}
