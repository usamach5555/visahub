import type { Metadata } from "next";
import Link from "next/link";
import { fitTitle, fitDescription } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/jsonld";
import OverstayFineCalculator from "@/components/OverstayFineCalculator";

const URL = "https://visaprocessinfo.com/tools/gulf-overstay-fine-calculator";

export const metadata: Metadata = {
  title: { absolute: fitTitle("Gulf Visa Overstay Fine Calculator: UAE, Qatar, Kuwait, Oman | VisaProcessInfo") },
  description: fitDescription(
    "Estimate an overstay fine for UAE, Qatar, Kuwait and Oman using reported daily rates and caps. Enter your dates, see the estimate and the sources behind each rate."
  ),
  alternates: { canonical: URL },
};

const faqs = [
  {
    question: "How is the overstay fine calculated?",
    answer:
      "The calculator counts calendar days between your last permitted day of stay and the day you leave or pay, then applies the daily rate reported for that country and visa type. The reported rates are AED 50 per day in the UAE, QAR 200 per day in Qatar (reported cap QAR 12,000), KD 10 per day for a Kuwait visit visa (maximum KD 2,000) and OMR 10 per day in Oman after the first 24 hours.",
  },
  {
    question: "Is the result the exact amount I will pay?",
    answer:
      "No. It is an estimate based on published rates. Your actual amount can differ because of other charges on your file, fee changes, waivers or the authority's own calculation. Confirm the amount with the immigration authority or its official service before paying.",
  },
  {
    question: "Does a grace period apply?",
    answer:
      "For visit and tourist visas the sources we reviewed report no grace period in the UAE, Qatar and Kuwait, and Oman reports a fine only after the first 24 hours. Residence visas can have different grace periods that depend on the category, so read the country guide.",
  },
];

const rows = [
  ["UAE", "Visit or tourist", "AED 50 per day", "None reported", "UAE overstay fine guide", "/guides/uae-visa-overstay-fine-per-day-grace-period-2026"],
  ["Qatar", "Visit or tourist", "QAR 200 per day", "QAR 12,000 (reported)", "Qatar overstay fine guide", "/guides/qatar-visa-overstay-fine-qar-200-per-day-2026"],
  ["Kuwait", "Visit", "KD 10 per day", "KD 2,000", "Kuwait overstay fine guide", "/guides/kuwait-visa-overstay-fine-kd-10-per-day-2026"],
  ["Kuwait", "Expired residency", "KD 2 per day for 30 days, then KD 4", "KD 1,200", "Kuwait overstay fine guide", "/guides/kuwait-visa-overstay-fine-kd-10-per-day-2026"],
  ["Oman", "Visit", "OMR 10 per day after 24 hours", "None published", "Oman overstay fine guide", "/guides/oman-visa-overstay-fine-omr-10-per-day-2026"],
];

export default function OverstayFineCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "https://visaprocessinfo.com" },
              { name: "Tools", url: "https://visaprocessinfo.com/tools" },
              { name: "Gulf overstay fine calculator", url: URL },
            ])
          ),
        }}
      />
      <div className="bg-gradient-to-br from-primary-900 to-primary-700 text-white pt-24 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
            <span>Free Tool · Last checked 29 Dec 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
            Gulf Visa Overstay Fine Calculator
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
            Estimate an overstay fine for the UAE, Qatar, Kuwait and Oman from the daily rates reported by news and legal sources. Every rate links to the guide that shows where it comes from.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <OverstayFineCalculator />
        </div>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          This is an estimate from published rates, not an official quote and not legal advice. Amounts, caps, grace periods and waivers change. Check your exact fine with the official authority (ICP or GDRFA in the UAE, the Ministry of Interior in Qatar and Kuwait, the Royal Oman Police) before you pay. Never pay a third party who asks you to transfer money to a personal account.
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary-800 mb-4">Rates used in this calculator</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2">Country</th>
                  <th className="px-3 py-2">Visa</th>
                  <th className="px-3 py-2">Reported daily rate</th>
                  <th className="px-3 py-2">Cap</th>
                  <th className="px-3 py-2">Details</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0] + r[1]} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-medium">{r[0]}</td>
                    <td className="px-3 py-2">{r[1]}</td>
                    <td className="px-3 py-2">{r[2]}</td>
                    <td className="px-3 py-2">{r[3]}</td>
                    <td className="px-3 py-2">
                      <Link href={r[5]} className="text-primary-700 hover:underline">
                        {r[4]}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Saudi Arabia is not included because its overstay penalties work differently. See our{" "}
            <Link href="/guides/saudi-visa-overstay-penalty-fine-jail-final-exit-2026" className="text-primary-700 hover:underline">
              Saudi overstay guide
            </Link>
            .
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary-800 mb-4">How to use it</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm">
            <li>Pick the country and the type of visa you held.</li>
            <li>Enter the last day you were allowed to stay, taken from your visa record, and the day you plan to leave or pay.</li>
            <li>Read the estimate and the note under it, then open the country guide for the sources.</li>
            <li>Check the final amount on the official service before paying.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary-800 mb-4">Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-4">
                <h3 className="font-semibold text-gray-900 text-sm">{f.question}</h3>
                <p className="text-sm text-gray-600 mt-1">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-sm">
          <Link href="/gulf-visas" className="font-semibold text-primary-700 hover:underline">
            See all Gulf visa updates
          </Link>
        </p>
      </div>
    </>
  );
}
