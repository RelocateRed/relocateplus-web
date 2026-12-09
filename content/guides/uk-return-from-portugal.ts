import type { Guide } from "@/lib/guides/types";

const ACCESSED = "2026-12-09";

export const ukReturnFromPortugal: Guide = {
  slug: "moving-back-to-uk-from-portugal",
  status: "published",
  datePublished: "2026-12-09",
  fromCode: "PT",
  toCode: "GB",
  fromName: "Portugal",
  toName: "Moving back to the UK",
  kind: "topic",
  labels: { visas: "Who can come back, and how", costs: "What it can cost" },

  title: "Moving Back to the UK from Portugal (2026): Checklist for Brits",
  description:
    "Leaving the Algarve, Lisbon or anywhere in Portugal for the UK: your Finanças address, tax representative, S1, ToR1 relief, NHS, pets and UK tax.",
  h1: "Moving back to the UK from Portugal: what to sort out in Portugal and in the UK",

  summary: [
    {
      text: "Moving back from Portugal has two halves. In Portugal, tell the Tax Authority (Finanças) your new address abroad within 60 days, keep a tax representative or electronic notifications if you still own property or a car there, and cancel your S1 if the NHS funds your healthcare.",
      sourceIds: ["at-address", "at-representative", "govuk-living-pt"],
    },
    {
      text: "In the UK, apply to HMRC with form ToR1 before your belongings are shipped so they arrive free of duty and VAT, register with a GP, and expect to be UK tax resident again. A partner who isn't British or settled needs a family visa first.",
      sourceIds: ["govuk-tor", "govuk-tor1", "govuk-nhs-return", "govuk-tax-return", "govuk-returning"],
    },
  ],

  lastVerified: "2026-11-11", // oldest source check on this page

  keyFacts: [
    { label: "New address to Finanças", value: "Within 60 days when you stop being resident", sourceIds: ["at-address"] },
    { label: "Still own a home or car in Portugal?", value: "Tax representative or electronic notifications needed", sourceIds: ["at-representative"] },
    { label: "Belongings duty-free", value: "Form ToR1, approved before shipping", sourceIds: ["govuk-tor", "govuk-tor1"] },
    { label: "Deadline to bring belongings", value: "12 months after you move back", sourceIds: ["govuk-tor"] },
    { label: "Dog tapeworm treatment", value: "24 to 120 hours before arrival", sourceIds: ["govuk-pets-tapeworm"] },
    { label: "Portuguese residence", value: "Kept until long absences end it", sourceIds: ["govuk-wa"] },
  ],

  visaOptions: [
    {
      name: "You hold a British passport",
      bestFor: "British citizens returning from Portugal.",
      requirement:
        "No visa is needed to come back. British citizens, including dual nationals, must travel to the UK on a valid British passport or a certificate of entitlement.",
      sourceIds: ["govuk-travel-pt", "govuk-returning"],
    },
    {
      name: "Your partner or children aren't British",
      bestFor: "Portuguese or other non-British family coming with you.",
      requirement:
        "Relatives who already hold UK citizenship or settled status can move freely. Anyone else, a future spouse included, has to get a family visa before travelling.",
      sourceIds: ["govuk-returning"],
    },
    {
      name: "You still own property or a car in Portugal",
      bestFor: "People keeping a house in Portugal or renting it out after they leave.",
      requirement:
        "Owning Portuguese real estate or a vehicle registered there keeps you in a tax relationship with Portugal. The Tax Authority then expects you to appoint a tax representative or join an electronic notification channel within 15 days.",
      notes: ["If you're self-employed in Portugal as a non-EU resident, a tax representative is required even with electronic notifications."],
      sourceIds: ["at-representative"],
    },
  ],

  steps: [
    {
      when: "Before you book a removal firm",
      title: "Apply to HMRC with form ToR1",
      detail:
        "Transfer of Residence relief needs HMRC's approval before you claim it. The online form asks for a list of what you're bringing, proof of your Portuguese address from the last 6 months and proof of your UK address. Approval gives you a reference number (URN) for the customs declaration.",
      sourceIds: ["govuk-tor", "govuk-tor1"],
    },
    {
      when: "Before you leave Portugal",
      title: "Cancel your S1",
      detail:
        "If your Portuguese state healthcare is paid for by the NHS through an S1, ask the NHS Overseas Healthcare Team to cancel it.",
      sourceIds: ["govuk-living-pt"],
    },
    {
      when: "Within 60 days of leaving",
      title: "Give Finanças your UK address",
      detail:
        "Changing your address from Portugal to abroad also changes your tax status from resident to non-resident, and the Tax Authority allows 60 days for that. You can file it on the Portal das Finanças through e-balcão, or at a tax office or Loja do Cidadão by appointment, with your passport and proof of your new address.",
      sourceIds: ["at-address"],
    },
    {
      when: "Within 15 days, if you keep a home or car",
      title: "Arrange a tax representative or e-notifications",
      detail:
        "Appoint a representative on the Portal das Finanças (they confirm the appointment themselves), or sign up for the Portal's electronic notifications or ViaCTT. This applies while you own real estate or a vehicle in Portugal, have a Portuguese employment contract or work for yourself there.",
      sourceIds: ["at-representative"],
    },
    {
      when: "3 weeks or more before travelling with a pet",
      title: "Check your pet's documents",
      detail:
        "The microchip must come before the rabies vaccine, and travel can only start 21 full days after a first vaccination. Dogs need tapeworm treatment from a vet between 24 and 120 hours before entering Great Britain, written into their passport or health certificate.",
      sourceIds: ["govuk-pets", "govuk-pets-tapeworm"],
    },
    {
      when: "On arrival with a Portuguese car",
      title: "Declare the car within 14 days",
      detail:
        "Notify HMRC of a permanently imported vehicle within 14 days (NOVA), then get it approved, registered and taxed with DVLA and insured before you use it on the road.",
      sourceIds: ["govuk-vehicles"],
    },
    {
      when: "Your first weeks in the UK",
      title: "Sign up with a GP",
      detail:
        "Register with a local GP practice. When you're first treated, show two documents proving you've come back to live, for example a UK tenancy or a council tax bill, or evidence you gave up your home or job in Portugal.",
      sourceIds: ["govuk-nhs-return"],
    },
  ],

  documents: [
    { item: "Valid British passport (or certificate of entitlement) for each British traveller", sourceIds: ["govuk-travel-pt"] },
    { item: "Proof of your Portuguese address dated within the last 6 months, for the ToR1", sourceIds: ["govuk-tor1"] },
    { item: "Proof of your UK address from the last 3 months, or a statement from the person you'll live with", sourceIds: ["govuk-tor1"] },
    { item: "List of the belongings you're bringing (a typed list, spreadsheet or photo of a handwritten list)", sourceIds: ["govuk-tor1"] },
    { item: "Passport or ID and proof of your UK address, for the Finanças address change", sourceIds: ["at-address"] },
    { item: "Tax representative's acceptance declaration, if you appoint one", sourceIds: ["at-address", "at-representative"] },
    { item: "Pet passport or health certificate with microchip, rabies vaccine and tapeworm treatment", sourceIds: ["govuk-pets", "govuk-pets-tapeworm"] },
    { item: "Vehicle details (make, model, VIN, registration, purchase date) if you bring a car", sourceIds: ["govuk-tor1"] },
  ],

  costs: [
    { item: "Duty and VAT on your belongings, with approved ToR relief", amount: "None", sourceIds: ["govuk-tor", "govuk-moving"] },
    { item: "Belongings brought in without relief", amount: "Customs Duty and VAT", sourceIds: ["govuk-moving"] },
    { item: "Wine, spirits and tobacco in your removal", amount: "Excise Duty", note: "Never covered by ToR relief.", sourceIds: ["govuk-tor", "govuk-moving"] },
    { item: "Emergency (A&E) treatment in the UK", amount: "Free", sourceIds: ["govuk-nhs-return"] },
  ],
  costNote: "Relief only covers goods that meet every condition; anything else is charged duty and VAT when it is imported.",

  tax: [
    {
      text: "Once you're living in the UK again you're normally UK tax resident, and from then on taxed on income and gains wherever they arise. When you've been away for a full tax year or more, the year you return is usually split, so foreign income earned before you came back isn't taxed in the UK.",
      sourceIds: ["govuk-tax-return", "govuk-residence"],
    },
    {
      text: "Back within 5 years? If you were UK resident in at least 4 of the 7 tax years before you left, some income and gains from your time in Portugal may still be taxable in the UK, although employment income isn't.",
      sourceIds: ["govuk-tax-return"],
    },
    {
      text: "A double taxation agreement between the UK and Portugal stops the same income being taxed by both countries.",
      sourceIds: ["govuk-living-pt"],
    },
  ],

  family: [
    {
      text: "Children aged 17 and under who travel out of Portugal without a parent or legal guardian need a letter of authority. Non-British family members need UK citizenship, settled status or a family visa to move with you.",
      sourceIds: ["govuk-living-pt", "govuk-returning"],
    },
  ],

  pitfalls: [
    {
      text: "Forgetting Finanças. If you still own a home or car in Portugal and have neither a tax representative nor electronic notifications, you can miss letters from the Tax Authority.",
      sourceIds: ["at-representative"],
    },
    {
      text: "Booking the removal van before the ToR1 is approved. Customs needs the reference number, or you may be charged on your own furniture.",
      sourceIds: ["govuk-tor"],
    },
    {
      text: "Selling things you imported duty-free in your first year back. Relief goods can't be sold, lent or hired out for 12 months.",
      sourceIds: ["govuk-tor"],
    },
    {
      text: "Losing your Portuguese residence by accident. Before permanent residence you need at least 6 months a year in Portugal; with permanent residence, more than 5 years in a row away ends it.",
      sourceIds: ["govuk-wa"],
    },
  ],

  faqs: [
    {
      q: "What do I need to do in Portugal before moving back to the UK?",
      a: "Cancel your S1 if you have one, and give the Tax Authority (Finanças) your new address abroad within 60 days. If you keep a property or a car in Portugal, also appoint a tax representative or sign up for electronic notifications within 15 days.",
      sourceIds: ["govuk-living-pt", "at-address", "at-representative"],
    },
    {
      q: "Do I need a tax representative in Portugal after I leave?",
      a: "Only while you have a tax relationship with Portugal, such as owning a home or a vehicle there, working there or being self-employed there. Then you appoint a representative or, where it's accepted, join the Portal das Finanças electronic notifications or ViaCTT.",
      sourceIds: ["at-representative"],
    },
    {
      q: "Can I bring my furniture back from Portugal without paying tax?",
      a: "Yes, with Transfer of Residence relief: you must have lived outside the UK for 12 months in a row and owned and used the goods for at least 6 months. Get the ToR1 approved before shipping and bring everything within 12 months.",
      sourceIds: ["govuk-tor", "govuk-tor1"],
    },
    {
      q: "Can I use the NHS as soon as I'm back from Portugal?",
      a: "Yes. Once you've returned to live in the UK you can use the NHS like any other resident. Register with a GP and keep two documents that show you've moved back.",
      sourceIds: ["govuk-health-pt", "govuk-nhs-return"],
    },
    {
      q: "Will I keep my Portuguese residence card if I move back?",
      a: "For a while. Under the Withdrawal Agreement, temporary residence needs at least 6 months a year in Portugal, while permanent residence is only lost after more than 5 years in a row outside Portugal.",
      sourceIds: ["govuk-wa"],
    },
  ],

  sources: [
    { id: "govuk-tor", title: "Transfer of residence to the UK (updated 12 November 2025)", publisher: "GOV.UK (HM Revenue & Customs)", url: "https://www.gov.uk/guidance/transfer-of-residence-to-great-britain", official: true, accessed: ACCESSED },
    { id: "govuk-tor1", title: "Application for transfer of residence relief (ToR1) (updated 12 November 2025)", publisher: "GOV.UK (HM Revenue & Customs)", url: "https://www.gov.uk/guidance/application-for-transfer-of-residence-relief-tor1", official: true, accessed: ACCESSED },
    { id: "govuk-moving", title: "Moving personal belongings to the UK", publisher: "GOV.UK", url: "https://www.gov.uk/moving-to-uk", official: true, accessed: ACCESSED },
    { id: "govuk-living-pt", title: "Living in Portugal (updated 10 July 2026)", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/living-in-portugal", official: true, accessed: ACCESSED },
    { id: "govuk-travel-pt", title: "Portugal travel advice: entry requirements", publisher: "GOV.UK (FCDO)", url: "https://www.gov.uk/foreign-travel-advice/portugal/entry-requirements", official: true, accessed: ACCESSED },
    { id: "govuk-health-pt", title: "Healthcare for UK nationals living in Portugal", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/healthcare-in-portugal-including-madeira", official: true, accessed: ACCESSED },
    { id: "at-address", title: "Alteração de morada – cidadãos estrangeiros (September 2026)", publisher: "Autoridade Tributária e Aduaneira (Portal das Finanças)", url: "https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/Alteracao_morada_cidadaos_estrangeiros.pdf", official: true, accessed: ACCESSED },
    { id: "at-representative", title: "Leaving Portugal or living abroad: appoint a tax representative", publisher: "Autoridade Tributária e Aduaneira (Portal das Finanças)", url: "https://info.portaldasfinancas.gov.pt/en/tax-information/leaving-portugal-or-living-abroad/appoint-a-tax-representative/Pages/default.aspx", official: true, accessed: ACCESSED },
    { id: "govuk-returning", title: "Returning to the UK", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/returning-to-the-uk", official: true, accessed: "2026-11-11" },
    { id: "govuk-tax-return", title: "Tax if you return to the UK", publisher: "GOV.UK", url: "https://www.gov.uk/tax-return-uk", official: true, accessed: "2026-11-11" },
    { id: "govuk-residence", title: "Tax on foreign income: UK residence and tax", publisher: "GOV.UK", url: "https://www.gov.uk/tax-foreign-income/residence", official: true, accessed: "2026-11-11" },
    { id: "govuk-nhs-return", title: "Using the NHS when you return to live in the UK", publisher: "GOV.UK (Department of Health and Social Care)", url: "https://www.gov.uk/guidance/using-the-nhs-when-you-return-to-live-in-the-uk", official: true, accessed: "2026-11-11" },
    { id: "govuk-pets", title: "Bringing your pet dog, cat or ferret to Great Britain", publisher: "GOV.UK", url: "https://www.gov.uk/bring-pet-to-great-britain", official: true, accessed: "2026-11-11" },
    { id: "govuk-pets-tapeworm", title: "Bringing your pet to Great Britain: tapeworm treatment for dogs", publisher: "GOV.UK", url: "https://www.gov.uk/bring-pet-to-great-britain/tapeworm-treatment-dogs", official: true, accessed: "2026-11-11" },
    { id: "govuk-vehicles", title: "Importing vehicles into the UK", publisher: "GOV.UK", url: "https://www.gov.uk/importing-vehicles-into-the-uk", official: true, accessed: "2026-11-11" },
    { id: "govuk-wa", title: "The Withdrawal Agreement: what UK nationals need to know about citizens' rights", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/the-withdrawal-agreement-what-uk-nationals-need-to-know-about-citizens-rights", official: true, accessed: "2026-11-11" },
  ],

  appPitch:
    "Relocate+ lines up both halves of your move back: the 60-day Finanças deadline, your ToR1 and the dog's tapeworm window in one agenda, with your HMRC approval, pet papers and proof of address in your document vault.",
  related: ["tor1-form-transfer-of-residence-relief", "living-in-portugal-after-brexit", "moving-back-to-uk-from-spain", "how-to-get-nif-portugal", "moving-abroad-with-a-dog-or-cat"],
};
