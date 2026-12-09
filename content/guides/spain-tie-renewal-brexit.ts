import type { Guide } from "@/lib/guides/types";

const ACCESSED = "2026-12-09";

export const spainTieRenewalBrexit: Guide = {
  slug: "spain-tie-renewal-brexit",
  status: "published",
  datePublished: "2026-12-09",
  fromCode: "GB",
  toCode: "ES",
  fromName: "the UK",
  toName: "Spain TIE renewal",
  kind: "topic",
  labels: { visas: "Which card do you have?", costs: "Fees" },

  title: "TIE Renewal in Spain for Brits (2026): 5-Year to Permanent Card",
  description:
    "Renewing your Withdrawal Agreement TIE in Spain: when to renew, form EX-23, the 790-012 fee form, moving from the 5-year card to the 10-year permanent one.",
  h1: "Renewing your TIE in Spain as a British resident: from the 5-year card to permanent residence",

  summary: [
    {
      text: "British residents covered by the Withdrawal Agreement hold one of two TIE cards. If you had lived in Spain for less than 5 years when it was issued, it's valid for 5 years. If you had more than 5 years, or permanent status, it's a 10-year card marked \"Permanente\".",
      sourceIds: ["es-brexit-guide"],
    },
    {
      text: "Moving from the 5-year card to permanent residence isn't automatic: you apply for a new residence document once you've lived legally in Spain for 5 years. Renewals are made at the police with form EX-23, your passport, the Modelo 790 código 012 fee form and a photo. GOV.UK adds that you must also renew when your personal details change.",
      sourceIds: ["es-brexit-guide", "govuk-tie"],
    },
  ],

  lastVerified: "2026-11-11", // oldest source check on this page

  keyFacts: [
    { label: "Temporary TIE", value: "Valid 5 years", sourceIds: ["es-brexit-guide"] },
    { label: "Permanent TIE", value: "Valid 10 years, marked \"Permanente\"", sourceIds: ["es-brexit-guide"] },
    { label: "When to renew", value: "In the 30 days before expiry (up to 90 days after accepted)", sourceIds: ["es-brexit-guide"] },
    { label: "Renewal form", value: "EX-23", sourceIds: ["es-brexit-guide"] },
    { label: "Fee form", value: "Modelo 790, código 012", sourceIds: ["es-brexit-guide"] },
    { label: "Travelling while it's pending", value: "Get an Autorización de Regreso", sourceIds: ["govuk-tie"] },
  ],

  visaOptions: [
    {
      name: "5-year card, now past 5 years of legal residence",
      bestFor: "Brits who moved to Spain not long before 2021 and got a temporary TIE.",
      requirement:
        "You can access permanent residence under Article 15 of the Withdrawal Agreement by applying for a new residence document. It's valid for 10 years and marked \"Permanente\". Apply at the police if you held a registration certificate or card before, or at the Oficina de Extranjería if you didn't.",
      notes: ["The police check your residence in their records. If those don't show the whole period, you hand in supporting documents at the Oficina de Extranjería."],
      sourceIds: ["es-brexit-guide"],
    },
    {
      name: "10-year permanent card",
      bestFor: "Long-term residents whose permanent TIE is nearing its end date.",
      requirement:
        "The document renews every 10 years. Spain's guide says that renewing late never means losing the right of permanent residence itself, but you still need a valid card to travel smoothly.",
      sourceIds: ["es-brexit-guide", "govuk-tie"],
    },
    {
      name: "Still on the green certificate",
      bestFor: "Residents who never swapped their old EU registration certificate.",
      requirement:
        "There is nothing to renew: you exchange the certificate for a TIE instead. Spain and the UK both recommend it, because the TIE is what exempts you from registering with the EU Entry/Exit System.",
      sourceIds: ["govuk-living-spain", "govuk-tie", "interior-tie-advice"],
    },
  ],

  recentChanges: [
    {
      text: "In June 2025 the Spanish and UK interior ministers urged British residents to get their TIE before the EU's Entry/Exit System started, estimating that about 50,000 British residents hadn't applied yet.",
      sourceIds: ["interior-tie-advice"],
    },
  ],

  steps: [
    {
      when: "A few months before the expiry date",
      title: "Check which card you hold",
      detail:
        "Look at the issue and expiry dates: 5 years apart means a temporary card, 10 years and the word \"Permanente\" mean a permanent one. If your 5 years of legal residence are complete, aim for the permanent card rather than another temporary one.",
      sourceIds: ["es-brexit-guide"],
    },
    {
      when: "Early",
      title: "Book your appointment",
      detail:
        "Make an appointment at your local foreigners' office (Oficina de Extranjería) or police station. GOV.UK warns that some British residents find appointments hard to get, so don't leave it to the last week.",
      sourceIds: ["govuk-tie"],
    },
    {
      when: "Before the appointment",
      title: "Fill in EX-23 and pay the fee",
      detail:
        "Complete form EX-23 and pay the card fee with Modelo 790, código 012, ticking the box that matches your case. Bring your valid passport and one photo.",
      sourceIds: ["es-brexit-guide"],
    },
    {
      when: "In the 30 days before expiry",
      title: "Renew at the police",
      detail:
        "Spain's Brexit guide says to renew in the 30 days before your card expires, and it also accepts renewals up to 90 days after expiry.",
      sourceIds: ["es-brexit-guide", "govuk-tie"],
    },
    {
      when: "If you must travel meanwhile",
      title: "Ask for an Autorización de Regreso",
      detail:
        "Leaving Spain while the renewal is being processed? Apply for this return authorisation, which lets you re-enter Spain.",
      sourceIds: ["govuk-tie"],
    },
    {
      when: "Whenever your details change",
      title: "Renew early after a change",
      detail:
        "A change to your personal details also means renewing the TIE, even before it expires.",
      sourceIds: ["govuk-tie"],
    },
  ],

  documents: [
    { item: "Form EX-23, completed and signed", sourceIds: ["es-brexit-guide"] },
    { item: "Valid passport (or a copy of the expired one with a renewal request)", sourceIds: ["es-brexit-guide"] },
    { item: "Modelo 790, código 012, paid, with the right box ticked", sourceIds: ["es-brexit-guide"] },
    { item: "One recent passport photo", sourceIds: ["es-brexit-guide"] },
    { item: "Proof of residence for any period missing from police records (permanent card)", sourceIds: ["es-brexit-guide"] },
    { item: "Autorización de Regreso, if you travel before the new card is ready", sourceIds: ["govuk-tie"] },
  ],

  costs: [
    { item: "Card fee (Modelo 790, código 012)", amount: "€12 in Spain's 2024 guide", note: "The guide states this for issuing the card and doesn't list a separate renewal amount; the 790 form shows the current fee.", sourceIds: ["es-brexit-guide"] },
  ],
  costNote: "Bring the paid 790-012 form to your appointment.",

  pitfalls: [
    {
      text: "Applying for another temporary card after 5 years. You can move to permanent residence instead, which gives you a 10-year card.",
      sourceIds: ["es-brexit-guide"],
    },
    {
      text: "Long stays outside Spain before you're permanent. Until then, your rights depend on spending at least 6 months of every 12 in Spain.",
      sourceIds: ["govuk-wa"],
    },
    {
      text: "Travelling with an expired card and no return authorisation. The TIE is what exempts you from EES registration at the border.",
      sourceIds: ["govuk-tie"],
    },
    {
      text: "Booking too late. Appointments can be hard to find, and the guide's renewal window starts 30 days before expiry.",
      sourceIds: ["govuk-tie", "es-brexit-guide"],
    },
  ],

  faqs: [
    {
      q: "How do I renew my TIE in Spain as a British resident?",
      a: "Book an appointment with the police or your Oficina de Extranjería, and bring form EX-23, your passport, the paid Modelo 790 código 012 fee form and a photo. Spain's Brexit guide says to renew in the 30 days before the card expires.",
      sourceIds: ["govuk-tie", "es-brexit-guide"],
    },
    {
      q: "What happens when my 5-year TIE expires?",
      a: "If you've lived legally in Spain for 5 years by then, you can apply for permanent residence and get a 10-year card marked \"Permanente\". It isn't automatic: you apply for the new document at the police, or at the Oficina de Extranjería if you never had a certificate or card before.",
      sourceIds: ["es-brexit-guide"],
    },
    {
      q: "Do I lose my residence if my permanent TIE expires?",
      a: "No. Spain's guide says that missing the renewal never means losing your right of permanent residence. Renew anyway, because the card is what proves your status, including at Schengen borders.",
      sourceIds: ["es-brexit-guide", "govuk-tie"],
    },
    {
      q: "Can I travel while my TIE renewal is being processed?",
      a: "Yes, if you get an Autorización de Regreso first. It's a document that lets you re-enter Spain while you wait for the new card.",
      sourceIds: ["govuk-tie"],
    },
    {
      q: "Do I need to renew my green certificate?",
      a: "No, it doesn't get renewed. Exchange it for a TIE instead, as the Spanish and UK governments recommend, since only the TIE shows you're exempt from the Entry/Exit System.",
      sourceIds: ["govuk-living-spain", "govuk-tie"],
    },
  ],

  sources: [
    { id: "es-brexit-guide", title: "Guía Brexit: derechos de residencia de los nacionales del Reino Unido (September 2024)", publisher: "Ministry of Inclusion, Social Security and Migration (Spain)", url: "https://www.inclusion.gob.es/documents/20121/1013077/240910%20Guia%20brexit%20actualizada%20_final.pdf", official: true, accessed: ACCESSED },
    { id: "govuk-tie", title: "Spain: registering as a resident and getting a TIE (22 December 2025)", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/spain-registering-as-a-resident-and-getting-a-tie", official: true, accessed: ACCESSED },
    { id: "govuk-living-spain", title: "Living in Spain (updated 3 July 2026)", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/living-in-spain", official: true, accessed: ACCESSED },
    { id: "govuk-wa", title: "The Withdrawal Agreement: what UK nationals need to know about citizens' rights", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/the-withdrawal-agreement-what-uk-nationals-need-to-know-about-citizens-rights", official: true, accessed: "2026-11-11" },
    { id: "interior-tie-advice", title: "España y Reino Unido recomiendan a los británicos residentes que obtengan su TIE (26 June 2025)", publisher: "Ministry of the Interior (Spain)", url: "https://www.interior.gob.es/opencms/en/detail-pages/article/Espana-y-Reino-Unido-recomiendan-a-los-britanicos-residentes-en-territorio-espanol-que-obtengan-su-tarjeta-de-identidad-de-extranjero/", official: true, accessed: ACCESSED },
  ],

  appPitch:
    "Relocate+ puts your TIE expiry date in your agenda with a reminder before the 30-day renewal window opens, and keeps your passport, EX-23 and fee receipt in your document vault.",
  related: ["living-in-spain-after-brexit", "spain-tie-card", "empadronamiento-spain-padron", "moving-back-to-uk-from-spain"],
};
