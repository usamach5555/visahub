/**
 * Short FAQs for the news-style guides. Each answer repeats only what the
 * matching guide already states and sources; nothing here adds new claims.
 */
export interface GuideFaq {
  question: string;
  answer: string;
}

export const GUIDE_FAQS: Record<string, GuideFaq[]> = {
  "qatar-free-visa-on-arrival-pakistan-india-thailand": [
    {
      question: "Is the free Qatar visa on arrival open for Pakistanis in December 2026?",
      answer:
        "Qatar's Ministry of Interior lists a free tourist visa on arrival of up to 30 days for Pakistani, Indian and Thai passport holders. Pakistani media reported on 5 December 2026 that some travellers were refused entry at Doha, and we found no official statement explaining it, so confirm with your airline before you travel.",
    },
    {
      question: "What conditions apply to the free visa on arrival?",
      answer:
        "Reports list a passport valid for at least three months (older wording said six), a confirmed return ticket, valid health insurance and a confirmed hotel booking made through the Discover Qatar website. The stay may be limited to the hotel booking dates.",
    },
    {
      question: "Do Pakistanis need QAR 5,000 or a polio certificate?",
      answer:
        "That was reported for the older arrangement, and one Ministry of Interior page for Pakistani travellers also mentions financial proof and a polio certificate for people flying directly from Pakistan. We could not confirm which apply to the new category, so check the Ministry page.",
    },
  ],
  "dubai-residence-visa-renewal-grace-period-fines": [
    {
      question: "How long is the grace period after a Dubai residence visa expires?",
      answer:
        "Secondary guides citing GDRFA give 60 days for private-sector employees, government employees and family members on a standard visa, and 180 days for Golden Visa and Green Visa holders. Check the GDRFA service page for your exact visa type.",
    },
    {
      question: "How much is the overstay fine in Dubai?",
      answer:
        "The reported fine is AED 50 per day, starting the day after the grace period ends. Renewing inside the grace period means no overstay fine.",
    },
    {
      question: "Can I renew a Dubai residence visa on WhatsApp?",
      answer:
        "Since 7 December 2026, Dubai residents and sponsors can renew or cancel a residence permit through GDRFA's Salama service on WhatsApp (04 313 9999) for eligible applications only. Normal checks still apply.",
    },
  ],
  "uae-visit-visa-pakistan-status-december-2026": [
    {
      question: "Is there a UAE visa ban on Pakistanis?",
      answer:
        "Both governments have repeatedly said there is no official ban, and we found no published UAE policy. Applicants nevertheless report delays, extra screening and many refusals.",
    },
    {
      question: "How do Pakistanis apply for a UAE visit visa?",
      answer:
        "Reports say visit visas resumed around 1 to 2 August 2026 for applicants using registered travel agents, or a sponsor in the UAE. Individual applicants generally cannot apply on their own for an ordinary visit visa.",
    },
    {
      question: "Are UAE transit visas available to Pakistanis?",
      answer:
        "On 11 December 2026 Emirates support reportedly told a passenger that UAE immigration was not issuing the visa Pakistani nationals need for a Dubai stopover. This is a secondhand report, and no formal announcement has been found.",
    },
  ],
  "eu-entry-exit-system-uae-advisory-airport-queues": [
    {
      question: "What did the UAE advise travellers to Europe on 21 December 2026?",
      answer:
        "The UAE Ministry of Foreign Affairs advised citizens and residents travelling to Europe to allow extra airport time because of the EU's new biometric border checks, which could cause long queues and missed connections.",
    },
    {
      question: "What does the Entry/Exit System collect?",
      answer:
        "According to the report, it replaces manual passport stamping for eligible non-EU travellers with digital records, collecting facial images and fingerprints at first registration and verifying them on later entries and exits.",
    },
    {
      question: "How can I avoid missing my connection in Europe?",
      answer:
        "The advice is to arrive early, be ready for biometric registration on your first entry, avoid tight connections at the first Schengen airport and monitor airline and airport updates. A single protected ticket is safer than separate tickets.",
    },
  ],
  "kuwait-work-visa-pakistanis-status-2026": [
    {
      question: "Is Kuwait work visa open for Pakistanis?",
      answer:
        "Pakistan's government said in May 2025 that Kuwait lifted its 19-year visa ban and resumed work, family, visit, dependent, tourist and commercial visas. A labour agreement was reportedly under preparation, and we found no confirmation that it has been signed.",
    },
    {
      question: "How do I get a Kuwait work visa?",
      answer:
        "A registered Kuwaiti employer requests the work permit through the Public Authority for Manpower (PAM), and you complete the medical and document steps. You cannot simply buy a work visa from an agent.",
    },
    {
      question: "How can I avoid Kuwait visa scams?",
      answer:
        "Be cautious of visit visas sold as work visas, guaranteed visas or jobs, large payments before a written offer, agents holding your passport, and special quota claims. Report suspect agents to the Bureau of Emigration and Overseas Employment.",
    },
  ],
  "us-immigrant-visa-pause-ended-pakistan-visa-bond": [
    {
      question: "Is the US immigrant visa pause for Pakistan still in effect?",
      answer:
        "The State Department reportedly said the pause, which began on 21 January 2026 for 75 countries including Pakistan, was no longer in effect as of 21 August 2026 after a court ruling. Normal eligibility, vetting and public-charge checks still apply.",
    },
    {
      question: "Does the US visa bond apply to Pakistanis?",
      answer:
        "Dawn and the Express Tribune reported that Pakistan is not on the list of 50 countries covered by the permanent visa bond programme, which can require a refundable bond of $10,000 to $20,000 for B-1 and B-2 visas. Check again before you apply, since lists can change.",
    },
    {
      question: "Were tourist and student visas affected by the pause?",
      answer:
        "No. The pause applied to immigrant visas. Non-immigrant visas such as tourist, student and work visas were not part of it.",
    },
  ],
  "pak-id-online-passport-visa-services-overseas-pakistanis-2027": [
    {
      question: "What changes for overseas Pakistanis on 1 January 2027?",
      answer:
        "Business Recorder, Dawn and Daily Pakistan report that NADRA and passport offices abroad will stop routine public services from 1 January 2027 and move them to the Pak ID platform and app, keeping offices open only for two designated categories and emergency cases.",
    },
    {
      question: "How much is a NICOP for Pakistanis in the Middle East?",
      answer:
        "ProPakistani (July 2026) lists Zone B (Middle East and Africa) at USD 20 normal, USD 30 urgent and USD 40 executive for a new Smart NICOP, with processing of 31, 23 and 9 days. Confirm the fee in the Pak ID app before paying.",
    },
    {
      question: "Is there a NADRA helpline for overseas Pakistanis?",
      answer:
        "Dawn reports NADRA introduced a dedicated UAN, 111-092-786, and quadrupled its service agents in December 2026. Complaints can also be lodged by email, NADRA's online portal or the Pak ID app.",
    },
  ],
  "qatar-family-residence-visa-salary-documents-2026": [
    {
      question: "What salary do I need to sponsor my family in Qatar?",
      answer:
        "Secondary guides report QAR 10,000 a month, or QAR 6,000 if your employer provides family housing shown in your contract, plus a valid Qatar ID and a technical, specialised or non-labour profession. Confirm on Metrash.",
    },
    {
      question: "How do I apply for a Qatar family residence visa?",
      answer:
        "Apply through the Metrash app or Ministry of Interior e-services. After arrival the family completes a medical test, biometrics and Qatar ID issuance.",
    },
    {
      question: "What is the difference between a family residence visa and a family visit visa?",
      answer:
        "A residence visa lets the family live in Qatar and leads to a Qatar ID. A visit visa is for a short stay, does not give a Qatar ID and does not allow work.",
    },
  ],
  "qatar-visit-visa-hayya-family-visit-companion": [
    {
      question: "How do I apply for a Qatar family visit visa?",
      answer:
        "A resident can apply online through Metrash or the Ministry of Interior website: Visa, Issue Visa, Family Visit, Family Visit Application. Each person, including infants, needs their own visa and health insurance.",
    },
    {
      question: "How much is the Qatar family visit visa fee?",
      answer:
        "Qatar Living says official family-visit sources do not publish the government fee, so we do not quote one. Check the amount shown in the Ministry service when you apply.",
    },
    {
      question: "What is the Qatar A4 companion visa?",
      answer:
        "Outlets report it is for companions of GCC citizens, applied for online through Hayya with a non-refundable QAR 100 fee and no embassy visit.",
    },
  ],
  "dubai-family-visa-sponsorship-salary-documents-2026": [
    {
      question: "What salary is needed to sponsor family in Dubai?",
      answer:
        "Guides citing the UAE Government portal, ICP and GDRFA Dubai give AED 4,000 a month, or AED 3,000 if your employer provides accommodation, plus a valid residence visa, Emirates ID and suitable housing. Confirm on the GDRFA or ICP page.",
    },
    {
      question: "Who can I sponsor?",
      answer:
        "A spouse and children (guides say unmarried daughters of any age and sons under 25). Parents follow a separate, stricter route in Dubai, reported to need a salary of at least AED 10,000.",
    },
    {
      question: "How long can a dependant's visa last?",
      answer:
        "Guides report 1, 2 or 3 years, and never beyond the sponsor's own residence permit.",
    },
  ],
  "uae-freelance-visa-azad-visa-explained-2026": [
    {
      question: "Is there an official azad visa in the UAE?",
      answer:
        "No. Azad visa is a popular term for a visa not tied to a real employer, not an official UAE category. Working on a visit visa is a violation. The lawful route is a freelance permit with a matching residence visa.",
    },
    {
      question: "How much does a freelance visa cost in Dubai?",
      answer:
        "Reported figures for Dubai's GoFreelance route are a permit of AED 7,500 a year plus about AED 20 in fees, an establishment card of about AED 2,000 and a two-year visa of about AED 5,042. First-year totals are quoted between about AED 9,000 and AED 20,000.",
    },
    {
      question: "Do I need an NOC to freelance in the UAE?",
      answer:
        "If you are currently employed in the UAE, guides say you generally need a No Objection Certificate from your sponsor before you freelance legally.",
    },
  ],
  "uk-visa-changes-january-2027-graduate-visa-settlement": [
    {
      question: "How long is the UK Graduate visa from 2027?",
      answer:
        "The standard Graduate visa falls from two years to 18 months for applications from 1 January 2027. PhD graduates keep 36 months. The government has said it intends to restore 36 months for graduates of high-performing universities, but no date is set.",
    },
    {
      question: "Does Skilled Worker settlement really take 10 years?",
      answer:
        "From 27 January 2027 the standard wait for indefinite leave to remain rises from five to 10 years for many Skilled Worker holders. Reported exemptions include people earning at least £50,271 from their sponsor, eligible public service professionals and some existing care workers.",
    },
    {
      question: "Did the family visa income threshold change?",
      answer:
        "No. From 4 January 2027 decision-makers can check that the employment and income used as evidence are genuine, but the financial threshold itself is unchanged.",
    },
  ],
  "saudi-package-visa-pakistanis-what-is-known": [
    {
      question: "What is the Saudi Package Visa?",
      answer:
        "A pilot announced by the Saudi Tourism Authority on 7 July 2026 that lets eligible travellers book flights, accommodation and a tourist visa in one purchase through qualified travel providers.",
    },
    {
      question: "Can Pakistanis use the Package Visa?",
      answer:
        "Arab News does not say whether Pakistani passport holders qualify automatically, and it names no approved providers. Confirm eligibility with the provider and Saudi tourism channels before paying.",
    },
    {
      question: "How much does the Package Visa cost?",
      answer:
        "ProPakistani reported a minimum of SAR 4,000 per adult for the first two days, SAR 1,000 per extra day, and SAR 402.21 for the visa fee and insurance. Arab News did not state prices, so treat these figures as reported, not confirmed.",
    },
  ],
  "saudi-family-entry-visa-skilled-workers-pakistani-expats": [
    {
      question: "Who can a skilled worker bring to Saudi Arabia under the new measure?",
      answer:
        "The report lists the worker's spouse, sons younger than 25 and unmarried daughters. It does not say whether parents or other relatives are included.",
    },
    {
      question: "Is the visa processed together with the worker's own visa?",
      answer:
        "Yes. Family entry visas are processed alongside the worker's employment visa, so the family does not wait until the worker has arrived. Residency formalities are completed after entry under existing rules.",
    },
    {
      question: "How do I apply, and what does it cost?",
      answer:
        "The report does not give application steps, fees or processing times, and does not define skilled. Ask your employer and check the Ministry of Interior's official channels.",
    },
  ],
  "us-spouse-immigrant-visa-pakistan-wait-time-2026": [
    {
      question: "How long is the US spouse visa wait for Pakistanis?",
      answer:
        "Dawn reported in December 2026 that the embassy was scheduling interviews for immediate relatives whose documents were completed in September 2025, not counting petition approval time. The columnist advises preparing for two years or more, which is her estimate.",
    },
    {
      question: "What did the court order?",
      answer:
        "Dawn reports a federal judge ruled the January 2026 immigrant visa freeze illegal in August, and in early December ordered the State Department to take all reasonable steps to reconsider affected applications by 19 March 2027.",
    },
    {
      question: "Are spousal visas subject to annual quotas?",
      answer:
        "No. Dawn notes that spousal immigrant visas remain exempt from annual quotas, and petitions can still be filed.",
    },
  ],
  "oman-work-visa-pakistanis-fees-process-2026": [
    {
      question: "Who applies for an Oman work visa?",
      answer:
        "The employer or an authorised signatory files an electronic form on the Royal Oman Police website, and the visa is granted at the employer's request and responsibility. A labour permit is needed unless a government body invites the worker.",
    },
    {
      question: "How much is the Oman work visa fee for Pakistanis?",
      answer:
        "Pakistan Observer reported OMR 20 (about Rs 14,381 at the article's exchange rate) and two-year multiple-entry validity. It does not say who pays, and it links no official page, so confirm on the ROP site.",
    },
    {
      question: "Has Oman eased restrictions on Punjab workers?",
      answer:
        "Not yet. Oman's minister only agreed to consider a proposal in October 2026, according to a Punjab government handout reported by ARY News. No decision or timeline has been published.",
    },
  ],
  "philippines-e-visa-pakistan-residents-december-2026": [
    {
      question: "Can Pakistanis apply for a Philippine e-Visa now?",
      answer:
        "Yes. The Philippine Embassy in Islamabad fully implemented e-Visas for residents of Pakistan from 1 December 2026, after a limited launch on 5 October 2026. Applications go through evisa.gov.ph.",
    },
    {
      question: "How long does the Philippine e-Visa take?",
      answer:
        "The official e-Visa FAQ gives 7 to 12 working days for single entry and 15 to 21 working days for multiple entry, with no expedited processing. This is the general FAQ, not a Pakistan-specific notice.",
    },
    {
      question: "Do I need to register anything after the e-Visa is issued?",
      answer:
        "Yes. Complete the e-Travel registration at etravel.gov.ph only after the e-Visa is issued, and within 72 hours before arrival.",
    },
  ],
  "uae-visa-overstay-fine-per-day-grace-period-2026": [
    {
      question: "How much is the UAE overstay fine per day?",
      answer:
        "AED 50 per day is the amount most often reported for tourist, visit and residence visas, according to Gulf News and later explainers. Confirm your own total on the official ICP or GDRFA service.",
    },
    {
      question: "Is there a grace period after a UAE tourist visa expires?",
      answer:
        "Arabian Business reported that Dubai scrapped the 10-day tourist grace period, but outlets describe it differently, so do not rely on one. Residents with a cancelled visa are generally reported to get 30 days.",
    },
    {
      question: "Is the 2026 UAE overstay fine relief still active?",
      answer:
        "No. EY reports the ICP gave a temporary 30-day grace period from 10 June to 9 July 2026, and that window has closed.",
    },
  ],
  "saudi-visa-overstay-penalty-fine-jail-final-exit-2026": [
    {
      question: "What is the penalty for overstaying a visa in Saudi Arabia?",
      answer:
        "The Ministry of Interior warned of a fine of up to SAR 50,000, imprisonment of up to six months and deportation. These are maximums, applied case by case.",
    },
    {
      question: "What happens if a Saudi final exit visa expires?",
      answer:
        "Per Jawazat's 20 June 2026 clarification summarised by KPMG, the final exit visa is valid 60 days and failing to leave results in a SAR 1,000 fine. The employer can cancel it only after paying the fine.",
    },
    {
      question: "Can a host or sponsor be punished if a visitor overstays?",
      answer:
        "Yes. Saudi Public Security and Jawazat warned in February 2026 that failing to report a visitor's overstay can lead to a fine of up to SAR 50,000 and up to six months in prison.",
    },
  ],
  "qatar-visa-overstay-fine-qar-200-per-day-2026": [
    {
      question: "What is the overstay fine in Qatar?",
      answer:
        "Officials quoted by Gulf News, Deloitte and KPMG say overstaying a visit visa costs QAR 200 per day. Secondary reports mention a QAR 12,000 cap, which you should verify with the Ministry of Interior.",
    },
    {
      question: "How long can I stay after my Qatar residence permit is cancelled?",
      answer:
        "14 days, reduced from 30 days, according to Fragomen and Deloitte. After that a fine of QAR 10 per day applies.",
    },
    {
      question: "How can I check for fines before leaving Qatar?",
      answer:
        "KPMG notes travellers can check residency and compliance status, including unpaid fines, in the Metrash app before departure.",
    },
  ],
  "kuwait-visa-overstay-fine-kd-10-per-day-2026": [
    {
      question: "What is the fine for overstaying a visit visa in Kuwait?",
      answer:
        "KD 10 per day, up to a maximum of KD 2,000, under the residency law that took effect on 5 January 2025, as reported by Gulf News and Deloitte.",
    },
    {
      question: "Does Kuwait give a grace period after a visit visa expires?",
      answer:
        "The Arab Times reported in February 2026 that Kuwait offers no grace period, so even one day of overstay is a violation.",
    },
    {
      question: "What is the fine for an expired Kuwait residency?",
      answer:
        "Reports give KD 2 per day for the first month and KD 4 per day after that, capped at KD 1,200. Domestic workers are reported at KD 2 per day with a KD 600 cap.",
    },
  ],
  "oman-visa-overstay-fine-omr-10-per-day-2026": [
    {
      question: "How much is the overstay fine in Oman?",
      answer:
        "OMR 10 per day for all visa categories, according to Khaleej Times, and travel sites in 2026 still quote the same amount. No cap is stated in the sources.",
    },
    {
      question: "How do I pay an Oman overstay fine?",
      answer:
        "The Oman Observer reported that the Royal Oman Police launched an online fine payment service for visitors and residents leaving the Sultanate. Check for fines before your departure day.",
    },
    {
      question: "Is there an Oman overstay fine waiver now?",
      answer:
        "The ROP has announced time-limited correction periods in the past. Do not assume one is open, and ask the ROP directly about your case.",
    },
  ],
  "saudi-iqama-late-renewal-fine-absher-2026": [
    {
      question: "What is the fine for late iqama renewal in Saudi Arabia?",
      answer:
        "Gulf News reports SAR 500 for the first delay and SAR 1,000 if renewal is delayed again. Wego says further offences can lead to deportation, which you should verify with Jawazat.",
    },
    {
      question: "Who pays the iqama renewal fee and late fines?",
      answer:
        "Wego notes that under Article 40 of the Saudi Labor Law the employer bears the iqama fee, work permit fee and late-renewal fines, while the sponsor pays the dependent levy.",
    },
    {
      question: "How much is the Absher fee for renewing an iqama?",
      answer:
        "Saudi Gazette reported the Absher service fee for iqama renewal as SAR 51.75 from January 2025. The base iqama fee varies by category, so check it in Absher before paying.",
    },
  ],
  "uae-visa-status-check-icp-gdrfa-overstay-2026": [
    {
      question: "How do I check my UAE visa status online?",
      answer:
        "For visas issued outside Dubai, use ICP Smart Services file validity with your passport number, expiry date and nationality. For Dubai-issued visas, use GDRFA Dubai, as ICP does not cover them, according to Wego.",
    },
    {
      question: "Why does ICP show no record for my Dubai visa?",
      answer:
        "Wego notes the ICP portal does not cover visas issued by Dubai. Check on GDRFA Dubai instead.",
    },
    {
      question: "Is a UAE travel ban the same as an entry ban?",
      answer:
        "No. A travel ban restricts leaving and is checked through different systems depending on the case. An entry ban stops you coming back in and is checked with the ICP or GDRFA.",
    },
  ],
  "saudi-exit-re-entry-visa-fee-extension-status-2026": [
    {
      question: "How much is a Saudi exit re-entry visa?",
      answer:
        "Gulf News, citing Jawazat, reports SAR 200 for a single visa valid up to two months, plus SAR 100 for each extra month within the iqama validity. Confirm the amount on Absher before paying.",
    },
    {
      question: "How can I extend a Saudi exit re-entry visa?",
      answer:
        "Online through Absher or Muqeem before it expires, as long as the iqama is valid. The sponsor or employer does it electronically, according to Wego.",
    },
    {
      question: "Is the exit re-entry visa fee refundable?",
      answer:
        "No. Jawazat has stated that fees paid for an exit and re-entry visa are non-refundable even if the visa is cancelled.",
    },
  ],
  "umrah-visa-fee-status-check-pakistan-nusuk-2026": [
    {
      question: "Can Pakistanis apply for an Umrah visa directly on Nusuk?",
      answer:
        "Wego reports that Pakistani passport holders cannot apply directly on Nusuk. The practical route is a licensed Umrah operator in Pakistan, and every visa must be tied to a verified Nusuk booking.",
    },
    {
      question: "How do I check my Umrah visa status by passport number?",
      answer:
        "Use the Saudi visa portal and enter any two of visa number, passport number, application number, Ministry of Hajj reference or first name, plus nationality and captcha. You can also log in at umrah.nusuk.sa and open My Applications.",
    },
    {
      question: "What is the Umrah visa fee for Pakistanis?",
      answer:
        "Sources disagree. One guide says SAR 300 plus insurance, an operator site says about SAR 850 with transport. Ask your operator for a written breakdown and confirm the government fee.",
    },
  ],
  "malaysia-evisa-pakistani-citizens-fee-process-2026": [
    {
      question: "Do Pakistanis need a visa for Malaysia?",
      answer:
        "Yes. Pakistani news reports say a visa is required before travel and that arriving without one risks refusal of entry. The visit visa is applied for online as an eVisa.",
    },
    {
      question: "How much is the Malaysia eVisa for Pakistanis?",
      answer:
        "Sources report RM 20 visa fee plus RM 105 processing fee, about RM 125 in total, with possible card or e-wallet charges. Check the final total on the official portal.",
    },
    {
      question: "Is eNTRI available for Pakistani passport holders?",
      answer:
        "No. OraVisa states Pakistani passport holders are not on the eNTRI list, so the eVisa is required.",
    },
  ],
  "turkey-visa-pakistani-citizens-evisa-sticker-visa-2026": [
    {
      question: "Can Pakistanis get a Turkey e-Visa?",
      answer:
        "Sources describe it as conditional. Pakistani citizens with a valid multiple-entry visa or residence permit for the US, UK, Ireland or the Schengen area can apply on evisa.gov.tr. Others need a sticker visa from an application centre in Pakistan.",
    },
    {
      question: "How much is the Turkey visa for Pakistanis?",
      answer:
        "Sources disagree: about USD 50 to 60 for the e-Visa in some guides, while an assistance service lists a higher government fee. Check the final price on the official portal.",
    },
    {
      question: "Has Turkey banned visas for Pakistanis?",
      answer:
        "Bloom Pakistan says that as of May 2025 Turkey had not imposed a visa ban or new restriction on Pakistani citizens. Check current rules before travelling.",
    },
  ],
  "china-visa-pakistani-citizens-fee-waiver-gerrys-2026": [
    {
      question: "Do Pakistanis need a visa for China?",
      answer:
        "Yes. Entrybrief says there is no visa on arrival or e-visa for Pakistani citizens, so a visa must be obtained before travel.",
    },
    {
      question: "Is the China visa free for Pakistanis?",
      answer:
        "The Chinese visa fee is reported as waived for Pakistani passport holders, but you still pay the visa centre service charge, listed at PKR 13,200 for regular service by Visabeat.",
    },
    {
      question: "How long does the China visa fee waiver last?",
      answer:
        "Sources differ: one says 31 December 2026, another says the reduction continues through 31 December 2027. Check with the embassy or visa centre when you apply.",
    },
  ],
  "saudi-tourist-evisa-pakistani-us-uk-schengen-visa-2026": [
    {
      question: "Can Pakistanis get the Saudi tourist eVisa?",
      answer:
        "Not on a Pakistani passport alone. Sky Raah and Visa Planner say Pakistan is not on the standard eVisa nationality list. Pakistanis who hold a used US, UK or Schengen tourist or business visa, permanent residence in the US, UK or EU, or GCC residence can use the eVisa or visa on arrival.",
    },
    {
      question: "How much is the Saudi eVisa for Pakistanis?",
      answer:
        "Sources disagree. Sky Raah, Qaaf and Visarun report SAR 339.44 plus insurance, Westside Visa reports SAR 300 plus insurance, and Wego and Visa Planner report SAR 535. Read the final total on the official platform before paying.",
    },
    {
      question: "Does the US, UK or Schengen visa need to be used first?",
      answer:
        "Yes. The Saudi Ministry of Foreign Affairs says the visa must have been used at least once and carry an entry stamp from the issuing country, and Sky Raah says digital stamps are not accepted.",
    },
  ],
  "saudi-free-visa-azad-visa-illegal-pakistani-workers-2026": [
    {
      question: "Is a free visa legal in Saudi Arabia?",
      answer:
        "No. Pakistan's Foreign Ministry told the National Assembly in December 2026 that free visas have no legal status in Saudi Arabia, according to Pakistan Connect, Times of Islamabad and Daily Pakistan. Workers on them risk arrest and deportation.",
    },
    {
      question: "Who pays for the iqama in Saudi Arabia?",
      answer:
        "Reports of the ministry's reply say the employer pays iqama issuance and renewal, work permit fees, late-renewal fines, exit and re-entry visas and the return ticket. The ministry also said basic iqama and work permit fees have not been raised.",
    },
    {
      question: "What penalty can employers face for hiring illegal workers?",
      answer:
        "Times of Islamabad and Pakistan Connect report a fine of up to SAR 100,000, six months in prison and a recruitment ban of up to five years. The reports do not cite the Saudi legal article, so confirm with Saudi authorities.",
    },
  ],
};
