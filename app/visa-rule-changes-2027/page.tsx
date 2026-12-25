import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/sections/footer";
import Container from "@/components/ui/container";
import { toScript } from "@/lib/guides/jsonld";
import { SITE_URL } from "@/lib/site";

const TITLE = "New Visa Rules in 2027: What Changes for Expats, by Date";
const DESCRIPTION =
  "UK settlement after 10 years, the Dutch 30% ruling cut to 27%, Spain's new digital nomad income and Germany's Blue Card salaries: every confirmed 2027 change, with sources.";
const URL = `${SITE_URL}/visa-rule-changes-2027`;
const CHECKED = "2026-12-25";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Relocate+` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "article", url: URL, title: TITLE, description: DESCRIPTION, siteName: "Relocate+", images: ["/opengraph-image-v2.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image-v2.png"] },
};

type Source = { title: string; url: string };
type Change = {
  date: string; // shown as written
  country: string;
  flag: string;
  status: "Confirmed" | "Expected, no date yet";
  title: string;
  text: string;
  who: string;
  sources: Source[];
  guide?: { href: string; title: string };
};

const CHANGES: Change[] = [
  {
    date: "1 January 2027",
    country: "Spain",
    flag: "🇪🇸",
    status: "Confirmed",
    title: "Higher income needed for the digital nomad visa",
    text:
      "Spain's minimum wage rises to €1,286 a month in 14 payments, or €18,004 a year. The digital nomad visa asks for 200% of the minimum wage, so the bar rises with it: €2,572 a month on the monthly figure, or €3,000.67 a month when worked out from the annual amount, which is how some consulates calculate it.",
    who: "Remote workers applying for Spain's digital nomad (telework) visa or renewing it.",
    sources: [
      { title: "Real Decreto 1013/2026: minimum wage for 2027 (BOE, 19 November 2026)", url: "https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf" },
      { title: "Digital nomads: frequently asked questions (UGE, Ministry of Inclusion)", url: "https://bibliovirtual.inclusion.gob.es/documents/d/unidadgrandesempresas/digital-nomad-faqs-english" },
    ],
    guide: { href: "/guides/spain-digital-nomad-visa", title: "Spain digital nomad visa guide" },
  },
  {
    date: "1 January 2027",
    country: "Netherlands",
    flag: "🇳🇱",
    status: "Confirmed",
    title: "The 30% ruling becomes 27%",
    text:
      "Employers can pay at most 27% of salary tax-free under the expat scheme, down from 30%. The minimum salary to qualify rises from €46,107 to €50,436 a year, and from €35,048 to €38,388 for employees under 30 with a master's degree. The 27% cap and the extra salary increase apply to employees who started using the scheme on or after 1 January 2024; those who started earlier keep the old rules for their full 5 years.",
    who: "Skilled workers recruited from abroad to work in the Netherlands, and their employers.",
    sources: [
      { title: "The expat scheme (30% ruling) for foreign employees (Business.gov.nl)", url: "https://business.gov.nl/staff/employing-staff/the-expat-scheme-30-percent-ruling-in-the-netherlands/" },
      { title: "30% ruling: compensation for expats down to 27% (Business.gov.nl)", url: "https://business.gov.nl/amendments/30-percent-ruling-compensation-down-to-27-percent/" },
    ],
    guide: { href: "/guides/moving-from-us-to-netherlands", title: "Moving from the US to the Netherlands" },
  },
  {
    date: "1 January 2027",
    country: "Netherlands",
    flag: "🇳🇱",
    status: "Confirmed",
    title: "Higher salaries for highly skilled migrants and the EU Blue Card",
    text:
      "The IND's salary thresholds rise every 1 January. From 2027 a highly skilled migrant needs €6,168 gross a month at 30 or older (2026: €5,942), €4,523 under 30 (2026: €4,357) and €3,241 under the reduced criterion (2026: €3,122). The EU Blue Card needs €6,168, or €4,935 under its reduced criterion. Holiday pay doesn't count, and IND fees rise 3.6% on the same day.",
    who: "Anyone with a Dutch job offer who applies from 1 January, including people changing employer.",
    sources: [
      { title: "Fees and required amounts for 2027 known (IND, 16 December 2026)", url: "https://ind.nl/en/news/fees-and-required-amounts-for-2027-known" },
    ],
    guide: { href: "/guides/moving-from-us-to-netherlands", title: "Moving from the US to the Netherlands" },
  },
  {
    date: "1 January 2027",
    country: "Germany",
    flag: "🇩🇪",
    status: "Confirmed",
    title: "Higher salary floors for the EU Blue Card",
    text:
      "The Blue Card salary floor is set by law at 50% of the pension insurance contribution ceiling, or 45.3% for shortage occupations and recent graduates. That ceiling rises to €106,200 for 2027, which puts the floors at €53,100 a year (up from €50,700) and €48,108.60 (up from €45,934.20). The government publishes the official figures each year.",
    who: "Graduates and skilled professionals applying for a German Blue Card from January.",
    sources: [
      { title: "Beitragsbemessungsgrenzen steigen 2027 (Federal Government)", url: "https://www.bundesregierung.de/breg-de/aktuelles/beitragsbemessungsgrenzen-2027-2454638" },
      { title: "EU Blue Card (Make it in Germany)", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card" },
      { title: "Questions and answers about the EU Blue Card (Make it in Germany)", url: "https://www.make-it-in-germany.com/pdf-questions-answers-eu-blue-card" },
    ],
    guide: { href: "/guides/moving-from-us-to-germany", title: "Moving from the US to Germany" },
  },
  {
    date: "27 January 2027",
    country: "United Kingdom",
    flag: "🇬🇧",
    status: "Confirmed",
    title: "Settlement after 10 years for most Skilled Workers",
    text:
      "The standard qualifying period for indefinite leave to remain as a Skilled Worker doubles from 5 to 10 years. Skilled Workers paid at least £50,271 by their sponsor can still qualify after 5 years, as can specified public sector workers in RQF level 6+ jobs. This is the first phase of the government's 'earned settlement' model; more changes follow through 2027 and 2028.",
    who: "Anyone moving to the UK on a Skilled Worker visa who plans to settle there.",
    sources: [
      { title: "Statement of changes to the Immigration Rules: HC 791, 10 December 2026 (GOV.UK)", url: "https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026" },
      { title: "Written statement HCWS564, 10 December 2026 (UK Parliament)", url: "https://questions-statements.parliament.uk/written-statements/detail/2026-12-10/hcws564" },
    ],
  },
  {
    date: "26 March 2027",
    country: "United Kingdom",
    flag: "🇬🇧",
    status: "Confirmed",
    title: "Higher English level for settlement",
    text:
      "A higher standard of English test will be required for settlement on various routes. The government's response to its consultation sets B2 as the standard English requirement for settlement, with the existing exemptions for children, people aged 65 and over, and those unable to meet it because of a physical or mental condition.",
    who: "People planning to apply for indefinite leave to remain in the UK.",
    sources: [
      { title: "Changes to UK visa and settlement rules after the 2025 immigration white paper (House of Commons Library)", url: "https://commonslibrary.parliament.uk/research-briefings/cbp-10267/" },
      { title: "A Fairer Pathway to Settlement: Government response to the consultation (GOV.UK)", url: "https://assets.publishing.service.gov.uk/media/6ae90b0e5b14ba0182a272a4/A_Fairer_Pathway_to_Settlement_-_Government_response_to_the_consultation.pdf" },
    ],
  },
  {
    date: "During 2027 (no date yet)",
    country: "Europe (Schengen)",
    flag: "🇪🇺",
    status: "Expected, no date yet",
    title: "ETIAS travel authorisation for visa-free visitors",
    text:
      "ETIAS isn't in operation yet and no applications are being collected. The EU says it will announce the start date several months before launch, and eu-LISA, the agency building it, has named ETIAS a major focus for 2027. When it starts, visa-exempt visitors to 30 European countries will pay a €20 fee.",
    who: "UK, US and other visa-free travellers visiting Europe, including before a move.",
    sources: [
      { title: "ETIAS: frequently asked questions (European Union)", url: "https://travel-europe.europa.eu/etias/faq" },
      { title: "ETIAS (eu-LISA)", url: "https://www.eulisa.europa.eu/activities/large-scale-it-systems/etias" },
      { title: "eu-LISA sets strategic priorities for 2027 (19 October 2026)", url: "https://www.eulisa.europa.eu/news-and-events/news/eu-lisa-sets-strategic-priorities-2027" },
    ],
    guide: { href: "/tools/schengen-calculator", title: "Schengen 90/180 calculator" },
  },
];

const FAQS = [
  {
    q: "What visa rules change in 2027?",
    a: "Confirmed so far: Spain's digital nomad visa income rises with the minimum wage on 1 January, the Dutch 30% ruling drops to 27% and the Dutch highly skilled migrant salaries rise, Germany's Blue Card salary floors rise, and on 27 January the UK moves most Skilled Workers to a 10-year route to settlement. ETIAS is expected in 2027 without a date.",
  },
  {
    q: "When does ETIAS start?",
    a: "There's no official date. ETIAS is not in operation, the EU says it will announce the start several months in advance, and eu-LISA lists it as a major focus for 2027. When it launches, the fee is €20.",
  },
  {
    q: "How much income do I need for Spain's digital nomad visa in 2027?",
    a: "200% of the 2027 minimum wage. That's €2,572 a month based on the monthly minimum wage of €1,286, or €3,000.67 a month if it's calculated from the annual €18,004, which some consulates do. Check which figure your consulate or the UGE uses.",
  },
  {
    q: "Is the UK settlement change already law?",
    a: "Yes for Skilled Workers. The Immigration Rules laid on 10 December 2026 (HC 791) raise their standard qualifying period from 5 to 10 years from 27 January 2027. Other parts of earned settlement follow later in 2027 and 2028.",
  },
];

export default function RuleChanges2027Page() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: URL,
      dateModified: CHECKED,
      author: { "@type": "Organization", name: "Relocate+", url: SITE_URL },
      publisher: { "@type": "Organization", name: "Relocate+", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-page pb-24 pt-32 lg:pt-40">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand">
              Checked {new Date(CHECKED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              New visa and moving rules in 2027, in date order
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Here are the {CHANGES.length} changes for 2027 that are confirmed in official sources, in the order they take effect. Each one says who it affects and links to the official source. We only add
              a change once a government has published it, and we keep this page updated through the year.
            </p>
          </div>

          <ol className="mt-14 max-w-3xl space-y-6">
            {CHANGES.map((c) => (
              <li key={c.title} className="rounded-3xl border border-slate-200 bg-surface p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="font-semibold text-slate-900">{c.date}</span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className="text-slate-700"><span aria-hidden="true">{c.flag}</span> {c.country}</span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      c.status === "Confirmed"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">{c.title}</h2>
                <p className="mt-3 leading-7 text-slate-700">{c.text}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  <span className="font-semibold text-slate-800">Who it affects:</span> {c.who}
                </p>
                {c.guide ? (
                  <Link href={c.guide.href} className="mt-4 inline-block text-sm font-semibold !text-brand hover:underline">
                    {c.guide.title} →
                  </Link>
                ) : null}
                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Source{c.sources.length > 1 ? "s" : ""}:{" "}
                  {c.sources.map((s, i) => (
                    <span key={s.url}>
                      {i ? " · " : ""}
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="!text-slate-600 underline decoration-slate-300 hover:!text-slate-900">
                        {s.title}
                      </a>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>

          <section aria-labelledby="faq" className="mt-16 max-w-3xl">
            <h2 id="faq" className="text-2xl font-bold text-slate-900 sm:text-3xl">Questions about 2027</h2>
            <div className="mt-6 space-y-4">
              {FAQS.map((f) => (
                <details key={f.q} className="rounded-3xl border border-slate-200 bg-surface p-5 sm:p-6">
                  <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                  <p className="mt-3 leading-7 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-16 max-w-3xl rounded-[32px] border border-slate-200 bg-surface p-8">
            <h2 className="text-xl font-bold text-slate-900">Looking for what changed in 2026?</h2>
            <p className="mt-3 leading-7 text-slate-600">The changes that already apply to moves today are on our 2026 page.</p>
            <Link href="/visa-rule-changes-2026" className="mt-5 inline-flex rounded-full bg-[#2563EB] px-6 py-3 font-semibold !text-white hover:bg-[#1D4ED8]">
              See the 2026 changes →
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toScript(jsonLd) }} />
    </>
  );
}
