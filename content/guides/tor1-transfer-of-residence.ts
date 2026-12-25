import type { Guide } from "@/lib/guides/types";

const ACCESSED = "2026-12-09";

export const tor1TransferOfResidence: Guide = {
  slug: "tor1-form-transfer-of-residence-relief",
  status: "published",
  datePublished: "2026-12-09",
  fromCode: "INT",
  toCode: "GB",
  fromName: "abroad",
  toName: "ToR1 form",
  kind: "topic",
  labels: { visas: "Who can claim the relief", costs: "Duty and VAT" },

  title: "ToR1 Form: How to Claim Transfer of Residence Relief (2027)",
  description:
    "How to fill in HMRC's ToR1 application when moving back to the UK from Spain, Portugal or anywhere abroad: who qualifies, what to list, agents and the URN.",
  h1: "ToR1 form: how to claim Transfer of Residence relief and bring your belongings to the UK tax-free",

  summary: [
    {
      text: "ToR1 is HMRC's application for Transfer of Residence relief. When you move your home to the UK, it lets you bring your household goods, car and pets in without paying import duty or VAT. It's the form people mean when they ask which form to fill in when returning to the UK from Spain or Portugal.",
      sourceIds: ["govuk-tor", "govuk-tor1", "govuk-moving"],
    },
    {
      text: "To qualify you need to have lived outside the UK for at least 12 months in a row, have owned and used the goods for at least 6 months, and make the UK your main home. Apply online before the goods are shipped: approval gives you a unique reference number (URN) that goes on the customs declaration.",
      sourceIds: ["govuk-tor", "govuk-tor1"],
    },
  ],

  lastVerified: ACCESSED,

  keyFacts: [
    { label: "Time lived abroad", value: "At least 12 consecutive months", sourceIds: ["govuk-tor"] },
    { label: "Ownership of the goods", value: "Owned and used for 6 months or more", sourceIds: ["govuk-tor"] },
    { label: "When to apply", value: "Before your belongings are shipped", sourceIds: ["govuk-tor", "govuk-tor1"] },
    { label: "Import window", value: "Within 12 months of moving, in one or more loads", sourceIds: ["govuk-tor"] },
    { label: "After import", value: "No selling, lending or hiring out for 12 months", sourceIds: ["govuk-tor", "govuk-cpc"] },
    { label: "Customs procedure code", value: "40 00 C01", sourceIds: ["govuk-tor"] },
  ],

  visaOptions: [
    {
      name: "Moving your home to the UK",
      bestFor: "British citizens moving back, and anyone else making the UK their main home.",
      requirement:
        "You need 12 consecutive months living outside the UK, goods you've owned and used for at least 6 months, and the intention to use them the same way in the UK. Only private individuals can claim, not companies or trusts.",
      sourceIds: ["govuk-tor"],
    },
    {
      name: "Moving to marry or form a civil partnership",
      bestFor: "People coming to the UK for a wedding or civil partnership.",
      requirement:
        "The 6-month ownership rule doesn't apply. Goods can arrive from 2 months before the ceremony until 4 months after it, and some people declare them with a special procedure code instead of a ToR1.",
      sourceIds: ["govuk-tor"],
    },
    {
      name: "Coming to study full time",
      bestFor: "Students moving to the UK.",
      requirement:
        "The ownership rule doesn't apply either. A student who stays on after graduating can apply, and import the goods, within 12 months of graduation.",
      sourceIds: ["govuk-tor"],
    },
  ],

  steps: [
    {
      when: "As soon as your move date is set",
      title: "Check you qualify",
      detail:
        "Count your months abroad (12 in a row), check how long you've owned each item (6 months), and leave out goods from a second or holiday home, which don't qualify.",
      sourceIds: ["govuk-tor"],
    },
    {
      when: "While you pack",
      title: "Write your list of goods",
      detail:
        "A typed list, a spreadsheet or a photo of a handwritten list is fine. Group similar things and estimate numbers, for example kitchen items. HMRC says you don't need to give original costs, current values or brands, or a photo of every item.",
      sourceIds: ["govuk-tor1"],
    },
    {
      when: "Before you apply",
      title: "Gather proof of both addresses",
      detail:
        "You need a document from the last 6 months showing your usual address abroad, and one from the last 3 months showing your UK address, such as a bank statement, utility bill or rental agreement. No UK address yet? A statement from the person you'll stay with, or evidence of temporary accommodation, is accepted.",
      sourceIds: ["govuk-tor1"],
    },
    {
      when: "Before shipping",
      title: "Submit the ToR1 online",
      detail:
        "Sign in, or create sign-in details, and upload your lists as PDF scans or JPEG photos. You can add to an application later, but you can't amend it once submitted. An agent applying for you needs a signed letter of authority.",
      sourceIds: ["govuk-tor1"],
    },
    {
      when: "After approval",
      title: "Pass the URN to your removal firm",
      detail:
        "Give your agent the URN, a description of the goods under relief, any excluded or restricted goods, and the procedure code 40 00 C01. A car needs the same reference number on its own import declaration.",
      sourceIds: ["govuk-tor", "govuk-vehicle-declaration"],
    },
    {
      when: "Within 12 months of moving",
      title: "Bring everything in",
      detail:
        "Goods can come in several shipments. Things you carry yourself in your baggage or car can usually be declared just by walking through or by telling the officer; show your approval if you're asked.",
      sourceIds: ["govuk-tor"],
    },
    {
      when: "If you were charged anyway",
      title: "Claim the money back",
      detail:
        "You can still claim relief late. Once it's granted, ask for a refund with form C285, or C82 if you paid through the Online Service for Passengers.",
      sourceIds: ["govuk-tor"],
    },
  ],

  documents: [
    { item: "Passport", sourceIds: ["govuk-tor1"] },
    { item: "List of your goods, as a typed list, spreadsheet or photo of a handwritten list", sourceIds: ["govuk-tor1"] },
    { item: "Proof of your address abroad dated within the last 6 months", sourceIds: ["govuk-tor1"] },
    { item: "Proof of your UK address dated within the last 3 months", sourceIds: ["govuk-tor1"] },
    { item: "Health certificate or pet passport for each animal (can be added later)", sourceIds: ["govuk-tor1"] },
    { item: "Vehicle details: year, make, model, VIN or chassis number, registration and purchase date", sourceIds: ["govuk-tor1"] },
    { item: "Signed letter of authority, if an agent applies for you", sourceIds: ["govuk-tor1"] },
  ],

  costs: [
    { item: "Duty and VAT on qualifying goods once approved", amount: "None", sourceIds: ["govuk-tor", "govuk-moving"] },
    { item: "Goods that don't meet the conditions", amount: "Duty and VAT", sourceIds: ["govuk-tor"] },
    { item: "Alcohol and tobacco", amount: "Excise Duty", note: "Excluded from the relief.", sourceIds: ["govuk-tor", "govuk-moving"] },
  ],
  costNote: "VAT on goods without relief is worked out on their value plus shipping, insurance and any duty.",

  pitfalls: [
    {
      text: "Shipping before approval. Without a valid URN on the declaration, you may be billed import duties and administration charges on your own goods.",
      sourceIds: ["govuk-tor"],
    },
    {
      text: "Expecting to fix mistakes later. Once the ToR1 is submitted you can add to it, but not change what you've entered.",
      sourceIds: ["govuk-tor1"],
    },
    {
      text: "Packing the wine collection. Alcohol, tobacco, commercial vehicles and non-portable work equipment are never covered.",
      sourceIds: ["govuk-tor"],
    },
    {
      text: "Selling the car straight away. Goods brought in under relief can't be sold, lent, hired out or used as security for 12 months.",
      sourceIds: ["govuk-tor", "govuk-cpc"],
    },
    {
      text: "Assuming firearms or protected species are fine because they're yours. Restricted goods still need their licences.",
      sourceIds: ["govuk-tor"],
    },
  ],

  faqs: [
    {
      q: "What is a ToR1 form?",
      a: "ToR1 is HMRC's online application for Transfer of Residence relief. You use it to claim relief from customs charges on your personal belongings and other goods when you move your home to the UK, and you can declare the goods before they're shipped. GOV.UK sometimes calls it form ToR01; it's the same application.",
      sourceIds: ["govuk-tor1", "govuk-moving"],
    },
    {
      q: "Can my removal company fill in the ToR1 for me?",
      a: "Yes. An agent can apply on your behalf, but they need a letter of authority signed by you confirming they're allowed to act for you. You may also need to upload images of your lists of items; HMRC says PDF scans or JPEG photos usually work best.",
      sourceIds: ["govuk-tor1"],
    },
    {
      q: "Can I change my ToR1 application after sending it?",
      a: "According to HMRC's answer on its community forum, you can add to an application after submitting it, but you can't amend what you've already sent. To withdraw an application, contact HMRC or the National Clearance Hub.",
      sourceIds: ["hmrc-forum-tor"],
    },
    {
      q: "Which form do I need when returning to the UK from Spain?",
      a: "Form ToR1, HMRC's application for Transfer of Residence relief. It covers your furniture, personal belongings, car and pets if you've lived outside the UK for 12 months in a row. Apply online before your goods are shipped from Spain.",
      sourceIds: ["govuk-tor", "govuk-tor1"],
    },
    {
      q: "How detailed does the ToR1 list have to be?",
      a: "Not very. You can group items, estimate quantities such as kitchenware, and skip prices, values and brands. A typed list, spreadsheet or photo of a handwritten list is accepted, and you don't need a photo of each item.",
      sourceIds: ["govuk-tor1"],
    },
    {
      q: "Can I apply for ToR relief after my things have arrived?",
      a: "Yes, late claims are possible if you were eligible. When relief is granted after you've already paid, you can ask for the money back with form C285, or form C82 for payments made through the Online Service for Passengers.",
      sourceIds: ["govuk-tor"],
    },
    {
      q: "Do I need a ToR1 for my car?",
      a: "Yes, a car qualifies for the relief once HMRC approves your ToR1. HMRC then sends a letter with your reference number, which you include when you make the vehicle's import declaration.",
      sourceIds: ["govuk-tor", "govuk-vehicle-declaration"],
    },
    {
      q: "Do I need a ToR1 when moving from the EU to Northern Ireland?",
      a: "No. Moves from the EU to Northern Ireland don't need Transfer of Residence relief. It applies to Northern Ireland only when you're moving there from outside the EU.",
      sourceIds: ["govuk-tor", "govuk-tor1"],
    },
  ],

  sources: [
    { id: "govuk-tor", title: "Transfer of residence to the UK (updated 12 November 2025)", publisher: "GOV.UK (HM Revenue & Customs)", url: "https://www.gov.uk/guidance/transfer-of-residence-to-great-britain", official: true, accessed: ACCESSED },
    { id: "govuk-tor1", title: "Application for transfer of residence relief (ToR1) (updated 12 November 2025)", publisher: "GOV.UK (HM Revenue & Customs)", url: "https://www.gov.uk/guidance/application-for-transfer-of-residence-relief-tor1", official: true, accessed: ACCESSED },
    { id: "hmrc-forum-tor", title: "Queries for TOR application (HMRC answer)", publisher: "HMRC Community Forum", url: "https://community.hmrc.gov.uk/customerforums/ie/fd9b7ac7-686f-ef11-a4e5-6045bd0c9308", official: false, accessed: "2026-12-25" },
    { id: "govuk-moving", title: "Moving personal belongings to the UK", publisher: "GOV.UK", url: "https://www.gov.uk/moving-to-uk", official: true, accessed: ACCESSED },
    { id: "govuk-vehicle-declaration", title: "Importing vehicles into the UK: making an import declaration", publisher: "GOV.UK", url: "https://www.gov.uk/importing-vehicles-into-the-uk/making-import-declaration", official: true, accessed: ACCESSED },
    { id: "govuk-cpc", title: "Additional Procedure Code C-Series (Appendix 2A): C01", publisher: "GOV.UK (HM Revenue & Customs)", url: "https://www.gov.uk/government/publications/appendix-2-de-111-additional-procedure-codes-of-the-customs-declaration-service-cds/additional-procedure-code-c-series-appendix-2a", official: true, accessed: ACCESSED },
  ],

  appPitch:
    "Relocate+ keeps your ToR1 approval, address proofs and goods list in your document vault, and puts the 12-month import window in your agenda so nothing arrives too late.",
  related: ["moving-back-to-uk-from-spain", "moving-back-to-uk-from-portugal", "living-in-spain-after-brexit", "moving-abroad-with-a-dog-or-cat"],
};
