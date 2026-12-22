import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Calculator,
  Landmark,
  Globe,
  ChevronDown,
  ArrowRight,
  MapPin,
  Clock,
  DollarSign,
  BarChart3,
  ExternalLink,
  FileText,
  ShieldCheck,
  CalendarDays,
  Users,
} from "lucide-react";
import { parseSlug } from "@/lib/slug-parser";
import { decide, renderedSlugs } from "@/lib/index-policy";
import { SITE_URL } from "@/lib/site";
import { generatePageContent } from "@/lib/page-content";
import { getCountryBySlug } from "@/data/countries-extended";
import { getCountryImageUrl, getSectionImageUrl, HERO_BLUR_PLACEHOLDER } from "@/lib/images";
import { howToSchema } from "@/lib/jsonld";
import AdSlot from "@/components/ads/AdSlot";
import { EDITORIAL_ARTICLES } from "@/data/editorial-articles";

// Page types where FAQPage schema is semantically appropriate (not schema spam)
const FAQ_SCHEMA_PAGE_TYPES = new Set(["details", "faq", "country-hub", "requirements"]);

// Page types where HowTo schema applies
const HOWTO_SCHEMA_PAGE_TYPES = new Set(["apply", "how-to"]);

// Single, honest content date used for both datePublished and dateModified
// across all programmatic pages. This reflects the date this content
// pipeline was last actually verified/changed — update it when the
// underlying page-content generation logic (lib/page-content.ts) is next
// substantively revised. Do not fabricate per-page-type or per-request
// variation: Google's spam guidance treats invented freshness signals as
// a red flag, and a single accurate date is more trustworthy than a fake
// spread designed to "look natural."
const CONTENT_LAST_VERIFIED = "2026-07-22T00:00:00Z";

interface Props {
  params: Promise<{ slug: string }>;
}

// Only hubs and curated guides are pre-built. Every other old programmatic
// URL is rendered on demand just to issue a permanent redirect.
export function generateStaticParams() {
  return renderedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return { title: "Page Not Found" };
  const country = getCountryBySlug(parsed.countrySlug);
  if (!country) return { title: "Page Not Found" };
  const decision = decide(parsed);
  if (decision.kind === "redirect") return {};
  const content = generatePageContent(country, parsed.visaType, parsed.pageType);
  // OG images should be 1200×630 for social media (hero images use default 1920×1080)
  const imageUrl = getCountryImageUrl(country.slug, country.region, 1200, 630);
  return {
    // content.metaTitle already ends with "| VisaProcessInfo" (see lib/page-content.ts).
    // Using { absolute: ... } bypasses layout.tsx's "%s | VisaProcessInfo" title
    // template so the suffix isn't appended twice.
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: { canonical: `${SITE_URL}/${slug}` },
    ...(!decision.indexable && { robots: { index: false, follow: true } }),
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: `${SITE_URL}/${slug}`,
      type: "article",
      siteName: "VisaProcessInfo",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: content.heroTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: [imageUrl],
    },
  };
}

const PAGE_TYPE_BADGE: Record<string, string> = {
  "country-hub":    "Country Hub",
  "embassy":        "Embassy Guide",
  "apply":          "Apply Guide",
  "how-to":         "How-To Guide",
  "details":        "Full Details",
  "requirements":   "Requirements",
  "fees":           "Fees Guide",
  "documents":      "Documents",
  "processing-time":"Processing Time",
  "rejection":      "Avoid Refusal",
  "interview":      "Interview Tips",
  "success-tips":   "Success Tips",
  "checklist":      "Checklist",
  "extension":      "Extension Guide",
  "faq":            "FAQ",
  "financial":      "Financial Guide",
  "language":       "Language Guide",
};

// Overlay gradient per page type (applied ON TOP of the hero photo)
// Opacity: /55 /35 /15 — lighter tint lets HD Unsplash photos show through clearly
const PAGE_OVERLAY_COLOR: Record<string, string> = {
  "country-hub":    "from-primary-950/55 via-primary-900/35 to-primary-800/15",
  "embassy":        "from-slate-950/55 via-slate-900/35 to-slate-800/15",
  "apply":          "from-primary-950/55 via-primary-900/35 to-primary-800/15",
  "how-to":         "from-indigo-950/55 via-indigo-900/35 to-indigo-800/15",
  "details":        "from-primary-950/55 via-primary-900/35 to-primary-800/15",
  "requirements":   "from-violet-950/55 via-violet-900/35 to-violet-800/15",
  "fees":           "from-emerald-950/55 via-emerald-900/35 to-emerald-800/15",
  "documents":      "from-blue-950/55 via-blue-900/35 to-blue-800/15",
  "processing-time":"from-amber-950/55 via-amber-900/35 to-amber-800/15",
  "rejection":      "from-red-950/55 via-red-900/35 to-red-800/15",
  "interview":      "from-purple-950/55 via-purple-900/35 to-purple-800/15",
  "success-tips":   "from-teal-950/55 via-teal-900/35 to-teal-800/15",
  "checklist":      "from-cyan-950/55 via-cyan-900/35 to-cyan-800/15",
  "extension":      "from-orange-950/55 via-orange-900/35 to-orange-800/15",
  "faq":            "from-primary-950/55 via-primary-900/35 to-primary-800/15",
  "financial":      "from-green-950/55 via-green-900/35 to-green-800/15",
  "language":       "from-pink-950/55 via-pink-900/35 to-pink-800/15",
};

// Accent color for sidebar CTA + badges per page type
const PAGE_ACCENT: Record<string, string> = {
  "country-hub":    "bg-primary-800",
  "fees":           "bg-emerald-700",
  "rejection":      "bg-red-700",
  "processing-time":"bg-amber-700",
  "financial":      "bg-green-700",
  "language":       "bg-pink-700",
};

const difficultyColor: Record<string, string> = {
  Easy:     "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Moderate: "bg-amber-100  text-amber-700  border border-amber-200",
  Complex:  "bg-red-100    text-red-700    border border-red-200",
};

export default async function ProgrammaticPage({ params }: Props) {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();

  const country = getCountryBySlug(parsed.countrySlug);
  if (!country) notFound();

  const decision = decide(parsed);
  if (decision.kind === "redirect") permanentRedirect(decision.to);

  const content = generatePageContent(country, parsed.visaType, parsed.pageType);
  const visaLabel = parsed.visaType.charAt(0).toUpperCase() + parsed.visaType.slice(1);
  const diff = country.difficulty[parsed.visaType];
  const pt = parsed.pageType ?? "details";
  const isCountryLevel = pt === "country-hub" || pt === "embassy";

  const overlayGradient = PAGE_OVERLAY_COLOR[pt] ?? PAGE_OVERLAY_COLOR["country-hub"];
  const countryImageUrl = getCountryImageUrl(country.slug, country.region);

  // ── JSON-LD schemas ───────────────────────────────────────────────────────
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.heroTitle,
    description: content.metaDescription,
    image: countryImageUrl,
    author: {
      "@type": "Organization",
      name: "VisaProcessInfo",
      url: "https://visaprocessinfo.com",
      foundingDate: "2020",
      knowsAbout: ["Visa Applications", "Immigration Law", "Study Abroad", "Work Permits"],
    },
    publisher: {
      "@type": "Organization",
      name: "VisaProcessInfo",
      url: "https://visaprocessinfo.com",
      logo: { "@type": "ImageObject", url: "https://visaprocessinfo.com/favicon.ico" },
    },
    url: `${SITE_URL}/${slug}`,
    mainEntityOfPage: `https://visaprocessinfo.com/${slug}`,
    datePublished: CONTENT_LAST_VERIFIED,
    dateModified: CONTENT_LAST_VERIFIED,
    reviewedBy: {
      "@type": "Organization",
      name: "VisaProcessInfo Editorial Team",
    },
  };

  // Editorial guides that are genuinely about this country (word match on title, tags or slug).
  const aliasSet = new Set<string>([country.name.toLowerCase(), country.slug.toLowerCase()]);
  if (country.slug === "uk") ["uk", "united kingdom", "britain"].forEach((a) => aliasSet.add(a));
  if (country.slug === "usa") ["us", "usa", "united states"].forEach((a) => aliasSet.add(a));
  if (country.slug === "uae") ["uae", "dubai", "abu dhabi"].forEach((a) => aliasSet.add(a));
  const aliasRe = new RegExp(`\\b(${[...aliasSet].map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "i");
  const countryGuides = pt === "country-hub"
    ? EDITORIAL_ARTICLES
        .filter((a) => aliasRe.test(`${a.title} ${a.tags.join(" ")} ${a.slug.replace(/-/g, " ")}`))
        .sort((a, b) => (b.lastVerified ?? b.publishedAt).localeCompare(a.lastVerified ?? a.publishedAt))
        .slice(0, 6)
    : [];

  // FAQPage schema only on page types where Q&A is the primary content
  const faqSchemaData = FAQ_SCHEMA_PAGE_TYPES.has(pt) ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  } : null;

  // HowTo schema for step-by-step application pages
  const howToSchemaData = HOWTO_SCHEMA_PAGE_TYPES.has(pt) && content.steps.length > 0
    ? howToSchema(
        content.heroTitle,
        content.metaDescription,
        content.steps,
      )
    : null;

  const breadcrumbSchemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://visaprocessinfo.com" },
      { "@type": "ListItem", position: 2, name: country.name, item: `https://visaprocessinfo.com/${country.slug}-visa-info` },
      ...(isCountryLevel ? [] : [
        { "@type": "ListItem", position: 3, name: content.heroTitle, item: `https://visaprocessinfo.com/${slug}` },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      {faqSchemaData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }} />}
      {howToSchemaData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchemaData) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchemaData) }} />

      {/* ── HERO with photo background ─────────────────────────────────────── */}
      <div className="relative text-white overflow-hidden" style={{ minHeight: "clamp(380px, 45vw, 520px)" }}>

        {/* Background photo — unoptimized bypasses Next.js re-compression.
            Unsplash CDN already serves AVIF/WebP at q=85 via auto=format,
            so double-compression was the root cause of "soft/blurry" images. */}
        <Image
          src={countryImageUrl}
          alt={`${country.name} — visa and immigration information`}
          fill
          priority
          unoptimized
          sizes="100vw"
          placeholder="blur"
          blurDataURL={HERO_BLUR_PLACEHOLDER}
          className="object-cover object-center"
        />

        {/* Single overlay: bottom-to-top gradient for text readability.
            Previous 3-layer system combined to ~60-75% opacity = dull images.
            Now a single targeted gradient keeps the top 60% of the image CLEAR. */}
        <div className={`absolute inset-0 bg-gradient-to-br ${overlayGradient}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-white/60 mb-5 flex flex-wrap items-center gap-1.5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/${country.slug}-visa-info`} className="hover:text-white transition-colors">{country.name}</Link>
            {!isCountryLevel && (
              <>
                <span>/</span>
                <span className="capitalize">{parsed.visaType} Visa</span>
                <span>/</span>
                <span className="text-white/80">{PAGE_TYPE_BADGE[pt]}</span>
              </>
            )}
          </nav>

          {/* Flag + Title row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-5">
            <div className="w-20 h-14 rounded-xl overflow-hidden shadow-xl border-2 border-white/30 flex-shrink-0">
              <Image
                src={`https://flagcdn.com/w160/${country.code}.png`}
                alt={`${country.name} flag`}
                width={160}
                height={112}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              {/* Badge pills */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full border border-white/30 backdrop-blur-sm">
                  {PAGE_TYPE_BADGE[pt]}
                </span>
                {!isCountryLevel && (
                  <>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColor[diff] ?? "bg-gray-100 text-gray-700"}`}>
                      {diff} Difficulty
                    </span>
                    <span className="text-xs font-bold bg-white/15 text-white/90 px-3 py-1 rounded-full border border-white/25 backdrop-blur-sm capitalize">
                      {visaLabel} Visa
                    </span>
                  </>
                )}
                <span className="text-xs font-bold bg-white/15 text-white/90 px-3 py-1 rounded-full border border-white/25 backdrop-blur-sm">
                  {country.region}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-white drop-shadow-lg">
                {content.heroTitle}
              </h1>
            </div>
          </div>

          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl mb-7 drop-shadow-sm">
            {content.heroSubtitle}
          </p>

          {/* Stats bar — only for visa-specific pages */}
          {!isCountryLevel && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { Icon: DollarSign, label: "Government Fee",   value: country.feesVerifiedOn ? `${country.currency} ${country.visaFees[parsed.visaType].toLocaleString("en-US")}` : "See official site" },
                { Icon: Clock,      label: "Processing Time",  value: country.processingDays[parsed.visaType] },
                { Icon: BarChart3,  label: "Difficulty",       value: diff },
                { Icon: MapPin,     label: "Capital",          value: country.capital },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20 flex gap-2.5 items-start">
                  <stat.Icon className="w-4 h-4 text-white/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-white/60 leading-tight">{stat.label}</div>
                    <div className="font-bold text-white text-sm leading-snug mt-0.5">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Left Content Column ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Quick Facts */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 sm:p-6">
              <h2 className="font-bold text-blue-900 text-lg mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Quick Facts: {country.name} {!isCountryLevel ? `${visaLabel} Visa` : "Visa Overview"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "Capital",                value: country.capital },
                  { label: "Currency",               value: country.currency },
                  { label: "Language Requirement",   value: country.languageRequirement },
                  { label: "Region",                 value: country.region },
                  ...(!isCountryLevel ? [
                    { label: "Visa Fee",             value: country.feesVerifiedOn ? `${country.currency} ${country.visaFees[parsed.visaType].toLocaleString("en-US")}` : "See official site" },
                    { label: "Processing Time",      value: country.processingDays[parsed.visaType] },
                    { label: "Difficulty",           value: diff },
                    { label: "Official Portal",      value: country.officialImmigrationUrl.replace("https://", "").replace("www.", "") },
                  ] : [
                    { label: "Study Visa Fee",       value: country.feesVerifiedOn ? `${country.currency} ${country.visaFees.study.toLocaleString("en-US")}` : "See official site" },
                    { label: "Work Visa Fee",        value: country.feesVerifiedOn ? `${country.currency} ${country.visaFees.work.toLocaleString("en-US")}` : "See official site" },
                    { label: "Visit Visa Fee",       value: country.feesVerifiedOn ? `${country.currency} ${country.visaFees.visit.toLocaleString("en-US")}` : "See official site" },
                    { label: "Official Portal",      value: country.officialImmigrationUrl.replace("https://", "").replace("www.", "") },
                  ]),
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-blue-800 text-sm">{item.label}:</span>{" "}
                      <span className="text-blue-700 text-sm">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust & Freshness Signal */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1.5 font-medium">
                <CalendarDays className="w-3.5 h-3.5" />
                Last updated: July 2026
              </div>
              <div className="flex items-center gap-1.5 bg-primary-50 text-primary-700 border border-primary-200 rounded-full px-3 py-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Official sources linked
              </div>
              <div className="flex items-center gap-1.5 bg-gray-50 text-gray-600 border border-gray-200 rounded-full px-3 py-1.5 font-medium">
                <Users className="w-3.5 h-3.5" />
                Independent guide — not legal advice
              </div>
            </div>

            {/* Content Sections with visual breaks */}
            {content.sections.map((section, i) => (
              <section key={i} className="scroll-mt-20">
                {/* Section-break image after 2nd section for visual depth */}
                {i === 2 && (
                  <div className="relative rounded-2xl overflow-hidden mb-8 shadow-md group">
                    <Image
                      src={getSectionImageUrl(pt)}
                      alt={`${country.name} visa information`}
                      width={800}
                      height={400}
                      unoptimized
                      className="w-full h-48 sm:h-56 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 660px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <p className="text-white text-sm font-semibold drop-shadow-lg">
                        {country.name} — Your complete visa guide
                      </p>
                    </div>
                  </div>
                )}
                {/* Informational callout card at section 5 */}
                {i === 5 && content.sections.length > 5 && (
                  <div className="bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-100 rounded-2xl p-5 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="w-5 h-5 text-primary-700" />
                      </div>
                      <div>
                        <p className="font-bold text-primary-900 text-sm mb-1">Expert Tip</p>
                        <p className="text-sm text-primary-700 leading-relaxed">
                          Always cross-reference requirements with the official {country.name} immigration portal. Rules can change with little notice, especially regarding processing times and fee structures.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-4 pb-2 border-b border-primary-100">
                  {section.heading}
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4 text-[15px]">
                  {section.body.split("\n\n").map((para, j) => (
                    <p
                      key={j}
                      className="text-gray-700 leading-[1.8]"
                      dangerouslySetInnerHTML={{
                        __html: para
                          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
                          .replace(/\n/g, "<br/>")
                          .replace(/☐/g, '<span class="inline-block w-4 h-4 border-2 border-gray-400 rounded mr-2 align-middle flex-shrink-0"></span>'),
                      }}
                    />
                  ))}
                </div>
              </section>
            ))}

            {/* Application Steps (apply / how-to / checklist pages) */}
            {(pt === "apply" || pt === "how-to" || pt === "checklist") && (
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-6 pb-2 border-b border-primary-100">
                  Application Steps Overview
                </h2>
                <div className="space-y-3">
                  {content.steps.map((step, i) => (
                    <div key={i} className="flex gap-4 p-4 sm:p-5 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-200 transition-colors">
                      <div className="w-9 h-9 bg-primary-800 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-sm">
                        {i + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">{step.title}</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{step.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Documents Checklist */}
            {(pt === "apply" || pt === "details" || pt === "documents" || pt === "requirements" || pt === "checklist") && (
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-5 pb-2 border-b border-primary-100">
                  Required Documents Checklist
                </h2>
                <div className="space-y-2">
                  {content.requirements.map((req, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all">
                      <div className="w-5 h-5 rounded-md border-2 border-gray-300 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 leading-relaxed">{req}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* In-content ad */}
            <AdSlot slot="in-content" />

            {/* FAQ Accordion */}
            <section className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 p-5 sm:p-7">
              <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-6 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <ChevronDown className="w-4 h-4 text-primary-700" />
                </span>
                Frequently Asked Questions
              </h2>
              <div className="space-y-2.5">
                {content.faqs.map((faq, i) => (
                  <details key={i} className="group border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <summary className="flex items-center justify-between p-4 sm:p-5 cursor-pointer hover:bg-primary-50/50 transition-colors font-semibold text-gray-900 text-sm gap-3 list-none">
                      <span className="leading-snug">{faq.question}</span>
                      <ChevronDown className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" />
                    </summary>
                    <div className="p-4 sm:p-5 text-sm text-gray-700 leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
            {/* Latest guides for this country (country hubs only) */}
            {pt === "country-hub" && countryGuides.length > 0 && (
              <section className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-7">
                <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-1">
                  Latest {country.name} visa guides
                </h2>
                <p className="text-sm text-gray-500 mb-5">
                  Sourced guides that separate what is confirmed from what is only reported.
                </p>
                <ul className="space-y-3">
                  {countryGuides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="block rounded-xl border border-gray-200 p-4 hover:border-primary-300 hover:shadow-sm transition-all">
                        <span className="font-semibold text-primary-800 text-sm leading-snug">{g.title}</span>
                        <span className="block text-xs text-gray-500 mt-1 line-clamp-2">{g.metaDescription}</span>
                        <span className="block text-xs text-gray-400 mt-1.5">Checked {g.lastVerified ?? g.publishedAt}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {/* Editorial Disclaimer */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5">About This Guide</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    This guide was researched directly from official government immigration portals. Our editorial team reviews all guides quarterly. For the most current requirements, always verify with the{" "}
                    <a href={country.officialImmigrationUrl} target="_blank" rel="noopener noreferrer" className="text-primary-700 underline hover:text-primary-900">
                      official immigration authority
                    </a>.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Link href="/about" className="text-xs text-primary-700 font-medium hover:underline">
                      Meet our editorial team →
                    </Link>
                    <span className="text-gray-300">|</span>
                    <Link href="/contact" className="text-xs text-primary-700 font-medium hover:underline">
                      Report an update →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Sidebar ─────────────────────────────────────────────────────── */}
          <aside className="space-y-5">

            {/* Eligibility Checker CTA */}
            <div className="bg-gradient-to-br from-primary-800 to-primary-700 text-white rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-base leading-tight text-white">Check Your Eligibility</h3>
              </div>
              <p className="text-white/75 text-sm mb-4 leading-relaxed">
                Find out your chances of getting a {country.name} visa in under 2 minutes.
              </p>
              <Link
                href="/tools/eligibility-checker"
                className="flex items-center justify-center gap-2 w-full bg-white text-primary-800 font-semibold text-sm py-2.5 rounded-xl hover:bg-primary-50 transition-colors"
              >
                Free Eligibility Check
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Cost Calculator CTA */}
            <div className="bg-gradient-to-br from-accent-600 to-accent-500 text-white rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-base leading-tight text-white">Calculate Visa Cost</h3>
              </div>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">
                Get a full fee breakdown for your {country.name} {!isCountryLevel ? visaLabel : ""} visa.
              </p>
              <Link
                href="/tools/cost-calculator"
                className="flex items-center justify-center gap-2 w-full bg-white text-accent-700 font-semibold text-sm py-2.5 rounded-xl hover:bg-accent-50 transition-colors"
              >
                Cost Calculator
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* More Tools */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h3 className="font-bold text-sm text-gray-900 mb-3">More Free Tools</h3>
              <div className="space-y-2">
                {[
                  { href: "/tools/processing-time", label: "Processing Time Estimator" },
                  { href: "/tools/document-checklist", label: "Document Checklist" },
                  { href: "/tools/country-comparison", label: "Country Comparison" },
                  { href: "/tools/rejection-risk", label: "Rejection Risk Analyzer" },
                ].map((t) => (
                  <Link key={t.href} href={t.href} className="flex items-center gap-2 text-sm text-primary-700 hover:text-primary-900 font-medium transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Country destination card */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <Image
                src={getCountryImageUrl(country.slug, country.region, 640, 400)}
                alt={`${country.name} destination`}
                width={640}
                height={400}
                unoptimized
                className="w-full h-48 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 320px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold text-base drop-shadow-lg">{country.name}</p>
                <p className="text-white/75 text-xs mt-0.5">{country.region} · {country.capital}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm text-primary-800 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                  {country.region}
                </span>
              </div>
            </div>

            {/* Why This Country */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-600" />
                Why {country.name}?
              </h3>
              <ul className="space-y-2.5">
                {country.popularFor.map((fact, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Facts */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-600" />
                Key Facts
              </h3>
              <ul className="space-y-2">
                {country.keyFacts.map((fact, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Guides */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary-600" />
                Related Guides
              </h3>
              <ul className="space-y-1">
                {content.internalLinks.slice(0, 10).map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-1.5 text-sm text-primary-700 hover:text-primary-900 py-1 hover:underline transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Resources */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <h3 className="font-bold text-amber-900 mb-3 text-sm flex items-center gap-2">
                <Landmark className="w-4 h-4 text-amber-600" />
                Official Resources
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={country.officialImmigrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 transition-colors group"
                  >
                    <Landmark className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="group-hover:underline">Official Immigration Portal</span>
                    <ExternalLink className="w-3 h-3 ml-auto flex-shrink-0 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={country.embassyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 transition-colors group"
                  >
                    <Globe className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="group-hover:underline">Embassy &amp; Consulate Finder</span>
                    <ExternalLink className="w-3 h-3 ml-auto flex-shrink-0 opacity-60" />
                  </a>
                </li>
              </ul>
              <p className="text-xs text-amber-600 mt-3 leading-relaxed border-t border-amber-200 pt-3">
                Always verify current requirements at official government sources before submitting your application.
              </p>
            </div>

            <AdSlot slot="sidebar" />
          </aside>
        </div>
      </div>

      {/* ── Bottom Internal Links Bar ─────────────────────────────────────────── */}
      <div className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-primary-800 mb-2">
              Explore More {country.name} Visa Guides
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Complete guides for every aspect of your {country.name} visa journey — requirements, fees, documents, and more.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {content.internalLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 hover:border-primary-300 hover:text-primary-800 hover:bg-primary-50 hover:shadow-sm transition-all text-center font-medium leading-tight"
              >
                <span className="group-hover:underline">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
