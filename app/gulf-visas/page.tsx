import type { Metadata } from "next";
import Link from "next/link";
import { EDITORIAL_ARTICLES } from "@/data/editorial-articles";
import { breadcrumbSchema } from "@/lib/jsonld";
import { fitTitle, fitDescription } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const URL = `${SITE_URL}/gulf-visas`;

export const metadata: Metadata = {
  title: { absolute: fitTitle("Gulf Visa Updates: Qatar, UAE, Kuwait and Saudi | VisaProcessInfo") },
  description: fitDescription(
    "Latest Gulf visa news in one place: Qatar visa on arrival and family visas, Dubai renewals and sponsorship, Kuwait work visas and Umrah rules, with what is confirmed and what is not.",
  ),
  alternates: { canonical: URL },
  openGraph: {
    title: "Gulf Visa Updates: Qatar, UAE, Kuwait and Saudi",
    description: "Qatar, UAE, Kuwait and Saudi visa guides with confirmed and unconfirmed details marked.",
    url: URL,
    siteName: "VisaProcessInfo",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=1200&h=630&auto=format&q=85&fit=crop",
        width: 1200,
        height: 630,
        alt: "Gulf visa updates",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

const GROUPS: { title: string; blurb: string; slugs: string[] }[] = [
  {
    title: "Qatar",
    blurb:
      "Entry rules for tourists and visitors, plus how residents bring their families. Qatar's rules depend on your passport, so start with the entry guide.",
    slugs: [
      "qatar-free-visa-on-arrival-pakistan-india-thailand",
      "qatar-visit-visa-hayya-family-visit-companion",
      "qatar-family-residence-visa-salary-documents-2026",
      "qatar-visa-overstay-fine-qar-200-per-day-2026",
    ],
  },
  {
    title: "UAE and Dubai",
    blurb:
      "Tourist entry, residence renewal, family sponsorship and freelancing, including what is reported for Pakistani passport holders.",
    slugs: [
      "uae-tourist-entry-visa-on-arrival-or-apply",
      "uae-visit-visa-pakistan-status-december-2026",
      "dubai-residence-visa-renewal-grace-period-fines",
      "dubai-family-visa-sponsorship-salary-documents-2026",
      "uae-freelance-visa-azad-visa-explained-2026",
      "uae-visa-overstay-fine-per-day-grace-period-2026",
      "uae-visa-status-check-icp-gdrfa-overstay-2026",
      "uae-golden-visa-requirements-categories",
    ],
  },
  {
    title: "Kuwait, Saudi Arabia and Oman",
    blurb: "Work visas for Pakistani workers in Kuwait, Saudi Arabia and Oman, Saudi tourist and family routes, and the Umrah visa through Nusuk.",
    slugs: [
      "kuwait-work-visa-pakistanis-status-2026",
      "kuwait-visa-overstay-fine-kd-10-per-day-2026",
      "saudi-package-visa-pakistanis-what-is-known",
      "saudi-tourist-evisa-pakistani-us-uk-schengen-visa-2026",
      "saudi-family-entry-visa-skilled-workers-pakistani-expats",
      "oman-work-visa-pakistanis-fees-process-2026",
      "saudi-visa-overstay-penalty-fine-jail-final-exit-2026",
      "saudi-free-visa-azad-visa-illegal-pakistani-workers-2026",
      "saudi-iqama-late-renewal-fine-absher-2026",
      "saudi-exit-re-entry-visa-fee-extension-status-2026",
      "oman-visa-overstay-fine-omr-10-per-day-2026",
      "umrah-visa-nusuk-apply-directly",
      "umrah-visa-fee-status-check-pakistan-nusuk-2026",
    ],
  },
  {
    title: "Pakistani passport holders: UK, US and home services",
    blurb: "Home-country services and the latest on travel to Europe and the United States.",
    slugs: [
      "pak-id-online-passport-visa-services-overseas-pakistanis-2027",
      "eu-entry-exit-system-uae-advisory-airport-queues",
      "us-immigrant-visa-pause-ended-pakistan-visa-bond",
      "us-spouse-immigrant-visa-pakistan-wait-time-2026",
      "malaysia-evisa-pakistani-citizens-fee-process-2026",
      "turkey-visa-pakistani-citizens-evisa-sticker-visa-2026",
      "china-visa-pakistani-citizens-fee-waiver-gerrys-2026",
      "uk-visa-changes-january-2027-graduate-visa-settlement",
    ],
  },
];

export default function GulfVisasHub() {
  const bySlug = new Map(EDITORIAL_ARTICLES.map((a) => [a.slug, a]));
  const breadcrumbLd = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Gulf Visa Updates", url: URL },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className="bg-gradient-to-br from-primary-900 to-primary-700 text-white pt-28 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            Updated 21 December 2026
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
            Gulf Visa Updates: Qatar, UAE, Kuwait and Saudi Arabia
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">
            Visa rules in the Gulf change often and are widely misreported. Each guide below separates what an
            official body has said from what is only reported, so you know how much weight to give it.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-12 text-sm text-gray-700 leading-relaxed">
          <h2 className="font-bold text-primary-800 mb-2">How to use these guides</h2>
          <p>
            Check the date at the top of each guide and the sources at the bottom. Where we could not open an
            official page, the guide says so and tells you which page to check. Gulf visa rules can differ by
            nationality, employer and emirate, so treat a guide as a starting point and confirm on the official
            portal before you pay for tickets or agents. Never pay anyone who promises a guaranteed visa.
          </p>
        </div>

        {GROUPS.map((g) => (
          <section key={g.title} className="mb-12">
            <h2 className="text-2xl font-bold text-primary-800 mb-2">{g.title}</h2>
            <p className="text-sm text-gray-600 mb-5 max-w-2xl">{g.blurb}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {g.slugs
                .map((s) => bySlug.get(s))
                .filter((a): a is NonNullable<typeof a> => Boolean(a))
                .map((a) => (
                  <Link
                    key={a.slug}
                    href={`/guides/${a.slug}`}
                    className="block bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-300 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-bold text-primary-800 mb-2 text-sm leading-snug group-hover:text-primary-600 transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{a.metaDescription}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                      <span>Checked {a.lastVerified ?? a.publishedAt}</span>
                      <span className="text-primary-600 font-medium group-hover:underline">Read guide →</span>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
