import type { EditorialArticle } from "./editorial-articles";

/**
 * Country guides — every figure below was checked against the official source
 * listed in `sources` on `lastVerified`. Where an official figure could not be
 * confirmed we say so and link to the source instead of printing a number.
 */
export const COUNTRY_GUIDES: EditorialArticle[] = [
  {
    slug: "schengen-visa-fee-documents-timeline",
    title: "Schengen Visa Guide: Fee, Documents and How Early to Apply (2026)",
    metaDescription:
      "The Schengen short-stay visa fee is €90 for adults. What the EU Visa Code says about when to apply, how long a decision takes, which documents you need and the €30,000 insurance minimum.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 7,
    tags: ["schengen visa", "visa fee", "travel insurance", "short-stay visa", "europe"],
    sources: [
      { label: "EU Visa Code (Regulation 810/2009), consolidated text — EUR-Lex", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02009R0810-20240628" },
      { label: "Schengen visa fee increased as of 11 June 2024 — European Commission", url: "https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en" },
    ],
    sections: [
      {
        heading: "What a Schengen visa covers",
        body: `A Schengen short-stay visa lets you travel in the Schengen Area for tourism, business or family visits. The rules come from one EU law, the Visa Code (Regulation 810/2009), but each country's consulate or visa centre applies it, so small practical details differ from one embassy to another.\n\nThis guide sticks to what the Visa Code itself says. For anything specific to your nationality or the consulate you will use, check that consulate's page.`,
      },
      {
        heading: "How much the visa costs",
        body: `The fee changed on 11 June 2024. It is now:\n\n| Applicant | Fee |\n|---|---|\n| Adults | €90 |\n| Children aged 6 to under 12 | €45 |\n\nThe European Commission lists a small number of exceptions through visa facilitation agreements, for example Cabo Verde at €67.50 and some other agreements at €35. If your country has such an agreement, the consulate will show the lower fee.\n\nThe visa fee is paid to the consulate. If you apply through an external visa centre, that centre may add its own service fee, so read the total before you pay.`,
      },
      {
        heading: "When to apply",
        body: `Under Article 9 of the Visa Code you can lodge an application up to **six months** before your trip, and as a rule no later than **15 calendar days** before it. Appointment availability is often the real constraint, so do not leave it to the last fortnight.\n\nApply to the consulate of the country that is your **main destination**, meaning where you will spend the longest part of your stay. If you spend equal time in several countries, apply to the one you will enter first.`,
      },
      {
        heading: "How long a decision takes",
        body: `Article 23 sets a decision time of **15 calendar days** from the date your application is complete. In individual cases, for example when the consulate needs more checks, it can extend to **45 calendar days**.\n\nIn practice the clock starts when the application is admissible, not when you book the appointment, so plan on several weeks between your first appointment request and a passport in hand.`,
      },
      {
        heading: "Documents the Visa Code asks for",
        body: `Article 14 groups the supporting documents into four things you must show:\n\n- **The purpose of the trip** — an invitation letter, a conference registration, a hotel or tour booking.\n- **Accommodation, or means to pay for it** — hotel reservations or a host's letter.\n- **Sufficient means of subsistence** — bank statements, salary slips, sponsor documents.\n- **Your intention to leave before the visa expires** — employment, family, property or study ties at home.\n\nConsulates publish their own checklists on top of this, usually including a completed form, a recent photo, a passport valid beyond your return date and travel insurance. Use the consulate's list as the authority for what to attach.`,
      },
      {
        heading: "Travel insurance",
        body: `Article 15 requires travel medical insurance with a minimum cover of **€30,000** that is valid across all Schengen countries and for the whole stay, including repatriation for medical reasons. Check the dates on the policy against your itinerary, since a policy that ends a day early is a common reason for a request for more documents.`,
      },
      {
        heading: "Mistakes that slow applications down",
        body: `- Itinerary, hotel dates and flight dates that do not match each other.\n- Bank statements that show a large deposit just before applying with no explanation.\n- Applying to the wrong country's consulate.\n- A passport that is too close to expiry or has no free pages.\n\nIf an application is refused, the refusal letter must state the reason and explain how to appeal. Read it carefully before reapplying.`,
      },
    ],
  },

  {
    slug: "canada-study-permit-proof-of-funds",
    title: "Canada Study Permit: Proof of Funds Amounts for 2026",
    metaDescription:
      "IRCC's living-cost amounts for a Canadian study permit rise on 1 September 2026 — CAD $23,448 for one person. A breakdown by family size, what tuition and travel add, and the documents that count.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 6,
    tags: ["canada study permit", "proof of funds", "IRCC", "student visa", "financial requirement"],
    sources: [
      { label: "Proof of financial support — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html" },
      { label: "Study permit: get the right documents — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html" },
    ],
    sections: [
      {
        heading: "The short version",
        body: `For a study permit you must show that you can pay for **tuition, living expenses and return travel** for the first year. IRCC sets a fixed minimum for living expenses that depends on how many people are coming with you. Tuition is whatever your school charges, and travel is the cost of getting to and from Canada.\n\nThe living-cost minimum increased for applications made on or after **1 September 2026**.`,
      },
      {
        heading: "Living-cost amounts (outside Quebec)",
        body: `These are the first-year amounts published by IRCC. They do **not** include tuition or transportation.\n\n| People (including you) | Applied 1 Jan 2025 – 31 Aug 2026 | Applied on or after 1 Sep 2026 |\n|---|---|---|\n| 1 | CAD $22,895 | CAD $23,448 |\n| 2 | CAD $28,502 | CAD $29,192 |\n| 3 | CAD $35,040 | CAD $35,888 |\n| 4 | CAD $42,543 | CAD $43,572 |\n\nFor each additional family member beyond seven, add $6,318 (from 1 September 2026) or $6,170 (before that date).\n\nThe amount that applies depends on the date you apply, not the date you plan to travel.`,
      },
      {
        heading: "Working out your total",
        body: `Add three things:\n\n1. **Tuition** for the first year — taken from your school's fee schedule or acceptance letter.\n2. **Living costs** — the figure for your family size from the table above.\n3. **Transportation** — a realistic return fare to Canada for everyone travelling.\n\nExample for a single applicant applying after 1 September 2026 with first-year tuition of CAD $18,000 and a return fare of CAD $1,500: 18,000 + 23,448 + 1,500 = **CAD $42,948**. Your own tuition and fare will differ, so treat this only as an illustration of the method.`,
      },
      {
        heading: "Quebec works differently",
        body: `If you are going to study in Quebec you need a Quebec Acceptance Certificate (CAQ) instead of a provincial attestation letter, and the financial amounts are set by Quebec's immigration ministry rather than IRCC. IRCC's page does not list the Quebec figures, so use the ministry's current requirements for those.`,
      },
      {
        heading: "Other documents that go with the funds",
        body: `Proof of funds is only one part of the application. IRCC also asks for:\n\n- A **letter of acceptance** from a designated learning institution — always required.\n- A **provincial or territorial attestation letter (PAL/TAL)** — needed in most cases. You generally have to accept your offer and pay tuition, in part or in full, before the school can request one for you.\n\nIRCC's example of tuition evidence is a receipt from the school showing the first year's tuition and housing fees.`,
      },
      {
        heading: "What counts as proof",
        body: `IRCC's financial-support page lists the accepted documents. Typical examples are bank statements or a bank-confirmed deposit, a letter from the person paying for you with their own proof of income, and evidence of a scholarship or funded programme. Use the list on the IRCC page for your country, because the exact documents it accepts can vary.\n\nStatements that show money building up over time carry more weight than a single large deposit made shortly before applying.`,
      },
      {
        heading: "Before you apply",
        body: `Check the IRCC page again on the day you submit. The figures above were confirmed on 23 October 2026, and IRCC reviews them regularly. If you apply for a permit and your circumstances change, such as bringing a spouse, recalculate using the larger family-size row.`,
      },
    ],
  },

  {
    slug: "australia-student-visa-cost-genuine-student",
    title: "Australia Student Visa (Subclass 500): Cost and the Genuine Student Requirement",
    metaDescription:
      "The subclass 500 student visa charge is AUD 2,500 from 1 July 2026. What the Genuine Student requirement asks, how the four 150-word answers work, and what evidence to attach.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 7,
    tags: ["australia student visa", "subclass 500", "genuine student", "visa fee", "CoE"],
    sources: [
      { label: "Student Visa Application Charge increase — Study Australia (Australian Government)", url: "https://www.studyaustralia.gov.au/en/tools-and-resources/news/student-visa-application-charge-increase" },
      { label: "Genuine Student requirement — Department of Home Affairs", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement" },
      { label: "Student visa (subclass 500) — Study Australia", url: "https://www.studyaustralia.gov.au/en_in/plan-your-move/your-guide-to-visas/student-visa-subclass-500.html" },
    ],
    sections: [
      {
        heading: "The cost",
        body: `The base Student visa application charge rose from **AUD 2,000 to AUD 2,500** on **1 July 2026**, according to Study Australia, the Australian Government's student information site. Some applicants, for example certain primary applicants from ASEAN and Pacific countries, keep a different charge, so use the Department of Home Affairs visa pricing estimator for your own situation.\n\nThe visa charge is not your whole cost. You will also need health cover for the length of your stay and a Confirmation of Enrolment from your provider before you can apply.`,
      },
      {
        heading: "Before you apply: the Confirmation of Enrolment",
        body: `You need a **Confirmation of Enrolment (CoE)** from your education provider to apply for a student visa. Applications made from inside Australia without a CoE are invalid. Get the CoE first and make sure the course name, dates and fees on it match what you describe in your visa application.`,
      },
      {
        heading: "What the Genuine Student requirement checks",
        body: `Since 23 March 2024 every student visa application is assessed against the **Genuine Student (GS) requirement**, which replaced the older Genuine Temporary Entrant test. The case officer must be satisfied that you are a genuine applicant for entry and stay as a student and that you understand studying is your main reason for applying.\n\nThe Department says it considers:\n\n- **Your situation at home** — why you are not studying something similar there, your personal ties, economic circumstances, and any military service or unrest.\n- **Your likely situation in Australia** — what you know about the course, the provider and life in Australia, and the research behind your choice.\n- **The value of the course** — how it fits your education so far and could help your employment at home or elsewhere.\n- **Your immigration history** — earlier visas, travel, refusals, cancellations and compliance.\n\nHaving plans for permanent residence in the future does not count against you.`,
      },
      {
        heading: "The four answers in the application form",
        body: `The Department prefers that you type your answers into the online form rather than upload a separate statement. The form asks four things:\n\n1. Your current circumstances, including family, community, employment and economic ties.\n2. Why you want to study this course with this provider, and what you understand about the course and about studying and living in Australia.\n3. How the course will benefit you.\n4. Any other relevant information.\n\nEach answer is limited to **150 words** and must be in English. Applicants who have held a student visa before, or who apply in Australia from another visa, answer one extra question.\n\nBecause 150 words is short, be specific. Name the course units that matter for your plans, say what job you intend to do, and point to the document that backs each claim.`,
      },
      {
        heading: "Evidence that supports your answers",
        body: `Attach documents to your ImmiAccount. The Department lists examples:\n\n- Previous study: transcripts, certificates, providers and length of study.\n- Your Australian study record, if any, including course changes and study gaps of more than two months in an academic year.\n- Current employment: employer details, dates, your position and a referee.\n- Home ties and finances: employment or business records for the 12 months before you apply, job offers after your studies, tax returns or bank statements.\n- Any military commitment or unrest that is a real reason to leave your country, with reasons and proof.\n\nStatements backed by evidence carry more weight than statements alone.`,
      },
      {
        heading: "Work rights and health cover",
        body: `Student visa holders can work up to **48 hours per fortnight** during term time. Masters by Research and Doctoral students have no hours limit. You must keep adequate health insurance for your whole stay.\n\nFor how much money you must show, use the Department's Document Checklist Tool for your own course and situation. It gives the current requirement for your case, and that is the figure to follow.`,
      },
      {
        heading: "Common reasons applications struggle",
        body: `- Answers that are generic and could be about any course.\n- A study plan that does not fit your past education or work, with no explanation.\n- Financial documents that do not clearly show where the money comes from.\n- Details in the form that do not match the CoE or your passport.\n\nRead the genuine-student page on the Home Affairs site and the ministerial direction it refers to before you write your answers.`,
      },
    ],
  },

  {
    slug: "germany-student-visa-blocked-account",
    title: "Germany Student Visa: How Much Must Be in the Blocked Account (2026)",
    metaDescription:
      "Germany's blocked account (Sperrkonto) requirement is €992 a month, or €11,904 for a year, in 2026. How it is set, how withdrawals work, and what the Opportunity Card requires.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 5,
    tags: ["germany student visa", "blocked account", "sperrkonto", "BAföG", "opportunity card"],
    sources: [
      { label: "Federal Foreign Office (Auswärtiges Amt)", url: "https://www.auswaertiges-amt.de/en" },
      { label: "Make it in Germany — official portal for skilled workers and students", url: "https://www.make-it-in-germany.com/en/" },
    ],
    sections: [
      {
        heading: "What the blocked account is",
        body: `To get a German national visa to study, you must show you can pay your living costs. The standard way is a **blocked account (Sperrkonto)**. You pay in the required amount before you travel. After you arrive in Germany, you can withdraw only a fixed monthly sum from it.\n\nGerman missions abroad also accept other proof, such as a formal declaration of commitment (Verpflichtungserklärung) from a person in Germany or a scholarship, but the blocked account is the most common route.`,
      },
      {
        heading: "How much you need in 2026",
        body: `The required amount follows the national BAföG rate, the standard monthly sum Germany uses for a student's living costs. It was raised to €992 per month in 2024 and has stayed at that level for 2025 and 2026 according to provider guidance.\n\n| Period | Amount |\n|---|---|\n| One month | €992 |\n| Twelve months (standard student visa) | €11,904 |\n\nEarlier amounts were €934 per month in 2023 and €861 in 2022, which is why older guides show lower totals.`,
      },
      {
        heading: "Opportunity Card applicants",
        body: `Applicants for the Opportunity Card (Chancenkarte) have a different threshold. Provider guidance puts it at **€1,091 per month**. Embassies and consulates can set a different figure depending on visa type or scholarship status, so confirm the amount with the mission that will handle your application.`,
      },
      {
        heading: "How to open one",
        body: `1. Choose a provider that your German mission recognises — your embassy or consulate lists accepted ones.\n2. Register online and receive the account details.\n3. Transfer the required amount, plus any provider setup fee, from your own bank.\n4. Download the confirmation letter and attach it to your visa application.\n5. After you arrive and register your address, complete the provider's activation steps so monthly payouts start.\n\nProviders charge their own setup and monthly fees, which are separate from the blocked amount.`,
      },
      {
        heading: "Why the amount matters for your visa",
        body: `If the blocked amount is lower than your embassy requires, the application can be delayed or refused. Always check the figure on the embassy page for your country on the day you open the account. If the BAföG rate is adjusted later, the requirement moves with it.\n\nKeep the blocked account confirmation together with your admission letter, health insurance proof and passport photos as one document set.`,
      },
      {
        heading: "Checking the figure yourself",
        body: `The figures on this page come from provider guidance that follows the Federal Foreign Office's blocked-amount rule. Because the number is set by Germany and updated from time to time, confirm it on your embassy's website before you transfer any money.`,
      },
    ],
  },

  {
    slug: "uk-standard-visitor-visa-fee-documents",
    title: "UK Standard Visitor Visa: Fees, Documents and When to Apply (2026)",
    metaDescription:
      "The UK Standard Visitor visa costs £135 for up to six months. Long-stay visitor visa prices, how early you can apply, what GOV.UK says to expect on timing, and the documents you will need.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 5,
    tags: ["uk visitor visa", "standard visitor", "uk visa fee", "long-term visitor visa", "gov.uk"],
    sources: [
      { label: "Apply for a Standard Visitor visa — GOV.UK", url: "https://www.gov.uk/standard-visitor/apply-standard-visitor-visa" },
    ],
    sections: [
      {
        heading: "Who this is for",
        body: `The Standard Visitor visa covers tourism, visiting family and friends, many short business activities and some short courses. It is for stays of up to six months per visit. You cannot work in the UK or live there long term on it.\n\nThe prices and rules below come from the GOV.UK page for this visa, checked on 23 October 2026.`,
      },
      {
        heading: "Fees",
        body: `| Visa | Fee |\n|---|---|\n| Standard Visitor, up to 6 months | £135 |\n| Visit for medical reasons, up to 11 months | £234 |\n| Academics, up to 12 months | £234 |\n| Long-term visitor visa, 2 years | £506 |\n| Long-term visitor visa, 5 years | £903 |\n| Long-term visitor visa, 10 years | £1,128 |\n\nOn a long-term visa you can stay for up to six months per visit, but you can come and go during the validity period. Choose the longer visas only if you really expect to visit repeatedly.`,
      },
      {
        heading: "When to apply and how long it takes",
        body: `GOV.UK says the earliest you can apply is **three months before you travel**. You usually get a decision **within three weeks** of applying online, proving your identity and providing your documents.\n\nIf you travel for a fixed date such as a wedding or graduation, apply as early as the three-month window allows so a request for more evidence does not put the date at risk.`,
      },
      {
        heading: "What you need to provide",
        body: `GOV.UK lists these as required for everyone:\n\n- A passport or travel document valid for your whole stay.\n- Your travel dates, where you will stay, and what the trip is expected to cost.\n- Your current home address and how long you have lived there.\n- Your parents' names and dates of birth, if you know them.\n- Your annual income, if you have one.\n- Details of any criminal, civil or immigration offences.\n- Certified translations of any documents not in English or Welsh.\n\nDepending on your circumstances it may also ask for your travel history for the last 10 years, your employer's address and phone number, details of your partner, anyone paying for your trip or family in the UK, and a TB test certificate if you will stay more than six months.`,
      },
      {
        heading: "Preparing a convincing application",
        body: `The caseworker has to be satisfied that you will visit for the stated reason and leave at the end. Evidence that helps:\n\n- A clear itinerary and accommodation that matches your dates.\n- Bank statements for your own account that explain how you will pay.\n- Proof of ties at home such as a job, study, family or property.\n- If someone else is paying, their statement and proof of their finances.\n\nKeep every answer in the form consistent with the documents you attach.`,
      },
      {
        heading: "If your application is refused",
        body: `A refusal letter states the reason. Fix the specific problem it names before reapplying, because a new application with the same weaknesses usually gets the same result. For a step-by-step approach read our guide on what to do after a visa rejection.`,
      },
    ],
  },

  {
    slug: "canada-visitor-visa-fee-documents",
    title: "Canada Visitor Visa: Fees, Documents and How to Apply (2026)",
    metaDescription:
      "Canada's visitor visa costs CAD $100 plus $85 for biometrics. What IRCC asks for — passport validity, six months of bank statements, itinerary, invitation letter — and how to apply online.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 6,
    tags: ["canada visitor visa", "TRV", "biometrics fee", "IRCC", "tourist visa"],
    sources: [
      { label: "Apply for a visitor visa — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html" },
    ],
    sections: [
      {
        heading: "Visitor visa or eTA?",
        body: `Canada has two kinds of entry document for short visits. Travellers from visa-exempt countries need an **eTA**, while travellers from other countries need a **visitor visa**. Which one you need depends on your passport, and IRCC has a separate "who needs a visitor visa" tool to check it. This guide covers the visitor visa.`,
      },
      {
        heading: "What it costs",
        body: `IRCC lists these fees, paid at the end of the online application by credit or debit card:\n\n| Fee | Amount (CAD) |\n|---|---|\n| Visitor visa processing fee | $100 per person, or $500 for a family of 5 or more |\n| Biometrics fee | $85 per person, or up to $170 for a family, if you are eligible |\n\nSome applicants are exempt from some or all fees. If you are applying online for the first time you generally pay the biometrics fee together with the application.`,
      },
      {
        heading: "Documents everyone needs",
        body: `- A digital copy of a **valid passport or travel document**, including the biographical page and any pages with stamps or visas. IRCC says your passport should be valid for at least **six months beyond your travel date**.\n- Documents that match your purpose of travel, which your online checklist will list.\n\nFor a tourism visit IRCC recommends a travel history, an itinerary, **bank statements covering at least six months**, and a letter from your employer. If you are visiting because of a business purpose you may need an invitation letter from a Canadian company.`,
      },
      {
        heading: "Extra documents in some cases",
        body: `- If you are travelling with a minor child, a **consent letter** from the parent or parents who are not travelling, plus any other documents that apply.\n- If a family member or friend in Canada is inviting you, a letter of invitation and proof of your relationship.\n- Some visa offices ask for additional documents, so check the instructions for your local office.`,
      },
      {
        heading: "How to apply",
        body: `1. Gather your documents and scan them clearly.\n2. Create your IRCC application through the IRCC Portal, or the new version of the portal if you are 18 or older, applying alone, have never applied to IRCC before and are not using a representative.\n3. Answer the checklist questions and upload your documents.\n4. Pay the fees at the end.\n5. If biometrics are needed, wait for your instruction letter and book your appointment promptly.\n\nPaper applications are allowed only in specific cases, such as if a disability stops you applying online.`,
      },
      {
        heading: "Making your application clearer",
        body: `Officers decide whether you will leave Canada at the end of your stay, so the application should answer that directly. Describe what you will do, for how long and where you will stay. Bank statements should show regular income and a balance that covers the trip. Evidence of ties at home such as work, study, family or property helps.\n\nEvery document should agree with the answers you typed into the form.`,
      },
      {
        heading: "Avoid imitation sites",
        body: `Apply only through the IRCC website. Third-party sites that look official may charge extra for what is a government application you can submit yourself.`,
      },
    ],
  },

  {
    slug: "uk-eta-electronic-travel-authorisation",
    title: "UK ETA (Electronic Travel Authorisation): Who Needs It, Cost and How to Apply",
    metaDescription:
      "The UK ETA costs £20 and lets eligible visitors stay up to six months. Who needs one, who does not, why children need their own, and how to avoid sites that charge more.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 4,
    tags: ["uk eta", "electronic travel authorisation", "uk visit", "gov.uk", "travel to uk"],
    sources: [
      { label: "Electronic Travel Authorisation (ETA) — GOV.UK", url: "https://www.gov.uk/guidance/electronic-travel-authorisation-eta" },
    ],
    sections: [
      {
        heading: "What an ETA is",
        body: `An Electronic Travel Authorisation (ETA) is a digital permission to travel to the UK for short visits. It is linked to your passport. It is **not a visa**, and GOV.UK states that an ETA does not guarantee entry: border officers can still refuse you at the airport.`,
      },
      {
        heading: "Who needs one",
        body: `Most visitors need either an ETA or a visa, depending on nationality and the reason for travel. ETAs are generally for visitors from Europe, the USA, Australia, Canada and certain other countries. Travellers who need a visa for a UK visit apply for a visa instead, see our guide to the Standard Visitor visa.\n\nEveryone travelling needs their own ETA, **including babies and children**.\n\nYou do **not** need an ETA if you have a British or Irish passport, or permission to live, work or study in the UK. You do need one if you only pass through border control at a UK airport on the way to somewhere else.`,
      },
      {
        heading: "Cost and validity",
        body: `The fee is **£20** per person. An ETA lets you travel to the UK, Jersey, Guernsey or the Isle of Man for up to **six months** at a time. GOV.UK lets you check when your ETA expires after you apply.\n\nIt can be used for tourism, visiting family and certain other short-stay reasons.`,
      },
      {
        heading: "How to apply",
        body: `Use the "Apply for an ETA" service on GOV.UK. You can apply for other people, for example for your children or a travelling companion. Make sure the passport you use for the application is the one you travel with, since the ETA is tied to it.`,
      },
      {
        heading: "Avoid look-alike websites",
        body: `GOV.UK warns that other websites may charge more than £20 and that some imitate government services. Start from the GOV.UK address and check you are on a gov.uk page before you enter your passport details or pay.`,
      },
      {
        heading: "Allow time before you travel",
        body: `GOV.UK's guidance page does not state a processing time, so do not leave the application to the day before your flight. Apply well ahead and check the status of your ETA before you book non-refundable travel.`,
      },
    ],
  },

  {
    slug: "umrah-visa-nusuk-apply-directly",
    title: "Umrah Visa: Applying Directly on Nusuk or Through an Accredited Agent",
    metaDescription:
      "Pilgrims outside Saudi Arabia can apply for an Umrah visa directly on the Nusuk Umrah platform, or use an accredited agent. How it works, what the platform offers, and what to confirm yourself.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 4,
    tags: ["umrah visa", "nusuk", "saudi arabia visa", "umrah permit", "pilgrimage"],
    sources: [
      { label: "Ministry of Hajj and Umrah launches Nusuk Umrah service — Ministry of Hajj and Umrah", url: "https://haj.gov.sa/en/Media-Center/Ministry-News/Ministry-of-Hajj-and-Umrah-launches-Nusuk-Umrah-service-to-enable-pilgrims-from-outside-the-Kingdom" },
      { label: "Nusuk Umrah platform", url: "https://umrah.nusuk.sa/" },
      { label: "Ministry of Hajj and Umrah — FAQ", url: "https://haj.gov.sa/en/FAQ" },
    ],
    sections: [
      {
        heading: "Two official ways to apply",
        body: `Saudi Arabia's Ministry of Hajj and Umrah announced the **Nusuk Umrah** service on 19 August 2025. It lets pilgrims from outside the Kingdom **apply directly for an Umrah visa** at umrah.nusuk.sa, without an intermediary, and complete the process electronically from application to obtaining the entry visa.\n\nIt is one option among others. The platform also lists **accredited agents** in the pilgrim's own country, so you can still book through an agent if you prefer a package arranged for you.`,
      },
      {
        heading: "What the platform offers",
        body: `According to the Ministry:\n\n- You can choose **integrated packages** or **individual services** such as the visa, accommodation, transportation, enrichment tours and support services.\n- Packages can be customised.\n- The interface supports seven languages.\n- Several payment options are available.\n\nThat means you can buy only the visa and arrange the rest yourself, or buy a full package in one place.`,
      },
      {
        heading: "Steps to follow",
        body: `1. Go to umrah.nusuk.sa by typing the address yourself, not through an advertisement or message link.\n2. Create your account and enter your passport details exactly as printed.\n3. Choose the services you want: visa only, or a package.\n4. Pay on the platform and keep the confirmation.\n5. Follow the instructions on the platform to receive your visa and plan your travel dates.`,
      },
      {
        heading: "Choosing an agent safely",
        body: `If you go through an agent, use one listed as accredited on the official platform rather than one found through social media. Ask for the booking reference and check that the visa appears in your own Nusuk account or on your visa document before you pay the full balance.`,
      },
      {
        heading: "What you should confirm yourself",
        body: `Visa fees, how long you may stay, age and accompanying-person rules, and health requirements are set by the Saudi authorities and can change. The Ministry's FAQ page lists these questions but its answers on those points were not available when we checked, so we do not print numbers for them. Read the requirements on the Nusuk platform for your nationality on the day you apply.`,
      },
    ],
  },

  {
    slug: "uae-tourist-entry-visa-on-arrival-or-apply",
    title: "UAE Tourist Entry: Visa on Arrival or Apply in Advance? (2026)",
    metaDescription:
      "How tourists enter the UAE: visa-free for GCC citizens, 30- and 90-day visas on arrival for some nationalities, advance application through ICP for the rest. The six-month passport rule and how to avoid fake sites.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 5,
    tags: ["uae visa", "dubai tourist visa", "visa on arrival", "ICP", "passport validity"],
    sources: [
      { label: "Do you need an entry permit or a visa to enter the UAE? — UAE Government portal (u.ae)", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/do-you-need-an-entry-permit-or-a-visa-to-enter-the-uae" },
      { label: "Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)", url: "https://icp.gov.ae/en/" },
    ],
    sections: [
      {
        heading: "The four ways tourists enter",
        body: `The UAE government's portal describes these main routes for visitors:\n\n- **Visa-free entry for GCC citizens.** No visa, permit or sponsorship is needed. You show a GCC passport or national ID card.\n- **30-day visa on arrival,** issued at the border, with a 10-day grace period for extension.\n- **90-day visa on arrival,** issued at the border.\n- **Special case for Indian citizens:** a 14-day visa on arrival for holders of a normal passport who also hold a valid US visit visa, US green card, UK residence visa or EU residence visa, valid for at least six months from arrival.\n\nEveryone else must **apply for a visa in advance**.`,
      },
      {
        heading: "Which one applies to you",
        body: `The UAE portal does not list on that page which nationalities qualify for which visa on arrival, and the eligibility lists change over time. Check your own nationality with the **UAE embassy in your country** or your airline before you book, and do not assume a friend's experience applies to your passport.`,
      },
      {
        heading: "Passport rule",
        body: `Your passport must be valid for at least **six months from the date you enter the UAE**. Renew before you travel rather than hoping it is accepted.`,
      },
      {
        heading: "Applying in advance through ICP",
        body: `For the visa-in-advance route, ICP says to open the **Issuance of a Visa** service and click Start Service, which takes you to the Smart Services Platform login. ICP also offers the **UAEICP smart app**. The service issues an entry permit for a set period for tourism, a visit or treatment.\n\nFor eligibility and the document list, ICP directs applicants to its FAQ page at icp.gov.ae/en/faq/, its customer centres, the virtual assistant on the site, or the call centre on 600522222 inside the UAE and +971 600 522222 from outside.`,
      },
      {
        heading: "Fake calls and counterfeit websites",
        body: `ICP warns that fake calls and counterfeit websites use its name. Use only the Smart Services Platform or the UAEICP smart app, and type the web address yourself. A travel agent can apply for you, but you should still receive a visa document with your own details that you can check against your passport.`,
      },
      {
        heading: "Before you fly",
        body: `- Carry the visa or permit confirmation, your return or onward ticket and proof of where you are staying.\n- Confirm the visa length covers your whole trip, including any day you may travel onward.\n- Read the airline's own entry check requirements, since airlines may refuse boarding if documents are incomplete.\n\nNo visa fees are listed on the UAE government pages we checked, so we do not quote any. Confirm the fee on ICP's platform before you pay.`,
      },
    ],
  },

  {
    slug: "us-visa-application-fees-by-category",
    title: "US Visa Application Fees by Category: B-1/B-2, Student, Work and More",
    metaDescription:
      "The State Department's visa application (MRV) fees: $185 for B-1/B-2 and student visas, $205 for H, L, O, P, Q and R, $315 for E, $265 for K. Plus what to check about additional fees before you pay.",
    category: "country-guide",
    publishedAt: "2026-10-23",
    lastVerified: "2026-10-23",
    readingTimeMinutes: 4,
    tags: ["us visa fee", "MRV fee", "B1/B2", "F-1 visa", "H-1B visa fee"],
    sources: [
      { label: "Fees for Visa Services — US Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html" },
    ],
    sections: [
      {
        heading: "The application fee depends on the visa category",
        body: `Everyone who applies for a US nonimmigrant visa pays the visa application fee (often called the MRV fee) before the interview. The US Department of State lists these amounts. The fee is **non-refundable**, even if the visa is refused.\n\n| Visa category | Application fee |\n|---|---|\n| B-1/B-2 visitor | $185 |\n| F (student) and M (vocational) | $185 |\n| H, L, O, P, Q, R (petition-based work visas) | $205 |\n| E (treaty trader/investor, Australian professional specialty) | $315 |\n| TN/TD | $185 |\n| K (fiancé(e) or spouse of a US citizen) | $265 |`,
      },
      {
        heading: "Other charges that can apply",
        body: `The State Department fee page also lists:\n\n- A **$500 fraud prevention and detection fee** for L visas, charged to the principal applicant only.\n- A **$4,500 fee** for certain blanket L-1 petitioners.\n- **Visa issuance fees** (reciprocity fees) that vary by country and visa type. Check the State Department's Visa Reciprocity Tables for your nationality.\n\nStudents also pay the SEVIS I-901 fee separately, and employers pay petition fees to USCIS for work visas. Those are different from the application fee.`,
      },
      {
        heading: "A note on the visa integrity fee",
        body: `A US law passed in 2025 provides for an additional "visa integrity fee" on nonimmigrant visas. The State Department fee page we checked on 23 October 2026 does not mention it, so we cannot confirm from that page when it is collected or how much applies to each category. Before you pay anything, read the current fee page and your embassy's instructions, and budget for the possibility of an additional charge.`,
      },
      {
        heading: "How to pay safely",
        body: `Pay only through the payment method that the embassy or its official appointment site tells you to use. Keep the payment receipt, since you may need to show it. Do not pay anyone who contacts you offering to speed up an interview slot, because the State Department does not sell priority appointments.`,
      },
      {
        heading: "Does the fee include the interview?",
        body: `The fee covers the application and the interview slot, but not the visa itself being granted. If the visa is refused you must pay the fee again to reapply. Prepare carefully before you book so you only pay once.`,
      },
    ],
  },

  {
    slug: "slovakia-student-visa-residence-permit",
    title: "Slovakia Student Visa: National Visa, Residence Permit, Documents and Work Rules",
    metaDescription:
      "How non-EU students get to study in Slovakia: the national D visa versus the temporary residence permit for study, documents, how to show financial means, fees, the 30-day decision time and work limits.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 8,
    tags: ["slovakia student visa", "study in slovakia", "temporary residence for study", "national visa", "non-EU students"],
    sources: [
      { label: "Foreign students in Slovakia — Ministry of Foreign and European Affairs of the Slovak Republic", url: "https://www.mzv.sk/en/web/en/visa-and-services/foreign-students-in-slovakia" },
      { label: "Student in Slovakia — EU Immigration Portal, European Commission", url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-slovakia_en" },
    ],
    sections: [
      {
        heading: "Two things people mix up",
        body: `Studying in Slovakia as a non-EU citizen usually involves two documents, and the Slovak Ministry of Foreign Affairs describes them separately:\n\n- A **national visa**, which lets you travel to Slovakia.\n- A **temporary residence permit for study**, which lets you live and study there for the length of your course.\n\nYou can go straight for the residence permit at a Slovak embassy, or enter on a national visa and apply for the permit at the Foreign Police in Slovakia. Which route you use depends on your embassy and your university, so ask both.`,
      },
      {
        heading: "Do you need a permit for the first 90 days?",
        body: `No study residence permit is needed for your first 90 days if you meet the Schengen Borders Code conditions for entry and report your arrival to the Foreign Police within three working days. For a full degree you will need the permit, because it covers your whole course.`,
      },
      {
        heading: "Option 1: The national visa",
        body: `The ministry lists these basic documents:\n\n- Completed national visa application form.\n- Passport valid for at least **90 days after you leave Slovakia**.\n- A 3 × 3.5 cm colour photo.\n- A document confirming the purpose of your stay, for example the admission letter.\n- Health insurance for at least the validity of the visa.\n\nSubmit it at the Slovak embassy responsible for your country of residence, or through an external service provider the ministry has designated. The embassy decides within **30 days**.\n\nFees listed by the ministry:\n\n| Visa purpose | Fee |\n|---|---|\n| Visa tied to a residence permit granted in Slovakia | €14 |\n| Visa to apply for a residence permit at the Foreign Police in Slovakia | €90 |\n| Other specified interests, such as treaty obligations | €50 |\n\nConfirm which fee applies to you with your embassy.`,
      },
      {
        heading: "Option 2: The temporary residence permit for study",
        body: `You can apply at a Slovak embassy for your citizenship or residence, where there is a personal interview, or at the Foreign Police if you are already in Slovakia on a valid legal basis. You must apply in person.\n\nDocuments:\n\n- A recent 3 × 3.5 cm colour photo and a valid travel document.\n- **Proof of admission** from an accredited Slovak institution (this one may be older than 90 days).\n- A **criminal record extract** from your home country and from any country where you stayed more than 90 days within six consecutive months in the past three years.\n- **Proof of financial security**.\n- Proof of accommodation, which is not required for university students.\n\nForeign documents need an apostille or superlegalisation and an official **Slovak translation**. Submit certified copies, since embassies and the Foreign Police do not return documents. Documents generally must not be more than 90 days old when you apply.`,
      },
      {
        heading: "How to prove you can pay",
        body: `The ministry accepts any one of these:\n\n- A **bank statement from the last three months** in your name.\n- A scholarship award confirmation.\n- A confirmation from the statutory body of a legal entity that it will fund your stay.\n- An **affidavit from a person who will support you**, with that person's bank statement from the last three months.\n\nNeither official page gives a minimum amount, so ask your embassy what balance it expects.`,
      },
      {
        heading: "Decision time, length and what you must do afterwards",
        body: `The Foreign Police decide within **30 days**. The permit is granted for the expected length of your studies, up to six years, and can be renewed for up to five years while you keep studying.\n\nAfter approval:\n\n- Arrive in Slovakia within **180 days** of the permit being granted.\n- Report your arrival to the Foreign Police within **three working days**.\n- Get **health insurance** within three working days of collecting your permit.\n- Submit a **medical certificate** (dated no more than 30 days earlier) within 30 days of collecting the permit.\n- Spend more than half of each calendar year in Slovakia, unless you are on mobility in another EU state.`,
      },
      {
        heading: "Work, renewal and after graduation",
        body: `University students may work up to **20 hours per week** without a work permit (the ministry describes this as up to 80 hours per month). Secondary and language students may work up to 10 hours per week. More than that means changing your residence purpose to employment.\n\nTo renew, apply in person before your current permit expires with a valid passport, a photo, proof of continued study, proof of financial means and a €10 fee. University graduates may renew for nine months to look for work or start a business, and have a 30-day protective period after studies end.\n\nA study permit does not lead directly to long-term residence. Study time counts as half, so you would first need another residence purpose.`,
      },
      {
        heading: "Checklist before you apply",
        body: `1. Admission letter from the university.\n2. Passport valid long enough, plus photos.\n3. Criminal record extract, apostilled and translated.\n4. Bank statements from the last three months, or your sponsor's affidavit and statements.\n5. Health insurance.\n6. Booking confirmed with your embassy or service provider. Some embassies take appointments only through the university, so ask early.`,
      },
    ],
  },

  {
    slug: "new-zealand-student-visa-extension-fee-funds",
    title: "New Zealand Student Visa: Extending, Fees, Funds and Processing Time",
    metaDescription:
      "Immigration New Zealand's fee-paying student visa: fee from NZD $850, NZD $20,000 a year in living funds, 80% of applications decided in 7 weeks, and how to extend by applying for a new student visa.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 6,
    tags: ["new zealand student visa", "student visa extension", "fee paying student visa", "nz visa processing time", "immigration new zealand"],
    sources: [
      { label: "Fee Paying Student Visa — Immigration New Zealand", url: "https://www.immigration.govt.nz/visas/fee-paying-student-visa/" },
      { label: "Student visa wait times — Immigration New Zealand", url: "https://www.immigration.govt.nz/process-to-apply/waiting-for-a-visa/processing-a-visa-application/how-long-it-takes-to-process-an-application/student-visa-wait-times/" },
    ],
    sections: [
      {
        heading: "Cost and processing time",
        body: `Immigration New Zealand lists the **fee-paying student visa** fee as starting from **NZD $850**. It states that **80% of applications are decided within 7 weeks**. Time varies through the year, so apply early and check the wait-times page on the day you apply.\n\nThe visa is normally issued for the period you have paid for, or until your passport expires if that is sooner, for up to **four years**. It can be shorter than your course.`,
      },
      {
        heading: "How to extend a student visa",
        body: `Immigration New Zealand does not describe a separate "extension" form. If you already hold a student visa you **apply for another student visa** and provide evidence of your **academic progress and attendance**. Start before your current visa expires.\n\nIf your passport is about to expire, renew it and then either apply for a new student visa or have the remaining balance of your visa transferred to the new passport.\n\nIf you apply from inside New Zealand you will normally receive **multiple-entry travel conditions**. Without them, leaving New Zealand ends your visa.`,
      },
      {
        heading: "Money you must show",
        body: `If you are paying for yourself, Immigration New Zealand requires living-cost funds of:\n\n| Study type | Funds |\n|---|---|\n| Tertiary, English language or other non-compulsory study (one year or more) | NZD $20,000 per year |\n| Same, for under one year | NZD $1,667 per month |\n| Compulsory education (Years 1 to 13) | NZD $17,000 per year, or $1,417 per month |\n\nYou must also have paid tuition for **one course or one year of study, whichever is shorter**, unless you are exempt, and have money for a **ticket out of New Zealand**, separate from living costs.`,
      },
      {
        heading: "Other requirements",
        body: `- An offer of place from an approved education provider that has signed the Pastoral Care Code of Practice 2021.\n- Good health and good character.\n- A genuine reason to study in New Zealand.\n- Acceptable medical and travel insurance for your whole stay.\n- Evidence that you can leave New Zealand at the end of your stay.\n- Children under 10 need a parent or legal guardian with them unless they live in an approved hostel.\n\nDependants cannot be included in your application.`,
      },
      {
        heading: "Working while you study",
        body: `You can work part-time up to **25 hours a week** during study. Full-time work during scheduled holidays depends on your visa conditions and requires a course valued at 120 credits. Ages 16 and 17 need written permission from a parent or guardian and the education provider. Practical work experience required by your course is in addition to these hours.`,
      },
      {
        heading: "Common reasons for delay",
        body: `- Applying close to the course start date in the busy intake.\n- Missing evidence of attendance or progress when extending.\n- Funds that are not clearly in your own name or a named sponsor's name.\n- A passport that will expire before your course ends.\n\nChecking your visa conditions and expiry in your online account before term ends gives you time to renew without a gap.`,
      },
    ],
  },

  {
    slug: "netherlands-highly-skilled-migrant-salary-2026",
    title: "Netherlands Work Permit 2026: Highly Skilled Migrant and EU Blue Card Salary Requirements",
    metaDescription:
      "The 2026 IND salary thresholds for the Dutch highly skilled migrant permit and EU Blue Card: €5,942 a month for age 30 or over, €4,357 under 30, €3,122 for recent graduates. A table and what counts as salary.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 5,
    tags: ["netherlands work permit", "highly skilled migrant", "EU blue card", "IND", "dutch work visa"],
    sources: [
      { label: "Required amounts (income requirements) — IND, Netherlands Immigration and Naturalisation Service", url: "https://ind.nl/en/required-amounts-income-requirements" },
      { label: "Highly skilled migrants — Government of the Netherlands", url: "https://www.government.nl/themes/migration-and-travel/immigration-to-the-netherlands/options-for-entrepreneurs-and-employees-from-abroad/highly-skilled-migrants" },
    ],
    sections: [
      {
        heading: "How the highly skilled migrant route works",
        body: `The Netherlands does not let an individual apply for a highly skilled migrant residence permit on their own. A **recognised Dutch employer sponsors you** and applies to the IND on your behalf. The main test is a **minimum gross monthly salary** that depends on your age and situation.\n\nThe IND publishes new amounts every year. The figures below are the **2026 amounts** on the IND's required-amounts page.`,
      },
      {
        heading: "2026 gross monthly salary requirements",
        body: `| Category | First permit | Extension, same employer | Change of employer |\n|---|---|---|---|\n| Highly skilled migrant, reduced salary criterion | €3,122 | €3,122 | €3,122 |\n| Highly skilled migrant, under 30 | €4,357 | €4,357 | €4,357 if still under 30, €5,942 if 30 or older |\n| Highly skilled migrant, 30 or older | €5,942 | €5,942 | €5,942 |\n| EU Blue Card | €5,942 | €5,942 | €5,942 |\n| EU Blue Card, reduced salary criterion | €4,754 | €4,754 | €4,754 |`,
      },
      {
        heading: "Who gets the reduced salary criterion",
        body: `The reduced criterion generally applies to **recent graduates, doctoral degree holders and researchers** who apply within **three years** of graduating, being promoted or finishing a research permit. Check the IND's page to see whether you qualify, since the conditions are specific.`,
      },
      {
        heading: "What counts as salary",
        body: `The IND counts certain fixed allowances toward the salary criterion, for example a thirteenth month paid in monthly instalments, but **holiday allowance is not counted**. Ask your employer to state the gross monthly figure in the contract in a way the IND will accept, since a salary that is only just below the threshold will be refused.\n\nThe IND page does not give amounts for intra-corporate transferees, so look them up separately if that is your route.`,
      },
      {
        heading: "What to do as a candidate",
        body: `1. Find employers that are **recognised sponsors**. The IND keeps a public register.\n2. Check the offer against the right row in the table for your age and category.\n3. Ask the employer to start the IND application.\n4. Gather your passport, degree documents and any proof the employer asks for.\n\nThe Dutch government also announced in July 2025 that it intends to tighten the highly skilled migrant scheme. Check the IND for changes before you rely on a figure.`,
      },
    ],
  },

  {
    slug: "italy-student-visa-universitaly-processing-time-funds",
    title: "Italian Student Visa 2026/27: Universitaly, Processing Time and Funds",
    metaDescription:
      "How the Italian national study visa (type D) works for 2026/27: pre-enrolment on Universitaly, applying between 6 months and 15 days before travel, up to 90 days processing, the 30 November 2026 deadline and funds.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 7,
    tags: ["italian student visa", "universitaly", "italy study visa", "visa processing time", "type D visa"],
    sources: [
      { label: "Student visa guidelines and university enrolment checklist 2026/27 — Embassy of Italy in Abu Dhabi", url: "https://ambabudhabi.esteri.it/wp-content/uploads/2026/07/GUIDELINES-and-UNIVERSITY-ENROLMENT-CHECKLIST-2026-27_rev2.pdf" },
      { label: "Study visas for 2025/26 — Embassy of Italy in Tel Aviv", url: "https://ambtelaviv.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/visti-studio-procedura-per-limmatricolazione-e-visti-anno-accademico-2025-2026/" },
      { label: "Universitaly portal", url: "https://www.universitaly.it/" },
    ],
    sections: [
      {
        heading: "Italian missions publish their own rules",
        body: `Italy's study visa (type D) is applied for at the Italian embassy or consulate in your country, and each mission publishes its own guidance. The figures below come from the 2026/27 guidelines of the **Embassy of Italy in Abu Dhabi** and the 2025/26 page of the **Embassy of Italy in Tel Aviv**. Some details differ between missions and between years, so always read the page for the consulate that will handle your application.`,
      },
      {
        heading: "Step 1: Pre-enrol on Universitaly",
        body: `Pre-enrolment is done online on **universitaly.it**. You can submit only **one pre-enrolment, for one university and one course**. After the university approves it, you receive an email telling you to contact the embassy. Only after that do you apply for the visa.\n\nTo pre-enrol you typically upload a passport copy, your qualification with the legalisation and Italian translation the university asks for, and a language certificate if the course requires one. Some courses, such as architecture, also need a separate admission exam.`,
      },
      {
        heading: "Step 2: Apply for the visa",
        body: `For 2026/27, the Abu Dhabi guidelines say:\n\n- Apply **no more than six months and no less than 15 days** before your planned travel date.\n- Students enrolling in a university course must submit the application by **30 November 2026**, even if they will attend classes online.\n- Processing can take **up to 90 calendar days**.\n\nThe 2025/26 Tel Aviv page asked students to apply at least 15 days before departure and to submit by 30 November 2025, and does not state a processing time. If you are asking how long the Italian student visa takes, the safest planning figure is the up-to-90-days published by the mission above, so apply as early as the window allows.`,
      },
      {
        heading: "Funds you must show",
        body: `The published minimum differs by mission and year:\n\n| Mission and year | Minimum funds shown |\n|---|---|\n| Abu Dhabi, 2026/27 | €10,179.85 per year |\n| Tel Aviv, 2025/26 | €534.41 per month, €6,947.33 per year |\n\nBoth also ask for separate proof of funds for repatriation or a return ticket. The Abu Dhabi guidelines add that only financial resources located in the UAE are accepted, which is a local rule, not a general one. Ask your consulate for the amount and the type of accounts it accepts before you move money.`,
      },
      {
        heading: "Documents most missions ask for",
        body: `- Signed visa application form and a passport photo.\n- Passport valid for at least 90 days beyond the visa period, with blank pages.\n- The **Universitaly admission letter** from your approved pre-enrolment.\n- Proof of funds, plus proof of repatriation funds.\n- **Proof of accommodation** in Italy (the Abu Dhabi list asks for a stay of at least 30 days).\n- **Health insurance** with full hospitalisation cover.\n- Proof that your qualification is genuine, such as a Declaration of Value, legalisation or a CIMEA verification, translated into Italian by a recognised translator.\n- Language proof if your course requires it. For 2026/27 the Abu Dhabi list asks B1 for Foundation courses taught in Italian, B2 for other Italian-taught courses and a B2 certificate for English-taught courses.\n- Any required admission test result, such as IMAT for medicine.`,
      },
      {
        heading: "After you arrive",
        body: `You must apply for a **residence permit** (permesso di soggiorno) at the local police headquarters within **eight days** of arriving in Italy, according to the Tel Aviv guidance. Keep your documents together for that appointment.\n\nVisa fees are not stated in the pages we checked for 2026/27, and the Tel Aviv fee was only valid until 30 September 2025, so confirm the current fee with your consulate.`,
      },
    ],
  },

  {
    slug: "belgium-student-visa-d-financial-requirements",
    title: "Belgium Student Visa (Visa D): Financial Requirements, Documents and Timeline",
    metaDescription:
      "The Belgian Visa D for higher-education students: at least €835 a month for scholarship or blocked-account proof, documents, applying up to 6 months ahead, and an example processing time of up to 2 weeks.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 5,
    tags: ["belgium student visa", "visa D", "blocked account belgium", "annex 32", "study in belgium"],
    sources: [
      { label: "D visa for students of higher education — Embassy of Belgium in Japan (Belgian federal diplomacy site)", url: "https://japan.diplomatie.belgium.be/en/travel-belgium/visa-belgium/types-visa/d-visa-students-higher-education-minimum-stay-91-days" },
      { label: "Student's pledge (annex 32) — Belgian diplomacy site", url: "https://unitedarabemirates.diplomatie.belgium.be/en/travel-belgium/visa-belgium/students-pledge-annex-32" },
    ],
    sections: [
      {
        heading: "Which visa",
        body: `Students going to Belgium for a higher-education course of more than 90 days need a **D visa (long stay)**. It is applied for at the Belgian embassy or consulate responsible for your place of residence, and each mission publishes its own checklist. The details below come from the Belgian embassy in Japan, which is part of the federal diplomacy website. Treat it as a worked example and check your own mission's list.`,
      },
      {
        heading: "How much money you must show",
        body: `The embassy page lists three ways to prove means of support:\n\n- A **grant or scholarship** covering at least **€835 per month**.\n- A **blocked account** held at the university, with an attestation from the institution. The page notes monthly repayments of at least €835 after you arrive, or proof of legal, ancillary paid income.\n- A **pledge of financial support** (the student's pledge, annex 32), in which someone commits to cover your costs.\n\nWhich of these your embassy accepts, and the exact amount, can differ, so ask the mission before you transfer money to a blocked account.`,
      },
      {
        heading: "Documents on the embassy list",
        body: `- Visa application form, printed from the online system and signed to match your passport.\n- Passport issued in the last 10 years, valid at least three months beyond the visa, with three blank consecutive pages.\n- Three passport photos meeting ICAO standards.\n- **Criminal record certificate** for applicants aged 18 or over, apostille-legalised.\n- **Medical certificate** with test results.\n- **Admission letter** from the university.\n- Enrolment certificate if you are studying now, or a graduation certificate if not.\n- **Proof of sufficient means** (above).\n- A CV.\n- Proof you paid the administration fee, for applicants aged 18 or over.\n- Travel health insurance is optional on that list, with a minimum cover of €30,000.\n\nCopies must be A4 and single-sided. Faxed or emailed documents are not accepted unless the embassy says otherwise.`,
      },
      {
        heading: "When to apply and how long it takes",
        body: `You can submit a complete application **up to six months before** the start of your studies. The Tokyo embassy page says a complete file takes **up to two weeks** to process. Other missions may differ, so allow extra time for document legalisation, which is usually the slowest part.\n\nAn online application form and an electronic appointment are required. Since 1 March 2025 that embassy accepts only electronic payments, not cash.`,
      },
      {
        heading: "Fees",
        body: `The embassy page does not print the visa fee amount. It notes the visa is free for some nationalities by agreement and links to a pricing page. The administration fee for the Belgian Immigration Office applies to applicants aged 18 or over. Read the pricing page for your mission before paying.`,
      },
    ],
  },

  {
    slug: "singapore-visit-visa-who-needs-apply-fees",
    title: "Singapore Visit Visa: Who Needs One, How to Apply and What the Fee Page Says",
    metaDescription:
      "ICA's rules for a Singapore entry visa: which passport holders need one, why you cannot apply at the immigration counter, how an agent or overseas mission applies for you, and what a visa does not guarantee.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 4,
    tags: ["singapore visa", "singapore visit visa", "ICA singapore", "singapore tourist visa fee", "entry visa"],
    sources: [
      { label: "Visa requirements — Immigration & Checkpoints Authority (ICA), Singapore", url: "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements" },
    ],
    sections: [
      {
        heading: "Do you need a visa?",
        body: `Singapore's Immigration & Checkpoints Authority (ICA) says you need an entry visa if your travel document was issued by one of the countries or places on its list. That list includes, among others, Afghanistan, Iraq, Pakistan, Russia, Syria and Yemen. You also need one if you travel on a refugee travel document, an alien's passport, a Palestinian Authority passport, a UAE temporary passport, a Hong Kong Document of Identity, a Macao Travel Permit or a PRC Travel Document.\n\nEvery traveller, of any age, must hold an **individually issued travel document**. Collective documents are not accepted.\n\nCheck ICA's visa-requirements page for your nationality, since the full list is long and changes.`,
      },
      {
        heading: "Transit instead of a full visa",
        body: `Some nationals, including certain Indian and Ukrainian passport holders and selected PRC nationals, may be eligible for a **Visa-Free Transit Facility** if they are only passing through Singapore. That is for transit, not for a holiday visit.`,
      },
      {
        heading: "How to apply",
        body: `ICA does **not** accept visa applications at immigration counters. Apply in advance:\n\n- If you have a **Local Contact** in Singapore with a Singpass or Corppass account, that person can apply for you online.\n- Otherwise, use an **authorised visa agent** appointed by a Singapore Overseas Mission, or apply through the **nearest Singapore Overseas Mission**.\n\nFor detailed procedures, check with the Singapore mission for your country.`,
      },
      {
        heading: "About the fee",
        body: `ICA's page does not state the visa fee, processing time or validity. Fees are set and collected through the application channel, so the amount can depend on whether you apply through a mission or an agent, and agents may add their own service charge. Ask the mission or the agent for a full written price before you pay, and be careful of sites that quote a price with no link to an official body.`,
      },
      {
        heading: "A visa does not guarantee entry",
        body: `ICA is clear on two points:\n\n- A Singapore entry visa is **not an immigration pass**. Having one does not guarantee entry.\n- How long you may stay is **not tied to the visa's validity**. An ICA officer sets your period of stay when you enter, and it appears on your electronic Visit Pass (e-Pass).\n\nIf you need to stay longer than the period you were given, you must apply for a **Short-Term Visit Pass (STVP) extension** before it ends.`,
      },
    ],
  },

  {
    slug: "germany-opportunity-card-requirements-funds",
    title: "Germany Opportunity Card (Chancenkarte): Requirements, Funds and Work Rules",
    metaDescription:
      "How to qualify for Germany's Opportunity Card job-search visa: the skilled-worker route or 6 points, German A1 or English B2, proof of funds of €1,091 a month (€13,092 a year), and the 20-hour part-time work allowance.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 6,
    tags: ["opportunity card germany", "chancenkarte", "germany job seeker visa", "points system", "proof of funds"],
    sources: [
      { label: "National visa for job search “Opportunity Card” (May 2026) — German Missions in the USA, germany.info", url: "https://www.germany.info/resource/blob/2663778/ab8cb2c068d1819dd3822b81231fe0b9/opportunity-card-data.pdf" },
      { label: "At a Glance: Job Search Opportunity Card — Make it in Germany", url: "https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Chancenkarte_zur_Jobsuche_EN.pdf" },
      { label: "Opportunity card (Chancenkarte) — Service Berlin", url: "https://service.berlin.de/dienstleistung/354301/en/" },
    ],
    sections: [
      {
        heading: "What the Opportunity Card is",
        body: `The Opportunity Card (Chancenkarte) is a German **national visa for job search**. It lets qualified people from outside the EU come to Germany to look for work. It is issued for a **maximum of one year**.\n\nThe details below come from the German missions' May 2026 information sheet. Each embassy or consulate publishes its own appointment and payment instructions, so use the page for the mission that will handle your application.`,
      },
      {
        heading: "Who is eligible: two routes",
        body: `You need to meet **one** of these:\n\n- **Route 1, recognised skilled worker.** You hold a foreign qualification that is fully recognised in Germany, or a German university degree or vocational qualification.\n- **Route 2, points.** You reach **at least 6 points** and you have completed vocational or academic training that is recognised in the country where you obtained it. Vocational training must have required at least **two years**.\n\nOn the points route you also need **language proof**: German at CEFR level **A1** or English at CEFR level **B2**. Native speakers of English are usually exempt from English proof.\n\nThe mission's sheet does not print the points table or the age and experience criteria. It refers applicants to the official **Self-Check on make-it-in-germany.com**, which calculates your points.`,
      },
      {
        heading: "How much money you must show",
        body: `You must prove you can support yourself:\n\n| Requirement | Amount |\n|---|---|\n| Per month | €1,091 |\n| For at least one year | €13,092 |\n\nAccepted ways to show it include:\n\n- A **blocked account**.\n- **Three months of account statements** showing your name and address.\n- A formal **obligation letter** (declaration of commitment).\n- A **part-time work contract in Germany** of up to 20 hours per week.\n\nThis is a higher monthly figure than the student blocked account, which is separate.`,
      },
      {
        heading: "Working while you search",
        body: `On the Opportunity Card you may:\n\n- Look for work or for self-employment.\n- Hold one or more **part-time jobs totalling up to 20 hours per week**.\n- Do **job trials of up to two weeks per employer**.\n\nIf you find a qualifying job you then change to the appropriate work residence permit in Germany.`,
      },
      {
        heading: "Documents on the checklist",
        body: `- Completed and signed visa application and the signed declaration.\n- One recent biometric passport photo.\n- A signed passport valid at least **three months beyond** your intended stay, with at least two blank pages, issued (not extended) in the last 10 years.\n- Proof of your residence status in the country where you apply.\n- Proof of address.\n- **Qualification documents**: certificates, degrees, transcripts if the degree does not list courses, and recognition proof where required.\n- **Proof of funds** as above.\n- **Health insurance** covering entry into the Schengen area and your whole stay.\n\nThe mission asks that documents are not stapled and are submitted in the order of its list.`,
      },
      {
        heading: "What it costs",
        body: `The information sheet does not state an amount for the visa fee. It says the processing fee is paid at the appointment, in cash and/or by card depending on the mission, and that you should confirm the method and amount with the German mission before your appointment.`,
      },
      {
        heading: "How to apply",
        body: `1. Check your eligibility and score on the official Self-Check.\n2. Gather qualification and funds documents. Get foreign certificates checked for recognition if the route needs it.\n3. Book an appointment with the German mission responsible for you, or use the online application it offers.\n4. Submit your documents in order and pay the fee as the mission directs.\n\nBecause rules and fees for visas change, read the current instructions of your mission before you go.`,
      },
    ],
  },

  {
    slug: "canada-express-entry-how-it-works",
    title: "Canada Express Entry: How It Works, Programs and the CRS Score",
    metaDescription:
      "IRCC's Express Entry explained: the three programs (Canadian Experience Class, Federal Skilled Worker, Federal Skilled Trades), the four steps from profile to decision, how the CRS ranks candidates and the 60-day profile limit.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 5,
    tags: ["express entry", "canada pr", "CRS score", "skilled worker", "IRCC"],
    sources: [
      { label: "Immigrate through Express Entry — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html" },
      { label: "Express Entry: Create your profile and enter the pool — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/create-profile.html" },
      { label: "Express Entry: Category-based selection — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html" },
    ],
    sections: [
      {
        heading: "What Express Entry is",
        body: `Express Entry is the online system IRCC uses to manage applications for permanent residence from skilled workers. It is **not a separate visa**. It is the way three federal programs are managed:\n\n- **Canadian Experience Class**\n- **Federal Skilled Worker Program**\n- **Federal Skilled Trades Program**\n\nIf you qualify for more than one, IRCC considers you in that order. You cannot choose the program.`,
      },
      {
        heading: "The four steps",
        body: `1. **Create a profile and enter the pool.** You sign in to your IRCC secure account, enter your personal details and submit your profile. IRCC then determines which programs you qualify for.\n2. **Get invited.** Candidates with the highest scores are invited to apply in rounds.\n3. **Complete the application.** If you are invited, you submit a full application with your documents.\n4. **IRCC decides.** IRCC reviews the application and makes a decision.\n\nYou have **60 days to complete and submit your Express Entry profile** once you start. If you miss that, you must start again. Your information is saved, so you can exit and resume.`,
      },
      {
        heading: "What the CRS score is",
        body: `Your profile is ranked with the **Comprehensive Ranking System (CRS)**. It is based on factors such as your skills and work experience, and a valid job offer can improve your score. The people with the highest scores receive invitations.\n\nIRCC offers a tool to calculate your CRS score before you enter the pool. The cut-off in each invitation round changes, so look at the most recent round results rather than assuming a number.`,
      },
      {
        heading: "Category-based rounds",
        body: `Besides general rounds, IRCC runs **category-based selection** rounds that invite candidates with specific characteristics, such as certain work experience or language skills. IRCC publishes the categories and round details on its category-based selection page. Check it to see whether your background matches a category.`,
      },
      {
        heading: "Proof of funds and documents",
        body: `Prepare these documents early:\n\n- Language test results.\n- Education credentials, and an assessment if the education is from outside Canada.\n- Job offers, if you have any.\n- Police certificates.\n- **Proof of funds**.\n\nIRCC updates the required settlement funds every year, based on 50% of the low income cut-off totals, and notes that you may need to update your proof of funds in your profile to stay eligible. Check the current table on the IRCC site before you file, since the amounts depend on family size.`,
      },
      {
        heading: "Processing time and fees",
        body: `IRCC says processing time **varies by program** and links to its processing-time checker. We do not print a figure because it changes. The application fees for the principal applicant, a spouse and a dependent child are listed on IRCC's fee page, which you should read on the day you apply.\n\nA lawyer or consultant is not needed to submit an Express Entry profile. If you do hire someone, make sure they are authorised to represent you.`,
      },
    ],
  },

  {
    slug: "uae-golden-visa-requirements-categories",
    title: "UAE Golden Visa: Categories, Requirements and How Long It Lasts",
    metaDescription:
      "UAE Golden Visa explained from the government portal: 5 or 10 year residence for investors (AED 2 million), entrepreneurs, specialised talents, outstanding students and frontline heroes — and the benefits.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 5,
    tags: ["uae golden visa", "dubai golden visa", "long term residence", "investor visa", "uae residence"],
    sources: [
      { label: "Golden Visa — UAE Government portal (u.ae)", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa" },
      { label: "Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)", url: "https://icp.gov.ae/en/" },
    ],
    sections: [
      {
        heading: "What the Golden Visa is",
        body: `The UAE Golden Visa is a **long-term residence visa for foreign talent**. The UAE government portal says it is valid for **5 or 10 years depending on the category**, and it does not need a sponsor. It is renewable.`,
      },
      {
        heading: "Categories at a glance",
        body: `| Category | Validity | Main requirement |\n|---|---|---|\n| Investors | 10 years for public investments, 5 years for real estate | Minimum capital of AED 2 million; own property, or put money into an establishment paying at least AED 250,000 in annual taxes |\n| Entrepreneurs | 5 years | Proof of an innovative or technical project, documents showing its value, and a letter from a business incubator or relevant emirate authority |\n| Exceptional talent or rare specialisations | 10 years | Varies by subcategory; may include recommendation letters, practical experience or accredited degrees |\n| Outstanding students | 5 years for high-school achievers, 10 years for top university students | Certificates of excellence and recommendation letters |\n| Humanitarian pioneers and frontline heroes | 10 years | Certificates of appreciation, proof of humanitarian contributions, or at least 5 years of service |`,
      },
      {
        heading: "Who counts as exceptional talent",
        body: `The portal lists doctors, scientists, inventors, creatives, executives, athletes, PhD holders and specialists in priority scientific and engineering fields as examples. The documents you need depend on the subcategory, for example a recommendation letter from the relevant authority or an accredited degree. Creative applicants can request a recommendation letter from the Ministry of Culture.`,
      },
      {
        heading: "What the visa gives you",
        body: `- A **renewable residence visa** valid for 5 or 10 years.\n- **No sponsor** needed.\n- You can stay **outside the UAE for longer than the usual six-month limit** without losing the visa.\n- You can **sponsor family members**, including your spouse and children.`,
      },
      {
        heading: "How to apply",
        body: `The portal does not give step-by-step instructions on that page. It points to these official digital services:\n\n- The **ICP eServices** dashboard for Golden Visa applications.\n- The **ICP eligibility checker**.\n- **GDRFA** Golden Visa services (the emirate-level residency authority).\n- The Ministry of Culture, for a recommendation letter for creatives.\n\nUse only these official channels. Third-party sites that promise a guaranteed Golden Visa are not the government, so check the web address before you enter any details or pay a fee.`,
      },
      {
        heading: "Check before you invest",
        body: `The investor thresholds and eligible property types are set by UAE authorities and can change. Read the current requirement on the ICP or GDRFA service page, and verify the exact value and ownership conditions with the authority before you buy property for the purpose of a visa.`,
      },
    ],
  },

  {
    slug: "spain-digital-nomad-visa-requirements",
    title: "Spain Digital Nomad Visa: Income Requirement, Documents and Processing",
    metaDescription:
      "The Spanish digital nomad (telework) visa: who qualifies, minimum income of 200% of the monthly minimum wage, the 20% Spanish-client limit, documents, validity of up to one year and the 10-day legal decision period.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 6,
    tags: ["spain digital nomad visa", "telework visa", "remote work visa", "spain residence", "digital nomad"],
    sources: [
      { label: "Digital Nomad Visa — Consulate General of Spain in London (Spanish Ministry of Foreign Affairs)", url: "https://www.exteriores.gob.es/Consulados/londres/en/ServiciosConsulares/Paginas/Consular/Digital-Nomad-Visa.aspx" },
      { label: "Telework Visa (Digital Nomad Visa) — Consulate of Spain in Houston", url: "https://www.exteriores.gob.es/Consulados/houston/en/ServiciosConsulares/Paginas/Consular/TELEWORK-Visa-(Digital-Nomad-Visa)-.aspx" },
    ],
    sections: [
      {
        heading: "Who can apply",
        body: `Spain's telework visa, popularly called the digital nomad visa, is for people who work **remotely for a company outside Spain**, or who are self-employed, and who work **only through computer and telecommunication systems**.\n\nSelf-employed applicants may also work for a Spanish company, but that work must be **no more than 20% of their professional activity**.\n\nYou also need **either** a degree from a university or business school of recognised standing **or** at least **three years of work experience** in your current field. A spouse or unmarried partner, dependent children and dependent relatives in the ascending line can be included.`,
      },
      {
        heading: "Minimum income",
        body: `The consulate lists a minimum income of:\n\n- **200% of the Spanish monthly minimum wage (SMI)** for the main applicant.\n- **An extra 75% of the SMI** for the first family member.\n- **An extra 25% of the SMI** for each further family member.\n\nThe consulate page does not state a euro amount, and the minimum wage is updated each year. Look up the current SMI and multiply it yourself, then check the figure with your consulate before you apply.`,
      },
      {
        heading: "Work contract and employer documents",
        body: `- **Employees:** a company certificate stating the contract length, explicit consent to work remotely in Spain, and the salary.\n- **Self-employed:** a certificate stating the contract length and the terms for remote work in Spain.\n- Proof that you have worked for the foreign company for **at least three months** before applying.\n- A certificate of the company's creation date and business type, where the consulate asks for it.`,
      },
      {
        heading: "Other documents",
        body: `The London consulate's list includes:\n\n- A completed national visa application form and a recent passport photo.\n- A passport valid for **at least one year**, with two blank pages, issued in the last 10 years.\n- A **criminal record certificate**, generally no older than six months, with a declaration covering the last five years.\n- **Health insurance** covering the risks of Spain's public health system, or a registered S1 form.\n- A **NIE number**, which must be obtained before applying.\n- Degree or employment-history proof of three years of experience.\n- Family relationship documents where applicable.\n\nForeign documents must be legalised or apostilled and, where needed, officially translated into Spanish. Some items on this list are specific to people living in the UK, such as the UK residence permit and proof of residence in the consular district, so use the list from the consulate that covers your country.`,
      },
      {
        heading: "Decision time, validity and refusals",
        body: `The legal decision period is **10 days**, which can be extended if the consulate asks for an interview or more documents. The visa is valid for **up to one year**, or the length of the residence and work authorisation granted, whichever is shorter. Collect it within one month of notification.\n\nA refusal is notified in writing. You can ask the consulate to reconsider within **one month**, or appeal to the High Court of Justice of Madrid within **two months**.\n\nFees are paid at submission in the local currency and change over time. The consulate page links to its list instead of printing an amount.`,
      },
    ],
  },

  {
    slug: "visa-bank-statement-how-many-months",
    title: "How Many Months of Bank Statements Do Visa Offices Ask For?",
    metaDescription:
      "Canada asks for at least 6 months of bank statements for a tourist visa, Slovakia accepts a statement from the last 3 months, Germany's Opportunity Card accepts 3 months. What each official source says, and why rules differ.",
    category: "country-guide",
    publishedAt: "2026-10-24",
    lastVerified: "2026-10-24",
    readingTimeMinutes: 4,
    tags: ["bank statement for visa", "proof of funds", "how many months", "visa documents", "financial evidence"],
    sources: [
      { label: "Apply for a visitor visa — IRCC (Canada)", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html" },
      { label: "Foreign students in Slovakia — Ministry of Foreign and European Affairs, Slovakia", url: "https://www.mzv.sk/en/web/en/visa-and-services/foreign-students-in-slovakia" },
      { label: "National visa for job search “Opportunity Card” — German missions, germany.info", url: "https://www.germany.info/resource/blob/2663778/ab8cb2c068d1819dd3822b81231fe0b9/opportunity-card-data.pdf" },
    ],
    sections: [
      {
        heading: "There is no single rule",
        body: `There is no worldwide standard for how many months of bank statements a visa needs. Each country, and often each embassy or visa type, sets its own. The honest answer to "how many months of bank statement for a visa" is therefore: **whatever the visa office handling your application says**, and the number below is only what we have confirmed on official pages.`,
      },
      {
        heading: "What official pages say",
        body: `| Visa | What the official source asks | Source |\n|---|---|---|\n| Canada, visitor visa for tourism | Bank statements covering **at least 6 months** (recommended with a travel history, itinerary and employer letter) | IRCC |\n| Slovakia, study residence permit | A bank statement from the **last three months** in your name; documents from a sponsor must not be older than 90 days | Slovak Ministry of Foreign Affairs |\n| Germany, Opportunity Card | **Three months of account statements** showing your name and address, as one accepted way to prove funds | German missions |\n\nThe three cases above are different visas, so their numbers should not be compared like for like.`,
      },
      {
        heading: "What officers actually look at",
        body: `The number of months is a minimum. What the officer reads is:\n\n- **Regular income** that matches what you say you earn.\n- **A balance that covers the trip or course**, not a sudden large deposit.\n- **Your name and address** on the statement, and the bank's stamp or a downloaded statement that shows the account number clearly.\n- **Consistency** with your other documents, such as employer letters and tax records.\n\nA large deposit shortly before applying without an explanation is a common reason for questions.`,
      },
      {
        heading: "Tips",
        body: `1. Read the checklist for the exact visa and embassy you are using. Print the page date.\n2. Request statements up to the most recent full month, so they are not out of date by the time you apply.\n3. If you receive money from a sponsor, add a sponsor statement and proof of the relationship.\n4. If an unusual deposit appears, add a short written explanation with proof, for example a sale document.\n5. Keep scans legible and in the order the checklist gives.`,
      },
      {
        heading: "When the official page gives no number",
        body: `Some official pages simply say "proof of sufficient funds" without naming a period. In that case the number of months is up to the consulate. Ask it directly, or follow the tourist rule of thumb from similar official pages, usually three to six months, but make clear that this is a guess and not a rule.`,
      },
    ],
  },

  {
    slug: "ireland-short-stay-business-visa-c",
    title: "Ireland Business Visa (Short Stay C): Fee, Documents and Processing Time",
    metaDescription:
      "How to apply for Ireland's short stay (C) business visa: €60 single-entry fee, the 14-day work limit, the AVATS online process, 6 months of bank statements, and the roughly 8-week decision time.",
    category: "country-guide",
    publishedAt: "2026-10-25",
    lastVerified: "2026-10-25",
    readingTimeMinutes: 6,
    tags: ["ireland business visa", "short stay C visa", "AVATS", "irish visa fee", "ireland visa documents"],
    sources: [
      { label: "Short stay business visa — Immigration Service Delivery, Ireland", url: "https://www.irishimmigration.ie/coming-to-work-in-ireland/what-are-my-options-for-working-in-ireland/coming-to-work-for-less-than-90-days/short-stay-business-visa/" },
      { label: "Giving your details on AVATS — Immigration Service Delivery", url: "https://www.irishimmigration.ie/coming-to-visit-ireland/giving-your-details-on-avats-for-a-visa-preclearance-application/" },
    ],
    sections: [
      {
        heading: "What the visa covers",
        body: `Ireland's short stay **business visa (type C)** is for travellers from visa-required countries who need to do job-related activities in Ireland for a short time. Each traveller needs their own visa, and applicants under 18 apply through a parent or legal guardian.\n\nThe key limit is time: the work must **start and end within a single 14-day period**. Work of **15 days or more** is not covered, and work in more than one 14-day period within 90 days needs separate permission through the **Atypical Working Scheme**. The visa also does not let you rely on Irish public services such as public hospitals.`,
      },
      {
        heading: "Fee",
        body: `| Visa | Fee |\n|---|---|\n| Single entry | €60 |\n| Multiple entry (approved only in limited circumstances) | €100 |\n\nExtra charges, such as consular fees, may apply, and the fee is **non-refundable**, even if the visa is refused.`,
      },
      {
        heading: "How to apply: AVATS in four steps",
        body: `1. **Create an online application in AVATS.** Choose visa type "Short Stay (C)", reason for travel "Business", and journey type single or multiple.\n2. **Note your Visa Application Transaction Number** and print the summary sheets.\n3. **Pay the fee** by the method your application office accepts.\n4. **Send your documents** to the office on your summary sheet within **30 days** of creating the AVATS application.\n\nApply about **three months before** you travel.`,
      },
      {
        heading: "Documents on the Irish checklist",
        body: `- Signed and dated AVATS summary sheets.\n- A signed **cover letter** stating your purpose, travel dates, family in the EU/EEA or Switzerland, and your commitments to follow the visa conditions, avoid public services and leave on time.\n- A **written invitation from each Irish host**, including a statement on who pays what.\n- Accommodation confirmations, or host letters with a utility bill dated within six months as proof of the host's address.\n- A **current passport valid at least six months** beyond your planned departure, plus copies of all previous passports.\n- Two passport photos, signed and labelled with your transaction number.\n- **Proof of funds**, for example an original, certified bank statement covering the **last six months**.\n- **Proof of ties** to your home country, such as employer letters, payslips, business records, or family and property documents.\n- Details and original letters for any past visa refusals.\n- Certified English or Irish translations of any other-language documents.\n\nDocuments must be originals unless the checklist says otherwise. Travel or medical insurance is required before you travel.`,
      },
      {
        heading: "How long it takes",
        body: `A decision is generally expected about **eight weeks** after your documents are received. The Dublin office publishes waiting times weekly on Tuesdays, so check that page before you plan a fixed meeting date.`,
      },
      {
        heading: "After approval, and if you are refused",
        body: `A visa lets you **travel** to Ireland but does not guarantee entry, and an immigration officer can still refuse you. Permission to stay can last up to **90 days**, shown on your landing stamp. Extensions are granted only in exceptional circumstances that arise after arrival.\n\nThe Irish site states that **refusals of this visa cannot be appealed**. You would need to submit a new application, so fix the problem named in the refusal before you reapply.`,
      },
    ],
  },

  {
    slug: "norway-visa-refused-appeal-process",
    title: "Norway Visa Refused: How to Appeal and the Deadlines That Apply",
    metaDescription:
      "If Norway refuses your visa: visa appeals go first to the embassy that refused you, UDI decides if it disagrees, and there is no further appeal. What UDI says about the 3-week limit, fee, documents and Schengen fee of €90.",
    category: "country-guide",
    publishedAt: "2026-10-25",
    lastVerified: "2026-10-25",
    readingTimeMinutes: 5,
    tags: ["norway visa rejection", "norway visa appeal", "UDI", "schengen visa refused", "norway visa fee"],
    sources: [
      { label: "Appealing a decision — Norwegian Directorate of Immigration (UDI)", url: "https://www.udi.no/en/word-definitions/appealing-a-decision/" },
      { label: "Visitor's visa — Norway in Canada (Norwegian foreign service)", url: "https://www.norway.no/en/canada/services-info/visitors-visa-res-permit/visitors-visa/" },
    ],
    sections: [
      {
        heading: "Visa refusals follow a different appeal route",
        body: `The Norwegian Directorate of Immigration (UDI) explains the general appeal process for residence permits and other cases, and then states that **visa refusals work differently**. An appeal of a visa decision goes **first to the Norwegian embassy or consulate that made the decision**. That mission will either **approve the visa** or **forward your appeal to UDI**.\n\nIf **UDI agrees with the refusal**, there is **no further appeal**. You can always apply again.`,
      },
      {
        heading: "The deadline",
        body: `UDI's general rule is that you must appeal **within three weeks** of receiving the decision letter. For a visa refusal, read your **refusal letter** closely: it states how and where to send the appeal, and the deadline that applies to your case. If the letter says three weeks, count from the day you or your representative received it.`,
      },
      {
        heading: "What an appeal must contain",
        body: `UDI says an appeal must be **in writing and signed**, in **Norwegian or English**, and should:\n\n- Name the decision you are contesting and say **how it should be changed**.\n- Give your **reasons**.\n- Include your **case reference numbers** shown on the decision letter.\n- Attach **any new information or documents**. Without new documents, an appeal is likely to be rejected.\n\nThere is **no fee** to appeal. If you cannot gather all documents in time, UDI says to file before the deadline, explain the delay, and you can get up to **two more weeks** to submit them.\n\nThe address or upload route for a visa appeal depends on the mission. If a Norwegian consulate refused you, send the appeal as its rejection letter says, by email or courier. If UDI refused you, upload the appeal through the UDI website.`,
      },
      {
        heading: "Or apply again",
        body: `Because a visa appeal is decided on the evidence you already gave plus anything new, many applicants do better by **fixing the weakness and reapplying**. The Norwegian pages do not list refusal reasons, but missing or inconsistent documents delay processing. Check the reasons ticked on your refusal letter and address each one.`,
      },
      {
        heading: "Fee, timing and rules for a new application",
        body: `The Schengen visa fee for Norway is **€90** for adults. Children under six pay nothing and children aged six to under 12 pay €45, and family members of EU/EEA citizens do not pay. A visa centre may add a service fee, for example VFS in Canada charges a service fee and a courier fee on top, so check the total at your own mission.\n\nOther rules stated on the Norwegian foreign service page:\n\n- A stay of up to **90 days in any 180-day period** across the Schengen area.\n- Apply up to **six months before** departure, ideally at least **four weeks** ahead and no later than 15 days before.\n- A passport valid at least **three months** past your Schengen departure.\n- Travel health insurance of at least **€30,000**, valid in all Schengen countries.\n- Processing usually takes up to **15 calendar days** after the consulate receives your application, and up to **45 days** if the case is sent to UDI.`,
      },
    ],
  },

  {
    slug: "mexico-visa-requirements-financial-proof",
    title: "Mexico Visa Requirements: Who Needs One, Fee and Financial Proof by Visa Type",
    metaDescription:
      "Who can enter Mexico without a visa, the US$56 consular fee, and the financial proof a Mexican consulate lists for tourist, work, temporary resident, permanent resident and student visas — with the validity and 30-day resident-card rule.",
    category: "country-guide",
    publishedAt: "2026-10-25",
    lastVerified: "2026-10-25",
    readingTimeMinutes: 7,
    tags: ["mexico visa", "mexico visa requirements", "mexico temporary resident visa", "mexico permanent residency", "mexican consulate"],
    sources: [
      { label: "Visas (English) — Consulate General of Mexico in Boston", url: "https://consulmex.sre.gob.mx/boston/index.php/visas-english" },
    ],
    sections: [
      {
        heading: "Important: one consulate's rules",
        body: `The figures below come from the **Consulate General of Mexico in Boston**, which publishes them for its own district. Mexican consulates can differ in appointment method, fee currency and financial amounts, and the page itself says requirements may change without notice. Use them as a worked example and confirm with the consulate that covers your place of residence.`,
      },
      {
        heading: "Who does not need a visa",
        body: `For tourism or unpaid activities for **up to 180 days**, no visa is needed if you:\n\n- hold an approved **APEC Business Travel Card**, or\n- are a citizen or permanent resident of the **US, Canada, Japan, the UK, a Schengen country, Chile or Colombia**, or\n- have a **valid visa** from one of those countries in your passport.\n\nThe consulate warns that some US documents, for example EAD cards, I-797 forms, Advance Parole and I-20 or DS-2019 forms, are **not accepted** for entry. Mexico does not apply a six-month passport-validity rule, but your passport, visas and residence cards must stay valid for the whole trip.`,
      },
      {
        heading: "Fees",
        body: `The consular fee is **US$56 in cash** for any visa type, and each reapplication needs a new payment. The **work visa** also requires a **US$313 immigration fee** in cash.\n\nThe page gives no general processing time for an initial visa. It does warn: **do not buy your flight ticket before you hold the visa**.`,
      },
      {
        heading: "Financial proof by visa type",
        body: `Amounts are as listed by the consulate. In most cases you choose at least one option.\n\n| Visa type | Financial proof options |\n|---|---|\n| Non-paid activities (tourist, business, transit), up to 180 days | Balance of US$4,500 over 3 months; or US$1,500 monthly income over 3 months plus a year of stable employment; or students with US$900 monthly income and transcripts |\n| Work (lucrative activities) | Employer must start the process with Mexico's immigration institute (INM) and obtain an authorisation number; you also need a contract or employer letter stating salary and position |\n| Temporary resident | US$75,100 balance over 12 months; or US$4,500 monthly income over 6 months plus a year of employment; or property in Mexico worth more than US$600,500; or marriage to a Mexican national. Remote workers need an original, signed employer letter |\n| Permanent resident | Only for retirees or pensioners, or those with a qualifying family tie. US$300,200 balance over 12 months; or US$7,500 monthly pension over 6 months; or being a parent of a Mexican citizen |\n| Student | Signed acceptance letter from the school; US$15,000 balance over 3 months; or income of US$1,500 over 3 months; or a full scholarship. The page lists an age limit of 25 or younger |`,
      },
      {
        heading: "Dependents, translations and minors",
        body: `- The primary applicant needs an extra **US$1,500** (after taxes) per dependent, plus a marriage or birth certificate.\n- Documents from other countries need an **apostille or legalisation** and an official Spanish translation.\n- Minors attend with a parent or guardian, or with a notarised authorisation.\n- Each family member needs a **separate appointment**.`,
      },
      {
        heading: "Validity and the 30-day resident-card step",
        body: `Residence visas (work, permanent, temporary, student) are valid for **six months and one entry**. After you enter Mexico you have **30 days** to get your resident card at an INM office. A visa issued to replace a lost resident card is likely valid for 30 days and one entry, as set by INM.`,
      },
      {
        heading: "If your visa is refused",
        body: `The consulate page does not describe an appeal. It says an appointment or document submission does not guarantee approval and that missing documents can cause delays or denial. To reapply you pay the fee again, so fix the missing proof first.\n\nThis page covers the consulate in Boston only. Appointments at that office are requested by email at least **three months** before travel and are not booked through the MiConsulado app, so follow the booking rules of your own consulate.`,
      },
    ],
  },

  {
    slug: "czech-employee-card-and-visa-fees",
    title: "Czech Republic Employee Card and Visa Fees: Requirements and Processing",
    metaDescription:
      "The Czech Employee Card for non-EU workers: vacancy reference number, documents, apply at a Czech mission, a 60-day legal decision time (up to 90) and the fees — €90 Schengen, CZK 2,500 long-stay, CZK 5,000 employee card.",
    category: "country-guide",
    publishedAt: "2026-10-25",
    lastVerified: "2026-10-25",
    readingTimeMinutes: 6,
    tags: ["czech employee card", "czech work visa", "czechia visa", "czech visa fees", "long stay visa"],
    sources: [
      { label: "Employee Card — Ministry of Foreign Affairs of the Czech Republic", url: "https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/employment_card.html" },
      { label: "Visa Fees — Ministry of Foreign Affairs of the Czech Republic", url: "https://mzv.gov.cz/jnp/en/information_for_aliens/visa_fee_schedule/index.html" },
    ],
    sections: [
      {
        heading: "What the Employee Card is",
        body: `The **Employee Card** is the Czech work permit card for non-EU workers. It is **issued for a specific job position** and for employment lasting **more than three months**. Citizens of EU countries, Iceland, Liechtenstein, Norway and Switzerland do not need one, nor do family members as defined by Czech law or people with free access to the labour market. Shorter or seasonal work uses other visa types.\n\nYou also need a **vacancy reference number** from the central vacancies database run by the Labour Office. Each position open to foreign nationals shows a reference number beside the job title.`,
      },
      {
        heading: "Documents",
        body: `The Czech Ministry of Foreign Affairs lists:\n\n- A **passport** and a completed Employee Card application form.\n- **Two photos** and **biometric data** (fingerprints).\n- An **employment contract, work agreement or letter of intent** showing pay at or above the minimum wage and **at least 15 hours of work per week**.\n- An **employment permit**, if the position requires one.\n- **Proof of professional competence**, such as education or qualifications.\n- **Proof of accommodation** and a **criminal record extract**.\n- The fee.\n\nTravel medical insurance is needed only **after** the visa is approved. Applicants in the targeted economic migration programme may submit an employer's declaration instead of some documents.\n\nMost supporting documents must be **no older than 180 days**. Foreign public documents need an apostille or superlegalisation and a Czech translation. The passport and purpose-of-stay documents must be originals, and incomplete applications are not processed.`,
      },
      {
        heading: "Where to apply and how long it takes",
        body: `Apply **in person at the Czech diplomatic mission** with competence for your location, after booking an appointment (usually by email or phone). The mission forwards your application to the **Ministry of the Interior**, which decides it.\n\nThe **legal time limit is 60 days**, which can extend to **90 days** in exceptional cases or when the Labour Office must give an opinion.`,
      },
      {
        heading: "After approval",
        body: `If approved you receive a **single-entry long-stay visa valid for 60 days** so you can collect the card. Within that period you visit the local Ministry of the Interior branch, where biometrics are taken and the card is issued. The Czech page does not state how long the card itself is valid. You can apply to extend it at the local branch before it expires. The card also lets you move in the Schengen Area for up to 90 days in any 180-day period for non-gainful purposes.`,
      },
      {
        heading: "Czech visa fees",
        body: `Fees are paid when you **submit** the application, are **not refunded** if the visa is refused, and can be paid in cash, by card or by bank transfer in EUR or local currency.\n\n| Visa or card | Fee |\n|---|---|\n| Schengen visa (types C, A) | €90 |\n| Schengen visa, children 6 to 11 | €45 (under 6 free) |\n| Long-term visa or residence permit (type D) | CZK 2,500 |\n| Employee Card, Blue Card, intra-company transfer card or entrepreneurship visa | CZK 5,000 |\n\nA reduced Schengen fee of €35 applies to citizens of several countries, including Ukraine, Serbia, Georgia and Armenia. Some nationalities, such as Albania, Japan, South Africa and Turkey, have free long-term visas, and some pay different amounts. Check the Ministry's schedule for your nationality.`,
      },
    ],
  },

  {
    slug: "serbia-visa-requirements-how-to-apply",
    title: "Serbia Visa Requirements: Visa-Free Rules, Visa C and D, and How to Apply",
    metaDescription:
      "Serbia's Ministry of Foreign Affairs rules: who can enter visa-free with a Schengen, UK, EU or US visa, the difference between Visa C (90 days) and Visa D (90 to 180 days), applying online via welcometoserbia.gov.rs and the documents required.",
    category: "country-guide",
    publishedAt: "2026-10-25",
    lastVerified: "2026-10-25",
    readingTimeMinutes: 5,
    tags: ["serbia visa", "serbia tourist visa", "serbia visa requirements", "welcometoserbia", "visa C visa D"],
    sources: [
      { label: "Visa Requirements — Ministry of Foreign Affairs of the Republic of Serbia", url: "https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements" },
    ],
    sections: [
      {
        heading: "Visa-free entry with another visa",
        body: `Serbia's Ministry of Foreign Affairs says holders of **most national passports** can enter, transit and stay **without a Serbian visa** if they hold a **valid Schengen, UK, EU Member State or US visa**. People with a **residence permit** in the Schengen area, the EU or the US also qualify.\n\nVisa-free stays are limited to **90 days within any six-month period**, and the other visa or residence permit must still be valid. **Emergency travel documents** and travel documents issued under international conventions are excluded.\n\nCheck whether your nationality is eligible on the Ministry's page, since the rule applies to holders of most, not all, passports.`,
      },
      {
        heading: "Visa C and Visa D",
        body: `| Visa | For | Length |\n|---|---|---|\n| Visa C (short stay) | Tourism, business or other travel | Up to 90 days in any 180-day period; one, two or multiple entries |\n| Visa D (long stay) | Employment, education or family reunification | 90 to 180 days; generally needed by those who plan to apply for a temporary residence permit |`,
      },
      {
        heading: "How to apply",
        body: `You can apply:\n\n- **In person** at a Serbian embassy or consulate abroad, or\n- **Online** through **welcometoserbia.gov.rs**. Online applications need a registered account on **eid.gov.rs**.\n\nSince **23 April 2025**, Serbia also issues **Digital Travel Authorizations** to nationals of countries where the service is enabled. Applicants from other countries receive a visa sticker.`,
      },
      {
        heading: "Documents",
        body: `- A completed application form and a passport photo (3.5 × 4.5 cm).\n- A passport valid **at least 90 days beyond** your planned departure, with at least two consecutive blank pages, issued within the last 10 years.\n- The **visa fee**.\n- **Proof of the purpose** of your stay.\n- An **invitation letter**, depending on purpose: a certified one for a private visit, one from a Serbian company for business, or travel-agency payment proof for tourism.\n- Valid **travel medical insurance**.\n\nShort-stay applicants should also show **funds** for accommodation and living costs and evidence of **intent to leave** Serbia before the visa expires. A transit visa needs an entry visa for your next destination or documents explaining your onward travel. Missions may ask for extra documents, and incomplete applications are not accepted.`,
      },
      {
        heading: "Fees and processing time",
        body: `The Ministry's visa-requirements page does **not** list the visa fee or the processing time. Contact the nearest Serbian diplomatic mission for both, and be wary of sites that quote a price without a link to the Ministry or a Serbian mission.`,
      },
    ],
  },

  {
    slug: "qatar-free-visa-on-arrival-pakistan-india-thailand",
    title: "Qatar Free Visa on Arrival for Pakistanis: What Is Confirmed",
    metaDescription:
      "Qatar's Ministry of Interior lists a free 30-day visa on arrival for Pakistani, Indian and Thai passport holders. The listed conditions, the Discover Qatar hotel rule, and what is still unconfirmed after the December entry-refusal reports.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-30",
    readingTimeMinutes: 5,
    tags: ["qatar visa", "qatar visa on arrival", "pakistan qatar visa", "discover qatar", "hayya"],
    sources: [
      { label: "Qatar offers free 30-day visa for Pakistani citizens — ARY News, 31 Oct 2026", url: "https://arynews.tv/qatar-offers-free-30-day-visa-for-pakistani-citizens" },
      { label: "How to Get Qatar Free 30-Day Tourist Visa as a Pakistani — ProPakistani, 3 Nov 2026", url: "https://propakistani.pk/2026/11/03/how-to-get-qatar-free-30-day-tourist-visa-as-a-pakistani/" },
      { label: "Qatar's Free Visa Entry turns into Nightmare for Pakistanis at Doha Airport — Daily Pakistan, 5 Dec 2026", url: "https://en.dailypakistan.com.pk/05-Dec-2026/qatars-free-visa-entry-turns-into-nightmare-for-pakistanis-at-doha-airport" },
      { label: "Qatar suspends visa-on-arrival for Pakistani nationals — Wego, 6 Apr 2026", url: "https://blog.wego.com/qatar-suspends-visa-on-arrival-for-pakistani-nationals-amid-middle-east-crisis/" },
      { label: "Qatar announces suspension of visa-on-arrival facility for nationals of Pakistan — EY Tax News, 1 Apr 2026", url: "https://taxnews.ey.com/news/2026-0776-qatar-announces-suspension-of-visa-on-arrival-facility-for-nationals-of-pakistan" },
      { label: "Qatar suspends visa-on-arrival for Pakistanis amid prevailing situation — Aaj English, 31 Mar 2026", url: "https://english.aaj.tv/news/amp/330456205" },
      { label: "Qatar visa complete cost for Pakistanis — Pakistan Connect, 7 Oct 2026", url: "https://thepakistanconnect.com/?p=138045" },
    ],
    sections: [
      {
        heading: "The short version",
        body: `- Qatar's Ministry of Interior (MOI) lists a **free tourist visa on arrival for ordinary passport holders from Pakistan, India and Thailand**, for **up to 30 days or the length of the hotel booking**.\n- Pakistani media reported the facility on **31 October and 1 November 2026**, after Qatar had suspended visa on arrival for Pakistanis earlier in the year.\n- On **5 December 2026**, Pakistani media reported that some travellers were **refused entry at Doha** and that airlines were waiting for instructions. **We found no official MOI statement explaining this**, so treat the situation as unsettled.\n\nThis page is based on news reports of the MOI listing. Read the MOI notice yourself and ask your airline before you buy a ticket.`,
      },
      {
        heading: "What happened, in order",
        body: `| When | What was reported |\n|---|---|\n| 31 March 2026 | Qatar suspended visa on arrival for Pakistani nationals with immediate effect, following an advisory from the Pakistan Embassy in Doha; travellers had to secure a visa before departure (EY Tax Alert, Aaj English, Business Today). Wego, updated 6 April, says to apply through the Hayya platform |\n| 7 Oct 2026 | Pakistan Connect still warned that sites claiming visa on arrival or visa-free entry contradicted the March suspension |\n| 31 Oct – 3 Nov 2026 | Pakistani outlets reported that the MOI listed a free 30-day visa on arrival for Pakistanis, with four conditions (ARY News, ProPakistani) |\n| 5 Dec 2026 | Reports of refused entries at Doha; a Qatar Airways official was reportedly quoted as saying the matter was being handled between governments and had not reached airport immigration (Daily Pakistan) |`,
      },
      {
        heading: "Conditions reported for the free visa",
        body: `The conditions below come from news coverage of the MOI listing, and the three outlets do not all list the same items:\n\n- A **passport valid for at least three months** (Daily Pakistan). Older MOI wording quoted by airlines said six months, so **carry a passport with six months' validity** to be safe.\n- A **confirmed return ticket**.\n- **Valid health insurance** from an accredited provider.\n- A **confirmed hotel booking**. The MOI says the booking must be made through the **Discover Qatar** website; bookings made on other travel sites may not be accepted.\n\nThe stay may be limited to the dates of the hotel booking, which is why the maximum is "30 days or the hotel period".`,
      },
      {
        heading: "What we could not confirm",
        body: `ProPakistani notes that **another MOI page for Pakistani travellers** also mentions **proof of financial resources** and a **polio vaccination certificate** for people arriving directly from Pakistan. Daily Pakistan says the older arrangement required **QAR 5,000** in funds. We could not check which of these still apply to the new category.\n\nAlso unconfirmed: how many travellers were refused, why, and whether the facility is currently working at the airport. Wego's travel guide, last seen by us, still described the facility as suspended for Pakistanis, which shows how quickly the position has changed.`,
      },
      {
        heading: "What to do before you book",
        body: `1. Open the **Ministry of Interior's visa page** for your nationality and read the current conditions.\n2. Ask your **airline** whether it will board you on a visa-on-arrival basis. Airlines are responsible for checking entry documents and may refuse boarding.\n3. If you want certainty, check whether you can obtain a visa **in advance through the Hayya platform**, which was the route for Pakistanis during the suspension.\n4. Book the hotel through **Discover Qatar** and keep the confirmation, return ticket and insurance certificate printed or offline.\n5. Do not pay anyone who promises a guaranteed visa on arrival. Visa on arrival is a border decision.\n\nIndian and Thai travellers: reports say the visa on arrival for these nationalities does not look new, but the same Discover Qatar hotel rule is listed for them. Check your own conditions on the MOI page.`,
      },
    ],
  },

  {
    slug: "dubai-residence-visa-renewal-grace-period-fines",
    title: "Dubai Residence Visa Renewal 2026: Grace Period and Fines",
    metaDescription:
      "How to renew a Dubai residence visa: the 60- and 180-day grace periods, the AED 50-a-day overstay fine, the Salama WhatsApp service started 7 December 2026, the medical test, and which reported 2026 changes are not yet confirmed.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["dubai visa renewal", "uae residence visa", "grace period", "overstay fine", "GDRFA", "salama"],
    sources: [
      { label: "Dubai Residence Visa Renewal in 2026: Fees, Process and New Rules — EGSH (commercial; cites GDRFA, ICP, Dubai Health)", url: "https://egsh.ae/insights/residence-visa-renewal-dubai" },
      { label: "Dubai visa rules have changed: 8 major updates for 2026 — Time Out Dubai", url: "https://www.timeoutdubai.com/news/important-dubai-visa-updates-changes-2026" },
      { label: "Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)", url: "https://icp.gov.ae/en/" },
    ],
    sections: [
      {
        heading: "What is new",
        body: `- **Salama on WhatsApp.** Since **7 December 2026**, Dubai residents and sponsors can renew or cancel a residence permit through the GDRFA's **Salama** service on WhatsApp (**04 313 9999**), for **eligible applications only**. Normal checks still apply, so approval is not automatic.\n- **Traffic fines first.** Time Out Dubai reported that residents renewing their residency are now prompted to **settle outstanding traffic fines** before completing the renewal.\n- **Unified Health Screening.** Dubai Health introduced it in **February 2026** for people who need both a residency medical fitness test and an occupational health exam.`,
      },
      {
        heading: "Grace periods and the overstay fine",
        body: `| Category | Grace period after expiry or cancellation |\n|---|---|\n| Private-sector employee, government employee, family member on a standard visa | 60 days |\n| Golden Visa and Green Visa holders | 180 days |\n\nThe fine is **AED 50 per day**, starting the day after the grace period ends. For example, if a visa expires on 1 March, the 60-day grace period ends on 30 April, and renewing on 20 April means **no overstay fine**. Ten chargeable days would cost AED 500.\n\nOther websites describe the grace periods differently, and some claim a grace period for *visit* visas was abolished. We could not confirm that against an official page, so check the GDRFA or ICP service page for your exact visa type.`,
      },
      {
        heading: "Costs reported for a two-year renewal",
        body: `EGSH, a commercial service provider that cites GDRFA, ICP and Dubai Health, lists these items (AED):\n\n| Item | Amount |\n|---|---|\n| GDRFA charges (residence fee, in-country fee, Knowledge and Innovation Dirhams, delivery) | 740 for 1 or 2 years; 840 for 3 years |\n| Emirates ID | 100 per year plus 100 smart service; 300 for two years |\n| Late Emirates ID fee | 20 per day after 30 days, capped at 1,000 |\n| Medical fitness test | 270 standard (24 working hours), 700 premium, 1,020 VIP |\n| Work permit renewal (two years, by employer category) | 250, 1,200 or 3,450 |\n\nTotals depend on your employer, visa type and the typing centre or app you use, so we are not printing a single total. Confirm each fee on the official service page before you pay.`,
      },
      {
        heading: "Documents you usually need",
        body: `- Passport copy and a recent photo with a white background.\n- Proof of **health insurance**.\n- A **medical fitness certificate** for applicants aged 18 and over. Children under 18 are exempt. The Dubai Health exam includes a blood test and a chest X-ray.\n- For Green Visa renewals, a passport valid for at least six months.\n- For family sponsorship: the sponsor's passport, residence permit and Emirates ID, **proof of income** (EGSH cites ICP for a minimum of AED 4,000, or AED 3,000 with employer-provided housing), housing proof, and marriage or birth certificates where needed.\n\nThe exact list depends on your visa category and can change, so use the GDRFA or ICP service page for your case.`,
      },
      {
        heading: "Safe renewal checklist",
        body: `1. Start **at least a month before expiry**, not after.\n2. Check and clear **traffic fines** first.\n3. Book the medical test and keep the certificate ready.\n4. Use the **official GDRFA/ICP channels or the Salama WhatsApp number** above. Type web addresses yourself and be careful with lookalike sites and unsolicited calls.\n5. Keep the new visa and Emirates ID record and check the expiry date on both.`,
      },
    ],
  },

  {
    slug: "uae-visit-visa-pakistan-status-december-2026",
    title: "UAE Visit Visa for Pakistanis: Open or Not? (Dec 2026)",
    metaDescription:
      "Visit visas for Pakistani passport holders reopened through registered UAE travel agents in August 2026, but refusals stay high and Emirates reportedly told a passenger transit visas are not being issued. What is confirmed and what is not.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["uae visa pakistan", "dubai visit visa pakistan", "uae visa ban", "transit visa", "pakistani passport"],
    sources: [
      { label: "UAE Restarts Visit Visas for Pakistanis — ProPakistani, 2 Aug 2026", url: "https://propakistani.pk/2026/08/02/uae-restarts-visit-visas-for-pakistanis/" },
      { label: "Pakistan dismisses reports of UAE visa restriction — VisaVerge, Sept 2026", url: "https://www.visaverge.com/uae/pakistan-dismisses-reports-of-uae-visa-restriction-on-pakistanis-says-foreign-office-spokesperson/" },
      { label: "UAE not issuing transit visas to Pakistanis, Emirates tells passenger — The Thursday Times, 11 Dec 2026", url: "https://thursdaytimes.com/2026/12/11/news/international/uae-not-issuing-transit-visas-to-pakistanis-emirates/" },
      { label: "UAE Visit Visas for Pakistanis: What Is Open and What Is Not — Pakistan Era, 14 Aug 2026", url: "https://pakera.pk/uae-visit-visa-pakistan-position/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `**Yes, UAE visit visas for Pakistani passport holders are being issued, but not easily, and not through a published UAE rule.**\n\n- Visit visas were **reported reopened on about 1–2 August 2026** for Pakistanis applying through **registered travel agencies**, according to travel-industry representatives and a UAE embassy official quoted by Pakistani media.\n- Both governments have repeatedly said there is **no official ban**. Applicants nevertheless report long delays, extra screening and many refusals.\n- On **11 December 2026**, Emirates support reportedly told a passenger that UAE immigration was **not issuing transit visas to Pakistani nationals**, so a Dubai Connect stopover was unavailable. That message is **secondhand** and no formal announcement has been found.`,
      },
      {
        heading: "Timeline of what was reported",
        body: `| Date | What happened | Source type |\n|---|---|---|\n| May 2026 | The Pakistani government told the Senate there was no evidence Pakistanis were being specifically targeted | Government statement, reported by media |\n| 1–2 Aug 2026 | Visit visas reported resumed through registered agents; family applications reported to do better than solo ones | Travel agents and a UAE embassy official |\n| 10 Sep 2026 | Pakistan's Foreign Office spokesperson said the UAE was still issuing visas and no official ban existed | Foreign Office briefing |\n| 10–11 Dec 2026 | Pakistan's Parliamentary Affairs Minister told the National Assembly the situation had become difficult and was "not limited to Pakistanis"; Emirates reportedly said transit visas were not being issued | Minister's statement; passenger's post |`,
      },
      {
        heading: "How people are applying",
        body: `Reports say Pakistanis generally cannot apply on their own for an ordinary visit visa. The usual routes are:\n\n- a **registered travel agent** in Pakistan, or\n- a **sponsor** in the UAE, such as a resident relative.\n\nFactors that were reported to help: a **solid bank statement**, a **previous travel history**, a **sponsor**, and **travelling with family**. Reports do not give a full official document list and fee amounts vary by agent, so ask for an itemised quote and the official application reference.\n\nA visit visa **is not permission to work**. Working on one is a violation and leaves a worker without the protections of registered overseas employment.`,
      },
      {
        heading: "What the governments have said",
        body: `Pakistan's Foreign Office spokesperson said on 10 September 2026 that delays and extra screening were **not a blanket stop**. He cited his own five-year averages: about **7,000–8,000** Pakistanis repatriated from the UAE per year against about **40,000–50,000** employed with UAE visas. These figures are his and were not independently verified.\n\nOn 10 December, the Parliamentary Affairs Minister said the UAE situation had become difficult since the regional war involving Iran, that security concerns affected nationals of several countries, and that the Foreign Ministry was in contact with the UAE government. We found **no published UAE policy** setting out any restriction.`,
      },
      {
        heading: "What is still unconfirmed",
        body: `- Whether any restriction exists on **transit** visas only, or on all visa types. The Thursday Times could not establish this.\n- **Refusal rates.** Agents say they are high, but no figures were published.\n- The **exact reopening date** and the full document list.\n- Any **official UAE confirmation** on a public page. The position comes from announcements and visa-sector reports, which agent-run sites may present with a commercial interest.`,
      },
      {
        heading: "How to protect your money and your trip",
        body: `1. **Do not pay for a visa you cannot verify.** Ask your agent for the application number and check the visa status on the official UAE immigration channels once issued.\n2. **Avoid non-refundable tickets and hotels** until the visa is in your hands.\n3. If you plan a **stopover in Dubai on a Pakistani passport**, ask the airline in writing whether the transit or stopover product is available for your passport before you book.\n4. Do not work on a visit visa. If you want a job in the UAE, use the registered overseas-employment route.\n5. Re-check before each trip. This position has changed several times in 2026.`,
      },
    ],
  },

  {
    slug: "eu-entry-exit-system-uae-advisory-airport-queues",
    title: "EES Border Checks: UAE Warns of 3-Hour Schengen Queues",
    metaDescription:
      "On 21 December 2026 the UAE Foreign Ministry warned travellers to Europe about long queues from the EU Entry/Exit System biometric checks. What EES is, who it affects, and how to avoid missing your connection.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 4,
    tags: ["EES", "entry exit system", "schengen", "biometric border check", "airport queues", "uae advisory"],
    sources: [
      { label: "UAE issues travel advisory over delays linked to new Schengen entry system — The National, 21 Dec 2026", url: "https://thenationalnews.com/news/uae/2026/12/21/uae-issues-travel-advisory-over-delays-linked-to-new-schengen-entry-system" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `On **21 December 2026**, the UAE Ministry of Foreign Affairs advised UAE citizens and residents travelling to Europe to **allow extra airport time** because of the EU's new **biometric border checks**. The ministry warned that passport-control waits **could exceed three hours at some airports** during peak periods, which raises the risk of **missed onward flights**, especially on **short connections at the first Schengen airport**.\n\nThe advisory, as reported by The National, **does not name airports** and **gives no start date or rollout schedule**.`,
      },
      {
        heading: "What the Entry/Exit System is",
        body: `The EU's **Entry/Exit System (EES)** applies at **Schengen-zone borders**. According to the report:\n\n- It **replaces manual passport stamping** for eligible non-EU travellers with **digital entry and exit records**.\n- **Facial images and fingerprints** are collected at first registration and **verified on later entries and exits**.\n- It covers **non-EU nationals on short stays**, and is meant to **flag visa overstays** and strengthen border management.\n\nThe advisory mentions **no exemptions**. For eligibility, dates and which border points use it, check the official EU or national border-authority pages before you travel.`,
      },
      {
        heading: "What this means for your trip",
        body: `| Situation | Practical effect |\n|---|---|\n| First time entering the Schengen area | You are likely to be registered with a face image and fingerprints, which takes longer than a stamp |\n| Later trips | Your details are verified against the record rather than re-collected |\n| Short connection at the first Schengen airport | Highest risk of missing the next flight if queues are long |\n| Peak travel days | The ministry says waits could pass three hours at some airports |`,
      },
      {
        heading: "The ministry's advice",
        body: `- **Arrive early** for check-in, security and passport control.\n- Be **ready for biometric registration** on your first Schengen entry.\n- **Avoid tight connections**, especially at the first European airport.\n- Check **passport validity** and entry conditions, and keep **tickets and accommodation documents** with you.\n- **Monitor airline and airport updates** before and during the trip.\n\nIf you book a multi-leg itinerary on separate tickets, a long queue can cost you the whole onward flight. A single ticket with a protected connection is safer.`,
      },
      {
        heading: "What we could not verify",
        body: `This guide rests on **one news report of the UAE advisory**. We did not find the advisory text on an official page, and the report gives no airports, dates or exemptions. Treat the "three hours" figure as the ministry's warning for peak periods, not an average wait.`,
      },
    ],
  },

  {
    slug: "kuwait-work-visa-pakistanis-status-2026",
    title: "Kuwait Work Visa for Pakistanis 2026: Is It Open?",
    metaDescription:
      "Kuwait lifted its 19-year visa ban on Pakistanis in May 2025 and now issues work, family, visit and tourist visas. How hiring works through PAM, what is still unconfirmed in Dec 2026, and the scams to avoid.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["kuwait visa", "kuwait work visa pakistan", "kuwait visa ban lifted", "PAM", "overseas employment"],
    sources: [
      { label: "Kuwait ends 19-year visa ban on Pakistanis, thousands of jobs ahead — Gulf News", url: "https://gulfnews.com/world/asia/pakistan/thousands-of-jobs-ahead-as-kuwait-ends-longstanding-visa-ban-on-pakistanis-1.500156329" },
      { label: "Kuwait lifts visa ban on Pakistani citizens after 19-year hiatus — Geo News, 27 May 2025", url: "https://www.geo.tv/amp/606360-kuwait-lifts-visa-ban-on-pakistani-citizens-after-19-year-hiatus" },
      { label: "Kuwait lifts 19-year visa ban on Pakistanis — Dawn", url: "https://www.dawn.com/news/1913873/kuwait-lifts-19-year-visa-ban-on-pakistanis" },
      { label: "Pakistan says will resume exporting skilled workers to Kuwait — Arab News", url: "https://www.arabnews.com/node/2610587/pakistan" },
      { label: "Kuwait Work Visa for Pakistanis 2026: Is It Open? — HCM Global (recruiter blog, secondary)", url: "https://hcmglobalgroup.com/kuwait-work-visa-pakistanis-2026" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `**Yes. Kuwait's visa ban on Pakistanis was lifted in May 2025, after about 19 years.**\n\n- Pakistan's Ministry of Overseas Pakistanis said Kuwait resumed issuing **work, family, visit, dependent, tourist and commercial visas** to Pakistani nationals. The ministry's focal person said these visas can be obtained through Kuwait's **online platform**.\n- Gulf News reported opportunities mainly in **healthcare, oil and energy, and skilled labour**, and an initial batch of about **1,200 nurses**.\n- Pakistan's overseas-employment ministry later said it would **resume exporting skilled workers** to Kuwait (Arab News).\n\nThe ban lifting does **not** mean every job offer is genuine, and it does not remove the need for a real employer.`,
      },
      {
        heading: "What is confirmed and what is not",
        body: `| Item | Status |\n|---|---|\n| Visa ban lifted (May 2025) | Reported by Dawn, Geo, Gulf News and others, citing Pakistan's government |\n| Visa categories reopened | Work, family, visit, dependent, tourist, commercial, as stated by Pakistan's ministry focal person |\n| Applications through an online platform | Stated by the same official |\n| Labour agreement (MoU) between Pakistan and Kuwait | A recruiter blog says the countries agreed in Feb 2026 to prepare one; **we found no confirmation that it has been signed** |\n| Fees, exact document sequence, visa validity | **Not confirmed**: no official fee schedule found |`,
      },
      {
        heading: "How hiring usually works",
        body: `A worker cannot simply "buy" a work visa. The typical path, as summarised by a recruiter blog and not by an official page, is:\n\n1. Get a **written offer** from a registered Kuwaiti employer.\n2. Confirm the employer is registered and has access to Kuwait's **Public Authority for Manpower (PAM)** system.\n3. The **employer** requests the work permit through PAM.\n4. Complete the **medical and document** steps.\n5. When the visa is issued, check your **name, employer and dates**.\n6. Complete residence and registration after you arrive.\n\nDocuments commonly asked for: passport, CNIC copies, educational and trade certificates (attested), the offer letter, a medical fitness report, police clearance if required, and photos. Nurses and other health workers also need a professional licence path. **Confirm the exact list with the employer and the official portal.**`,
      },
      {
        heading: "Scams to avoid",
        body: `Gulf visa demand attracts fake agents. Be cautious if you see:\n\n- a **visit visa sold as a work visa**,\n- a "**guaranteed**" visa or job,\n- **large payments before you have a written offer**,\n- an agent **holding your passport**,\n- urgent social-media offers, or "**special quota**" and "direct visa" claims.\n\nPakistani workers can check overseas-employment rules with the **Bureau of Emigration and Overseas Employment** and the **Pakistan Embassy in Kuwait**, and should report suspect agents there.`,
      },
      {
        heading: "Before you pay anyone",
        body: `1. Ask for the **employer's name and registration details** and verify them independently.\n2. Get the **offer and the cost breakdown in writing**.\n3. Never hand over your original passport to an agent before the visa process is clear.\n4. Check the **visa itself** on arrival-side official channels when issued, and make sure it is a **work** visa with your employer's name.\n5. Re-check this page's date: policies for Gulf labour recruitment change often.`,
      },
    ],
  },

  {
    slug: "us-immigrant-visa-pause-ended-pakistan-visa-bond",
    title: "US Immigrant Visa Pause Is Over: What Pakistanis Should Know",
    metaDescription:
      "The State Department says its 75-country immigrant visa pause, which included Pakistan, ended on 21 August 2026. Pakistan is also not on the new US visa-bond list of 50 countries. What is confirmed and what still applies.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 5,
    tags: ["us immigrant visa pause", "pakistan us visa", "us visa bond", "green card", "immigrant visa"],
    sources: [
      { label: "US announces suspension of immigrant visa processing for Pakistan, 74 other countries from Jan 21 — Dawn, 14 Jan 2026", url: "https://www.dawn.com/news/1966944" },
      { label: "US immigrant visa processing pause: Pakistanis can still submit applications — Dawn, 15 Jan 2026", url: "https://www.dawn.com/news/1967126" },
      { label: "US Immigrant Visa Pause Lifted for Pakistan: Next Steps — Pakistan Era", url: "https://pakera.pk/us-immigrant-visa-pause-lifted-pakistan-court-order/" },
      { label: "Pakistan gets a pass on new US visa bond rule — Dawn, 4 Aug 2026", url: "https://www.dawn.com/news/amp/2020480" },
      { label: "US visa bond scheme leaves Pakistan out — Express Tribune, 5 Aug 2026", url: "https://tribune.com.pk/story/2622119/us-visa-bond-scheme-leaves-pakistan-out" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `- The US State Department **paused immigrant visa issuance** for nationals of **75 countries, including Pakistan**, from **21 January 2026**.\n- Law-firm and Pakistani news coverage say the State Department confirmed on its official page, updated **28 August 2026**, that the pause is **"no longer in effect" as of 21 August 2026**, after a federal court ruling.\n- Pakistan is **not on the list of 50 countries** covered by the permanent US **visa bond** programme, according to Dawn and the Express Tribune.\n- **Non-immigrant visas** (tourist, student, work) were **never part of the pause**.`,
      },
      {
        heading: "Timeline",
        body: `| Date | What happened |\n|---|---|\n| 14 Jan 2026 | State Department announced an immigrant-visa pause for Pakistan and 74 other countries, effective 21 January, over public-charge and vetting concerns |\n| 15 Jan 2026 | State Department clarified that applicants could still **submit applications and attend interviews**, but **no immigrant visas would be issued** during the pause |\n| 21 Jan 2026 | Pause took effect |\n| 1 Aug 2026 | Permanent visa bond rules took effect (Pakistan not covered) |\n| 21 Aug 2026 | Pause reported **no longer in effect** after a court ruling |\n| 28 Aug 2026 | State Department updated its page to say so |`,
      },
      {
        heading: "What the end of the pause does and does not mean",
        body: `Ending the pause removes **that** reason for refusing an immigrant visa. It does **not** mean automatic approval. Normal eligibility, security screening and **public-charge** checks still apply, and other country-specific measures may remain.\n\nPakistan Era reports that the **US Embassy in Islamabad says it is processing immigrant visas in all categories, but waits are long**. A separate report dated 21 December 2026 cites a Cato Institute estimate that **more than 200,000** immigrants worldwide are still waiting abroad for approval. That figure is an estimate, not an official statistic.\n\nIf your case was refused or delayed during the pause, ask the embassy or your lawyer how your case is being handled now. Court-ordered steps for re-reviewing earlier refusals were reported to be **on hold**, so do not assume anything.`,
      },
      {
        heading: "The US visa bond: does it apply to Pakistanis?",
        body: `Dawn reported that the US made its **visa bond programme permanent**. Under it, a consular officer may require selected applicants to post a **refundable bond of $10,000 to $20,000** before issuing a **B-1 business or B-2 tourist** visa.\n\n- It covers **50 countries**, including Bangladesh and Nepal. **Pakistan and India are not on the list.**\n- The bond is **not automatic**. Officers decide case by case.\n- It is **refunded** if you follow your visa conditions and leave the US before your authorised stay ends. Overstaying risks forfeiture.\n- Dawn says **no reason was given** for leaving Pakistan off the list.`,
      },
      {
        heading: "What to do now",
        body: `1. Use only the **official US embassy and State Department pages** for your case. Treat "guaranteed approval" offers as scams.\n2. If you applied before 21 January 2026, check your **case status** and keep your documents current.\n3. For a tourist or business visa, the bond rule is **not currently reported to apply to Pakistani passports**, but check again before you apply, since the list can change.\n4. Keep an eye on the embassy's announcements for interview wait times.`,
      },
    ],
  },

  {
    slug: "pak-id-online-passport-visa-services-overseas-pakistanis-2027",
    title: "Pak ID for Overseas Pakistanis: Passport, NICOP From Jan 2027",
    metaDescription:
      "From 1 Jan 2027 NADRA and passport offices abroad stop routine services and move to Pak ID. What changes, NICOP fees for the Middle East, steps, and what is unclear.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-30",
    readingTimeMinutes: 6,
    tags: ["pak id", "nadra", "nicop", "overseas pakistanis", "pakistan passport online", "nicop fee uae saudi", "nadra uan overseas"],
    sources: [
      { label: "Pakistanis in UAE to get online passport and visa services from Jan 1, 2027 — Gulf Today (13 Dec 2026)", url: "https://www.gulftoday.ae/news/2026/12/13/pakistanis-in-uae-to-get-online-passport-and-visa-services-from-jan1-2027" },
      { label: "Overseas Pakistanis to access passport, CNIC and visa services via Pak ID — Business Recorder", url: "https://www.brecorder.com/news/40453364" },
      { label: "Overseas Nadra, passport desks to shift routine services online from Jan 1 — Dawn", url: "https://dawn.com/news/2050758" },
      { label: "NADRA launches dedicated UAN helpline for overseas Pakistanis — Dawn", url: "https://www.dawn.com/news/2053004/nadra-launches-dedicated-uan-helpline-to-facilitate-overseas-pakistanis" },
      { label: "NADRA, passport offices abroad to stop routine services from January 1 — Daily Pakistan (12 Dec 2026)", url: "https://en.dailypakistan.com.pk/12-Dec-2026/nadra-pakistan-passport-offices-abroad-to-stop-routine-services-from-january-1-naqvi" },
      { label: "Overseas Pakistanis to access passport, NADRA services online through Pak ID — Pakistan Connect", url: "https://thepakistanconnect.com/overseas-pakistanis-pak-id/" },
      { label: "How Overseas Pakistanis Can Apply for NICOP — ProPakistani (23 Jul 2026)", url: "https://propakistani.pk/2026/07/23/how-overseas-pakistanis-can-apply-for-nicop/" },
      { label: "NADRA explains how overseas Pakistanis can apply for first NICOP online — TechJuice", url: "https://techjuice.pk/nadra-explains-how-overseas-pakistanis-can-apply-for-first-nicop-online" },
      { label: "NADRA Smart NICOP fee for UAE, Saudi Arabia (Feb 2024) — Pakistan Observer", url: "https://pakobserver.net/nadra-smart-nicop-fee-for-uae-saudi-arabia-feb-2024-update/" },
      { label: "No entry for overseas Pakistanis on expired Nicop under new rules — Khaleej Times", url: "https://www.khaleejtimes.com/uae/no-entry-for-overseas-pakistanis-on-expired-nicop-under-new-rules" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `Pakistan's Interior Minister **Mohsin Naqvi** announced on **Saturday 12 December 2026** that from **1 January 2027** NADRA and passport offices abroad will **stop routine public services**, and overseas Pakistanis will use the **Pak ID** platform and mobile app for **passports, identity cards (including NICOP) and visa-related services**. Business Recorder, Dawn, Daily Pakistan and Pakistan Connect report this. Gulf Today dates its story 13 December.\n\nThe offices abroad are to stay open only for **two designated categories and emergency cases**. Naqvi said the aim is to end queues, long appointment waits and what he called the \"agent mafia\".`,
      },
      {
        heading: "What changes on 1 January 2027",
        body: `| Item | What was reported |\n|---|---|\n| Routine services at NADRA and passport offices abroad | Stop from 1 January 2027 |\n| Where services move | Pak ID platform and mobile app |\n| Services named | Passports, identity cards, visa-related services |\n| Offices that stay open | Two designated categories plus emergency cases |\n| New support line | NADRA UAN **111-092-786**, with the number of service agents reported as **quadrupled** (announced 22 December) |\n\nDawn says Naqvi did not name the two categories, and that **an official** described them as people **seeking modifications** and people **applying for the first time**. We treat that as reported, not official. Dawn also notes the app launched in 2021 and that some citizens had waited **over two months** for appointments.`,
      },
      {
        heading: "NICOP online: fees reported for the Middle East",
        body: `You can already apply for a NICOP through the Pak ID app. ProPakistani (July 2026) lists two fee zones for a new Smart NICOP:\n\n| Processing | Zone A: US and Europe | Zone B: Middle East and Africa | NADRA processing time |\n|---|---|---|---|\n| Normal | USD 39 | USD 20 | 31 days |\n| Urgent | USD 57 | USD 30 | 23 days |\n| Executive | USD 75 | USD 40 | 9 days |\n\nThat page does not list which countries sit in each zone. A February 2024 Pakistan Observer report put the **UAE and Saudi Arabia in Zone B at USD 20, 30 and 40**, which matches. Local service charges, currency conversion or delivery costs may apply, so **confirm the amount in the app before you pay**.`,
      },
      {
        heading: "How to apply for a NICOP in the app",
        body: `ProPakistani and TechJuice describe these steps for overseas applicants aged 18 and over:\n\n1. Download the official **NADRA Pak ID** app from Google Play or the App Store and check the publisher is NADRA.\n2. Create an account with email, mobile number and identity details.\n3. Choose **NICOP** and the type: fresh, renewal, modification or lost/reprint.\n4. Enter personal, parent, spouse, address, contact and passport or nationality details.\n5. Upload a photo that meets NADRA's rules.\n6. Complete **biometric verification**. Depending on the case this may need a parent or blood relative, or a visit to a registration centre.\n7. Upload the required documents.\n8. Complete **attestation or witness verification** if the app asks.\n9. Pay by debit or credit card, submit, and save the **tracking number**.\n\nProPakistani says a Pakistani passport is commonly used as proof but is **not stated as strictly required**. A foreign passport, residence permit or an undertaking verified by a Pakistani mission may be accepted depending on the case.`,
      },
      {
        heading: "Passport services: what is and is not clear",
        body: `The announcement says passport services will be available through Pak ID from 1 January 2027. The reports we found do **not** explain how a **first-time or renewal passport** will handle fingerprints and photographs abroad, what the **fees** will be, or how the **passport is delivered**. Until NADRA or the Passport Office publishes a process, use only the **Pak ID app and official sites**, and do not pay anyone for a \"special online passport slot\".`,
      },
      {
        heading: "Expired NICOP warning",
        body: `Khaleej Times (July 2026) reported that overseas Pakistanis travelling on foreign passports must carry a **valid NICOP** for visa-free entry into Pakistan, and that an **invalid or expired NICOP** may mean they are not allowed to enter. If yours expires soon, renew it **before** you travel, and before the January change adds new demand on the app.`,
      },
      {
        heading: "NADRA's warning about private agents",
        body: `NADRA urged applicants to use **official offices and authorised online platforms**. It warned against private firms that reportedly sold **preferential NICOP and passport appointments** in London for a fee while displaying government insignia. NADRA says it has **authorised no such firms**, will **not take responsibility** for financial or data losses, and has begun **legal action**.\n\nThe lesson is simple: **do not pay a third party for a \"priority appointment\"** unless NADRA or the embassy itself lists them.`,
      },
      {
        heading: "What is still unclear",
        body: `- **Which two categories** stay open abroad (reports differ in detail, and the minister did not name them).\n- **Whether it applies to every country** from day one. Dawn names no countries.\n- **What \"visa-related services\" means** in practice. The reports do not say whether this covers visas for foreign nationals or services for Pakistanis.\n- **The date**: Business Recorder, Dawn and Daily Pakistan give 12 December for the announcement, Gulf Today 13 December.\n- **Fees and delivery** for passports through the app.\n\nThis guide will be updated after 1 January 2027 when official instructions appear.`,
      },
      {
        heading: "How to prepare",
        body: `1. Install the **official NADRA Pak ID** app now and create your account while the load is low.\n2. Check your **NICOP, CNIC and passport expiry dates** and renew early.\n3. Keep clear scans of your documents, a recent photo and your **tracking number** for any pending application.\n4. Save the NADRA UAN **111-092-786** from NADRA's own channels.\n5. Ignore links on social media or messaging apps. Report anyone offering a \"guaranteed\" or \"priority\" service in your name to NADRA.`,
      },
    ],
  },
  {
    slug: "qatar-family-residence-visa-salary-documents-2026",
    title: "Qatar Family Residence Visa 2026: Salary, Documents, Steps",
    metaDescription:
      "How to bring your wife and children to Qatar on a family residence visa: the QAR 10,000 salary rule (QAR 6,000 with employer housing), eligible professions, documents, Metrash steps and where sources disagree on fees.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["qatar family visa", "qatar family residence visa", "metrash", "qatar id", "family sponsorship"],
    sources: [
      { label: "Qatar Family Residence Visa 2026 — Qatar Visa Help (secondary)", url: "https://qatarvisahelp.com/qatar-family-residence-visa-2026/" },
      { label: "Qatar Family Residence Visa 2026: Salary Rule and Fees — Wathim (secondary)", url: "https://www.wathim.com/blog/qatar-family-residence-visa-guide" },
      { label: "Qatar Entry Visa vs Work Visa vs Family Residence Visa Explained — Qatar Living", url: "https://www.qatarliving.com/assets/article/qatar-entry-work-family-visa-explained" },
      { label: "Apply for Family Residence Visa Qatar: 2026 Guide — Qatar Alive (secondary)", url: "https://qataralive.com/apply-family-residence-visa-qatar/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `To sponsor your family for **long-term residence** in Qatar you generally need:\n\n- a valid **Qatar ID (QID)** of your own,\n- a salary of at least **QAR 10,000 a month**, or **QAR 6,000 if your employer provides family housing** (shown in your contract),\n- a **technical, specialised or non-labour profession** on your QID,\n- suitable accommodation and **health insurance** for each dependant.\n\nYou apply through the **Metrash app** or the **Ministry of Interior (MOI) e-services**. Most secondary guides we read agree on these figures, but we could not open the MOI page itself, so confirm the thresholds on Metrash before you plan around them.`,
      },
      {
        heading: "Family residence vs family visit",
        body: `| | Family residence visa | Family visit visa |\n|---|---|---|\n| Purpose | Family **lives** in Qatar | Short **visit** |\n| Qatar ID issued | Yes | No |\n| Typical length | Tied to residence permit (renewable) | About 30 to 90 days, as reported |\n| Medical test and biometrics | Yes, after arrival | Not generally |\n| Right to work | No | No |\n\nIf your goal is only a few weeks together, see our guide on Qatar visit and family visit visas.`,
      },
      {
        heading: "Who qualifies as a sponsor",
        body: `Secondary guides describe the MOI checks as automated and tied to your **contract and WPS-verified salary**:\n\n| Situation | Reported minimum |\n|---|---|\n| Salary without employer family housing | QAR 10,000 a month |\n| Private sector with employer-provided family housing | QAR 6,000 a month |\n\nTwo points that cause rejections:\n\n- A **cash housing allowance does not automatically count**. Reports say MOI wants **employer-provided family housing** shown in the contract or a company letter.\n- **Labour-classified jobs** (for example drivers, cleaners, general labourers) are generally **not eligible**, even at a higher salary.\n\nOlder pages mention QAR 7,000 with housing. We treat that as outdated and recommend using the figures above, then checking Metrash.`,
      },
      {
        heading: "Documents usually requested",
        body: `- Your **Qatar ID** and passport copy.\n- **Attested marriage certificate** and **attested birth certificates** for children. Attestation normally runs through your home country's foreign ministry and the Qatar embassy, so start early.\n- Passport copies and photos for each dependant.\n- Your **employment contract** or a salary/housing letter from your employer.\n- Proof of **accommodation** and **health insurance**.\n\nThe exact checklist can change per case, so use the one shown in Metrash.`,
      },
      {
        heading: "Steps and costs",
        body: `1. Check you meet the salary, housing and profession rules.\n2. Attest your family documents.\n3. Apply in **Metrash** or through MOI e-services (employers' PROs often file for staff).\n4. After approval and arrival, the family completes a **medical test, biometrics and Qatar ID** issuance.\n\n**Costs:** Qatar Living reports the current MOI fee for the initial family residence visa as **QAR 200**. Sources disagree on the later residence-permit/QID fee (figures of QAR 400 and QAR 500 per person per year appear), and one guide mentions QAR 500 to convert a visit visa. **We could not verify the fee schedule**, so use the amount shown in the MOI service when you apply. Typical approval times of two to four weeks are reported by secondary sites, not by MOI.`,
      },
    ],
  },

  {
    slug: "qatar-visit-visa-hayya-family-visit-companion",
    title: "Qatar Visit Visas 2026: Hayya, Family Visit and Companion",
    metaDescription:
      "Qatar visit visa routes in 2026: Hayya tourist visa, GCC resident visa, the QAR 100 companion visa for GCC citizens, family visit visas via Metrash, who needs one, and what sources say about fees.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["qatar visit visa", "hayya", "qatar family visit visa", "qatar tourist visa", "qatar companion visa"],
    sources: [
      { label: "Qatar Tourist Visa via Hayya: Step-by-Step Guide — Qatar Living, 22 Nov 2026", url: "https://www.qatarliving.com/en/article/qatar-tourist-visa-hayya-how-to-apply" },
      { label: "Qatar Family Visit Visa: How to Apply Online — Qatar Living, 22 Nov 2026", url: "https://www.qatarliving.com/en/article/qatar-family-visit-visa-apply-online" },
      { label: "Qatar Publishes New Fee for Companion Visa — Legit.ng", url: "https://www.legit.ng/world/1742602-qatar-publishes-fee-companion-visa-applied-online/" },
      { label: "Qatar Visit Visa for GCC Residents 2026 — Visarun (secondary)", url: "https://visarun.ai/blog/qatar-visit-visa-for-gcc-residents-2026" },
      { label: "Qatar Family Visit Visa: Everything You Need to Know — Wego", url: "https://blog.wego.com/?p=108358" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `Which Qatar visit route you use depends on **who you are and who is inviting you**:\n\n| You are | Usual route |\n|---|---|\n| Visa-exempt nationality | Enter without a prior visa (check the MOI list) |\n| Other nationality needing a visa | **Hayya tourist visa (A1)**, applied for before you travel |\n| Resident of another GCC country | Hayya **GCC resident visa (A2)** or the MOI visa on arrival, screened by profession |\n| Companion of a GCC citizen | **Hayya A4 companion visa**, applied online |\n| Relative of a Qatar resident | **Family visit visa** sponsored by the resident |\n\nQatar Tourism now calls what used to be "visa on arrival" **"visa-free entry"** in some places, but conditions still depend on nationality. Always use the official nationality checker rather than a friend's experience.`,
      },
      {
        heading: "Hayya tourist visa (A1)",
        body: `Qatar Living's step-by-step guide says visa-exempt nationalities may enter without a prior application, while nationalities that require a visa should apply for the tourist visa **through Hayya before travelling**, on the website or the Hayya app. **Each adult family member applies on their own account.** The same guide says official MOI material does **not publish a fixed fee** for the Hayya tourist visa: the amount, if any, appears at checkout.\n\nSome third-party guides quote about **QAR 100** for certain e-visas and visa-on-arrival categories, and approval times of a few working days. Treat those as indicative.`,
      },
      {
        heading: "GCC residents and the A4 companion visa",
        body: `Visarun reports that, as of September 2026, GCC residents have two paid routes: the **Hayya GCC resident visa (A2)** approved before you fly, and the **MOI visa on arrival** at about **QAR 100 for up to 30 days**, both screened by profession. This is a secondary source, so check eligibility yourself.\n\nFor companions of **GCC citizens**, outlets report the **A4 companion visa** is applied for entirely online through the Hayya portal or app, with a **non-refundable QAR 100** fee and no embassy visit.`,
      },
      {
        heading: "Family visit visa (sponsored by a Qatar resident)",
        body: `If a family member lives and works in Qatar, they can apply for you through **Metrash or the MOI website**, with no office visit needed (Qatar Living):\n\n1. Open Metrash and tap **Visa**.\n2. Choose **Issue Visa**.\n3. Select **Family Visit**.\n4. Open **Family Visit Application**.\n\nWhat to expect, from Wego and other guides:\n\n- It is mainly for immediate family but, according to Wego, **can now also be issued to other relatives** of the resident.\n- **Each person, including infants, needs their own visa**, and visitors need **health insurance** for the stay.\n- The visa **does not allow work**.\n- Reported length is about **30 to 90 days**.\n- Qatar Living says official family-visit sources **do not publish the government fee**, so we are not quoting one. Some secondary sites mention **QAR 200** and a salary floor of **QAR 5,000** for the sponsor; we could not verify either.`,
      },
      {
        heading: "Before you book",
        body: `1. Confirm which route applies to **your passport** on the MOI visa service.\n2. Apply **before** buying non-refundable flights.\n3. Carry the visa PDF or Hayya QR code, a **hotel or host address**, a **return ticket** and **insurance**.\n4. For Pakistani, Indian and Thai passports, read our separate guide: there is a **hotel-booking rule through Discover Qatar** and the position at Doha airport has been unsettled.\n5. Use only official portals and be wary of anyone selling "guaranteed" visas.`,
      },
    ],
  },

  {
    slug: "dubai-family-visa-sponsorship-salary-documents-2026",
    title: "Dubai Family Visa 2026: Salary, Documents, Parents",
    metaDescription:
      "How to sponsor your wife, children or parents in Dubai: the AED 4,000 salary rule (AED 3,000 with housing), documents, the GDRFA vs ICP difference, the parents' route and typical timelines.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["dubai family visa", "uae family sponsorship", "gdrfa", "icp", "sponsor parents dubai"],
    sources: [
      { label: "Family visa sponsorship in the UAE in 2026 — Upper Setup (cites u.ae, ICP, GDRFA)", url: "https://uppersetup.com/en/blog/family-visa-sponsorship-in-the-uae-in-2026-spouse-children" },
      { label: "UAE Family Visa Sponsorship 2026: Salary, Fees and Steps — Vivos Group (position at 8 Oct 2026)", url: "https://vivosgroup.com/ae/insights/uae-family-residence-visa-sponsorship/" },
      { label: "UAE Family Visa: Sponsoring Your Wife and Children — Global Sky Visa", url: "https://www.globalskyvisa.ae/family-visa-dubai" },
      { label: "Family Visa Sponsorship in Dubai — UAE Expert Hub", url: "https://www.uaeexperthub.com/process/family-visa-sponsorship-dubai/" },
      { label: "Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)", url: "https://icp.gov.ae/en/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `To sponsor a spouse and children in the UAE, secondary guides that cite the **UAE Government portal (u.ae), ICP and GDRFA Dubai** all give the same test:\n\n- a **monthly salary of at least AED 4,000**, or **AED 3,000 if your employer provides your accommodation**,\n- a valid **UAE residence visa and Emirates ID**,\n- **suitable housing**. In Dubai, GDRFA asks for an attested **Ejari tenancy** or a **title deed** in the sponsor's name.\n\nThe figure is set at administrative level, so we could not match it to a published law. **Confirm it on the GDRFA Dubai or ICP service page** before you apply.`,
      },
      {
        heading: "Who you can sponsor",
        body: `- **Spouse.**\n- **Children:** guides say **unmarried daughters of any age** and **sons under 25**.\n- **Parents:** a separate, stricter route (below).\n\nThe dependant's visa can run **1, 2 or 3 years** but can never expire after **your own permit**. Women residents who meet the same income and housing test can sponsor eligible family members.`,
      },
      {
        heading: "Documents usually needed",
        body: `- Your **residence visa and Emirates ID**, valid at the time of application.\n- Each family member's **passport**, valid for at least six months, and photo.\n- **Attested marriage certificate** and **birth certificates**, usually attested in the home country and by the UAE embassy.\n- A **salary certificate** or attested employment contract. Business owners can use their **trade licence and bank statements** instead.\n- The **tenancy contract** (Ejari in Dubai) or title deed.\n- **Health insurance**, which Dubai law requires the sponsor to provide, plus the **medical fitness test** and Emirates ID for each family member once they are in the UAE.\n\nDubai residents typically open a **sponsor file at an Amer centre**, reported at about **AED 230** for a first-time file. Treat typing-centre quotes as indicative.`,
      },
      {
        heading: "Parents: a different route",
        body: `Standard family rules do not simply extend to parents. According to Vivos Group's October 2026 summary, **GDRFA Dubai uses a humanitarian route**: a **salary of at least AED 10,000**, an attested tenancy contract, **three months' bank statements**, committee review and a **guarantee of AED 5,000 per approved request** (maximum AED 15,000).\n\nThere is also a **humanitarian route for a wife and children** where the salary is under AED 4,000 and their permits expired or were cancelled inside the UAE. Check GDRFA directly before relying on these details.`,
      },
      {
        heading: "Dubai (GDRFA) vs other emirates (ICP)",
        body: `| | Dubai | Abu Dhabi, Sharjah and others |\n|---|---|---|\n| Authority | GDRFA Dubai | ICP |\n| Income test | AED 4,000, or 3,000 with housing | Same |\n| Housing proof | Ejari or title deed | Tenancy documents |\n| Sponsor file | Opened at an Amer centre | Active sponsor file required |\n| Processing | About 48 hours for the visa step, excluding medical and attestation (reported) | Varies |`,
      },
      {
        heading: "Mistakes that delay applications",
        body: `1. Attesting documents **late**. This is the slowest step.\n2. Applying when your **own visa is close to expiry**.\n3. Using a lookalike website. **Type official addresses yourself** and use the ICP smart app or GDRFA channels.\n4. Assuming a **visit visa converts easily** into a residence visa without checking the in-country status-change rules.\n5. Letting dependants' visas lapse. Renewal grace periods are covered in our Dubai residence-renewal guide.`,
      },
    ],
  },

  {
    slug: "uae-freelance-visa-azad-visa-explained-2026",
    title: "UAE Freelance Visa vs Azad Visa: Costs and Rules (2026)",
    metaDescription:
      "People often search for an 'azad visa' in the UAE. The legal alternative is a freelance permit and visa. Costs from AED 7,500, who needs an NOC, what is unconfirmed, and why working on a visit visa is a violation.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["uae freelance visa", "azad visa", "dubai freelancer permit", "gofreelance", "freelance visa cost"],
    sources: [
      { label: "Freelance visa in Dubai: permit vs LLC, cost, rules — Legarithm", url: "https://legarithm.io/uae/blog/freelance-permit-vs-llc/" },
      { label: "Dubai Freelance Visa (2026): Costs, Requirements & Setup — Al Arabiya Group (secondary)", url: "https://alarabiyagroup.ae/dubai-freelance-visa-2026/" },
      { label: "Dubai Freelance Visa 2026: Costs, Requirements and How to Apply — Jobs in Dubai", url: "https://jobsindubai.ae/moving-to-dubai/freelance-visa/" },
      { label: "Freelance Visa UAE 2026: Permit, Cost and Setup Guide — Emirabiz", url: "https://emirabiz.com/uae-freelance-permit/" },
      { label: "UAE Visit Visa From Pakistan: Current Position — Pakistan Era", url: "https://pakera.pk/uae-visit-visa-pakistan-position/" },
    ],
    sections: [
      {
        heading: "What people mean by an \"azad visa\"",
        body: `In Roman Urdu and Hindi searches, **"azad visa"** (free visa) usually means a visa that is **not tied to a real employer or job**, so the holder looks for work freely. It is a popular term, **not an official UAE visa category**, and we found no UAE authority that issues a visa under that name.\n\nA visit visa is **not permission to work**. Pakistan Era notes that working on one is a violation and leaves the worker without the protections of registered overseas employment. If you want to work for yourself legally in the UAE, the lawful route is a **freelance permit with a matching residence visa**, explained below.`,
      },
      {
        heading: "How a freelance visa actually works",
        body: `A **freelance permit** authorises you to work independently in a listed activity. A **residence visa** is a separate step that lets you live in the UAE under that permit.\n\n- Typical requirements reported: valid passport (six months), educational certificates, a clean record, a medical test, and in some cases **two years of experience**.\n- If you are **currently employed in the UAE**, you generally need a **No Objection Certificate (NOC)** from your sponsor before you freelance legally.\n- The 5-year **Green Visa** for self-employed people has stricter conditions. Jobs in Dubai reports a **MOHRE freelance permit**, a degree or specialised diploma, and income of **AED 360,000 a year over the past two years** or proof of solvency.`,
      },
      {
        heading: "What it costs",
        body: `Published figures vary by source and free zone. Reported government-level items for Dubai's **GoFreelance** (Dubai Development Authority) route:\n\n| Item | Reported amount (AED) |\n|---|---|\n| Freelance permit | 7,500 a year, plus about 20 in Knowledge and Innovation Dirhams |\n| Establishment card | About 2,000 |\n| Two-year residence visa | About 5,042 |\n\nWith the medical test, Emirates ID and insurance, **first-year totals are quoted between about AED 9,000 and AED 20,000** depending on the free zone and what is included. Advertised "from AED 6,000" prices rarely cover everything. **Ask for a written itemised quote.**`,
      },
      {
        heading: "What we could not confirm",
        body: `- Emirabiz states that some Dubai clusters **suspended visa issuance in 2026** and that freelancers use permits from another emirate with Dubai residency. Another source lists the GoFreelance visa at AED 5,042. **These conflict**, so ask the free zone whether it currently issues the **residence visa** and not just the permit.\n- Exact eligibility lists, processing times and renewal costs.\n- Whether a freelance visa lets you **sponsor family** in your case. The family sponsorship income test still applies, so see our Dubai family visa guide.`,
      },
      {
        heading: "Protect yourself",
        body: `1. Do not buy a "free visa" or "azad visa" from an agent. If the person selling it is not your employer or a licensed free zone, you may be paying for a visit visa or nothing at all.\n2. Deal only with **licensed free zones or official government channels**. Check the permit on the authority's own site.\n3. Get **fees, validity and cancellation terms in writing**.\n4. Never hand your passport to a middleman.\n5. If you are unsure whether your plan is legal, ask the authority first and avoid working until your permit is issued.`,
      },
    ],
  },
  {
    slug: "uk-visa-changes-january-2027-graduate-visa-settlement",
    title: "UK Visa Changes From January 2027: What Applies to You",
    metaDescription:
      "Dated list of UK rule changes from 1 January 2027: Graduate visa cut to 18 months, 10-year settlement for many Skilled Worker holders from 27 January, and who is exempt.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 6,
    tags: ["uk visa 2027", "graduate visa 18 months", "skilled worker settlement", "uk ilr 10 years", "uk immigration rules"],
    sources: [
      { label: "UK visa changes 2027: Who will have to wait longer for permanent residence? — Gulf News (last updated 13 Dec 2026)", url: "https://gulfnews.com/world/europe/uk-visa-changes-2027-who-will-have-to-wait-longer-for-permanent-residence-1.500782449" },
      { label: "UK Reduces Stay Duration for Graduate International Students — ProPakistani", url: "https://propakistani.pk/2025/10/16/uk-reduces-stay-duration-for-graduate-international-students/amp/" },
      { label: "UK Graduate visa cut to 18 months for 2027 graduates — Bloom Pakistan", url: "https://bloompakistan.com/?p=114275" },
      { label: "Flash Alert 2026-072 — KPMG (English language requirement for settlement from 26 March 2027)", url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-072.html" },
      { label: "GOV.UK: Immigration Rules and Statements of Changes", url: "https://www.gov.uk/government/collections/immigration-rules-statement-of-changes" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `Several UK rule changes take effect between **1 January and 27 January 2027**. The two that matter most to Pakistani students and workers are:\n\n- **Graduate visa:** the standard length falls from **two years to 18 months** for applications from **1 January 2027**. PhD graduates keep **36 months**.\n- **Skilled Worker settlement:** from **27 January 2027** the standard wait for indefinite leave to remain (ILR) rises from **five to 10 years** for many workers, with exemptions listed below.\n\nThis page is based on a Gulf News summary of the latest Statement of Changes plus two other reports. We could not open the full GOV.UK rules text, so check your own case against the official page before you act.`,
      },
      {
        heading: "Dates at a glance",
        body: `| Date | Change | Who it affects |\n|---|---|---|\n| 1 Jan 2027 | Graduate visa becomes 18 months (36 for PhD) | New Graduate visa applicants |\n| 1 Jan 2027 | Temporary Shortage List starts; Immigration Salary List closes | Employers sponsoring below degree level (RQF 6) |\n| 4 Jan 2027 | Family visa financial evidence checks | Sponsors using employment income |\n| 27 Jan 2027 | First phase of Earned Settlement: 10-year ILR route | Many Skilled Worker holders |\n| 26 Mar 2027 | English requirement for settlement rises from B1 to B2 | Many settlement applicants (KPMG) |\n\nGulf News gives both 31 December 2026 and 1 January 2027 for the closing of the Immigration Salary List, so treat that date as unclear.`,
      },
      {
        heading: "Graduate visa: 18 months",
        body: `The reduction applies to **graduates applying from 1 January 2027**. A report from Bloom Pakistan says students who finished before 2027 keep the current two years, but the Gulf News summary speaks of applications from 1 January, so confirm which date counts for you.\n\n- **PhD graduates** keep **36 months**.\n- The government has said it intends to restore 36 months for graduates of high-performing universities, but **no date is set**.\n- The Graduate visa cannot be extended. You switch to another route, such as Skilled Worker, if you qualify.`,
      },
      {
        heading: "Skilled Worker: settlement in 10 years",
        body: `From **27 January 2027** the standard qualifying period for ILR rises from five to **10 years** for many Skilled Worker holders. Gulf News notes that there is **no blanket exemption for people already in the UK**.\n\nReported exemptions that keep the five-year route:\n\n- **Higher earners:** at least **£50,271** from the sponsor at the time of application, and meeting the occupation's going rate, which can be higher.\n- **Public service professionals:** eligible healthcare and education jobs at RQF Level 6 or above.\n- **Existing care workers** who applied to enter or switch before **12 May 2025** and meet a **£25,000** earnings test.\n- **Certain support workers** such as nursing auxiliaries and teaching assistants on national pay scales who applied before 12 May 2025.\n\nPeople who qualify through the higher-earner or transitional routes are described as getting a **one-off chance to apply after five years**, generally within **28 days** of completing the five-year period. Do not rely on that without reading the rule that covers you.`,
      },
      {
        heading: "Family visas and employers",
        body: `- **Family visas:** from **4 January 2027** decision-makers can check whether the employment and income used as financial evidence are genuine. The financial threshold itself is **unchanged**.\n- **Employers:** the Temporary Shortage List replaces the Immigration Salary List for roles below RQF Level 6. Listed occupations close on **31 July 2028**, and continued eligibility after that is not guaranteed.`,
      },
      {
        heading: "What to do now",
        body: `1. **Graduating soon?** Count your Graduate visa from the date you can apply, and plan a switch to Skilled Worker early.\n2. **Already on Skilled Worker?** Check your pay against £50,271 and your job's going rate, and ask your employer whether you fit a transitional group.\n3. **Planning settlement in 2027 or later?** Allow for a **B2 English** requirement from 26 March 2027 (reported by KPMG).\n4. **Never pay an agent** who guarantees a UK visa or sponsorship. Check the sponsor on the official register.\n\nReports also say English and settlement proposals will continue into 2027 and 2028, so rules may change again.`,
      },
    ],
  },
  {
    slug: "saudi-package-visa-pakistanis-what-is-known",
    title: "Saudi Package Visa for Pakistanis: What Is Known",
    metaDescription:
      "Saudi Arabia's Package Visa bundles flights, hotel and an e-tourist visa in one booking. What the Saudi Tourism Authority announced in July 2026, what is reported, and what is still unclear.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-28",
    readingTimeMinutes: 8,
    tags: ["saudi package visa", "saudi tourist visa pakistan", "saudi etourist visa", "visit saudi arabia", "package visa pilot"],
    sources: [
      { label: "Saudi Arabia launches 'Package Visa' to simplify travel for Pakistanis, other visitors — Arab News Pakistan (7 Jul 2026)", url: "https://www.arabnews.pk/node/2649936" },
      { label: "All You Need to Know About Saudi Arabia's New Package Visa for Pakistanis — ProPakistani (13 Jul 2026)", url: "https://propakistani.pk/2026/07/13/all-you-need-to-know-about-saudi-arabias-new-package-visa-for-pakistanis/amp/" },
      { label: "KSA launches 'Package Visa' — Daily Times (8 Jul 2026)", url: "https://dailytimes.com.pk/1519166/ksa-launches-package-visa-to-simplify-travel-for-pakistanis-other-visitors/" },
      { label: "Saudi Arabia's official tourist visa portal", url: "https://visa.visitsaudi.com/" },
      { label: "Saudi Tourist eVisa for Pakistanis with a US, UK or Schengen Visa — Sky Raah (19 Nov 2026)", url: "https://www.skyraah.com/blog/saudi-evisa-for-pakistani-with-us-visa" },
      { label: "Saudi Arabia tourist visa for Pakistanis — Visa Planner", url: "https://www.visa-planner.com/guides/pk/sa/visit" },
      { label: "Visa policy of Saudi Arabia — Wikipedia", url: "https://en.wikipedia.org/wiki/Visa_policy_of_Saudi_Arabia" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `The **Package Visa** is a pilot announced by the Saudi Tourism Authority on **7 July 2026**. Eligible travellers book flights, a hotel and a tourist visa **in one purchase** from a qualified travel provider, rather than applying for the visa separately.\n\nIt is **not** the same as the normal tourist e-visa, and it is **not** an Umrah visa. Arab News says it starts with **selected international travel providers** before wider expansion. Arab News does not say which Pakistani agents or platforms are included, so do not assume any agent who says "Package Visa" is authorised.`,
      },
      {
        heading: "What Arab News and ProPakistani report",
        body: `| Point | Arab News (7 Jul 2026) | ProPakistani (13 Jul 2026) |\n|---|---|---|\n| What it is | Tourist visa applied for as part of an integrated travel package | Digital option to book flights, hotels, insurance and e-tourist visa in one transaction |\n| Provider | "Qualified travel and tourism service providers", none named | Not confirmed in the text we saw |\n| Price | Not stated | Minimum package SAR 4,000 per adult for the first two days, plus SAR 1,000 per extra day; visa fee and travel health insurance SAR 402.21 |\n| Eligibility | "Eligible travellers", no criteria | Not confirmed in the text we saw |\n\nThe price figures come from **one secondary report** and are not in the Arab News article, so treat them as **reported, not confirmed**. We could not open the Saudi Tourism Authority announcement.`,
      },
      {
        heading: "What is still unclear",
        body: `- Which **Pakistani passport holders** qualify automatically.\n- Which **providers and platforms** are approved.\n- **Validity, length of stay** and whether it is single or multiple entry.\n- **Which countries** are in the first phase, and when it expands.\n\nPakistani travel to Saudi Arabia is large, with industry estimates cited by Arab News of about **2.87 million trips in 2025**, which is also why scammers target the topic.`,
      },
      {
        heading: "Details reported since launch",
        body: `Sky Raah (19 November 2026, rules as of October 2026) and Visa Planner add details that the July reports did not have:\n\n- Pakistan is **one of seven countries** listed on Visit Saudi's package visa page.\n- The visa fee and insurance are reported at **SAR 402.21 including insurance**, which matches ProPakistani's figure.\n- The package must include **flights and a hotel rated four stars or higher**, bought from an approved provider. Visa Planner reports a **SAR 4,000 minimum package**, consistent with ProPakistani's SAR 4,000 for the first two days.\n- The visa is **single entry and valid for three months**.\n- Sky Raah says packages cover destinations **excluding Makkah and Madinah**, so it is not suitable for Umrah.\n\nWikipedia's page on Saudi visa policy also describes the scheme as starting in July 2026 and says eligibility depends on buying a qualifying package from an approved tourism provider.`,
      },
      {
        heading: "Worked example of the reported pricing",
        body: `Using ProPakistani's reported structure, SAR 4,000 per adult for the first two days and SAR 1,000 for each extra day, plus the SAR 402.21 visa and insurance:\n\n| Trip length | Package (reported) | Visa and insurance | Estimated total per adult |\n|---|---|---|---|\n| 2 days | SAR 4,000 | SAR 402.21 | about SAR 4,402 |\n| 5 days | SAR 7,000 | SAR 402.21 | about SAR 7,402 |\n| 7 days | SAR 9,000 | SAR 402.21 | about SAR 9,402 |\n\nThese are our calculations from the reported figures, not a quote. Whether the SAR 402.21 sits inside or on top of the package price is unclear in the reports, so ask the provider to itemise it in writing.`,
      },
      {
        heading: "Package visa, eVisa or family visit: which is for you?",
        body: `| Situation | Likely route |\n|---|---|\n| Pakistani passport only, want a tourist trip to cities such as Riyadh, Jeddah or AlUla | Package visa (flights and 4-star hotel bundled) |\n| Hold a **used** US, UK or Schengen visa, or US/UK/EU permanent residence, or GCC residence | Tourist eVisa or visa on arrival. See our Saudi tourist eVisa guide |\n| Relative lives in Saudi Arabia | Family visit visa through the host |\n| Umrah | Umrah route through the Saudi system and licensed agents. See our Umrah visa guide. The package is not for Makkah or Madinah |\n| Work | Employer-sponsored work visa. Not a tourist route |`,
      },
      {
        heading: "Warning signs",
        body: `- An agent who says "Package Visa" but cannot name the **approved provider** or show the booking on an official channel.\n- A price far **below** SAR 4,000 for the first two days of a package.\n- Requests to pay into a **personal account** or to send passport copies through a messaging app.\n- Promises of Makkah or Madinah hotels under a package visa. Sky Raah says those cities are excluded.\n- No written answer on what is **refundable** if the visa is refused.`,
      },
      {
        heading: "Before you pay",
        body: `1. Ask the agent for the **provider's name as shown by Saudi tourism channels**, not a screenshot.\n2. Check the **total price** against the figures above and ask what is refundable if the visa is refused.\n3. If you only want a visit and your passport qualifies, compare with the **regular e-visa** on the official portal, which does not need a package.\n4. Never send passport copies to an unknown number or pay into a personal account.\n5. Remember that **Umrah, Hajj and work** each have their own routes. A tourist package does not cover them.`,
      },
    ],
  },
  {
    slug: "saudi-family-entry-visa-skilled-workers-pakistani-expats",
    title: "Saudi Family Visa for Skilled Workers: What Changed",
    metaDescription:
      "Saudi Arabia lets highly skilled expat workers process family entry visas alongside their work visa. Who is covered, the 6 October 2026 announcement, and what is still not published.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-28",
    readingTimeMinutes: 7,
    tags: ["saudi family visa", "saudi family entry visa", "skilled expatriate workers", "saudi dependants", "pakistani workers saudi arabia"],
    sources: [
      { label: "Saudi Arabia allows highly skilled expats to bring families alongside work visa process — Saudi Gazette", url: "https://saudigazette.com.sa/article/665166/saudi-arabia/saudi-arabia-streamlines-family-visas-for-highly-skilled-foreign-workers" },
      { label: "Saudi Arabia allows skilled expats to bring families during work visa process — Gulf News", url: "https://gulfnews.com/world/gulf/saudi/saudi-arabia-allows-highly-skilled-expats-to-bring-families-during-work-visa-process-1.500700473" },
      { label: "Expats in Saudi can now bring families during work visa process — Siasat (6 Oct 2026)", url: "https://www.siasat.com/expats-in-saudi-can-now-bring-families-during-work-visa-process-3553368/" },
      { label: "Saudi Arabia changes family visa rules for skilled expatriate workers — Nairametrics (7 Oct 2026)", url: "https://nairametrics.com/2026/10/07/saudi-arabia-changes-family-visa-rules-for-skilled-expatriate-workers/" },
      { label: "Saudi Arabia allows skilled expatriates to bring families with them — The Kathmandu Post (7 Oct 2026)", url: "https://kathmandupost.com/national/2026/10/07/saudi-arabia-allows-skilled-expatriates-to-bring-families-with-them" },
      { label: "Saudi Arabia eases family visa rules for workers from Pakistan, other countries — Pakistan Observer (8 Oct 2026)", url: "https://pakobserver.net/?p=780816" },
      { label: "Bring your family to Saudi Arabia with your work visa — Pakera", url: "https://pakera.pk/saudi-family-visa-skilled-workers-pakistan/" },
      { label: "Saudi Ministry of Interior (Absher)", url: "https://www.absher.sa/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `Saudi Arabia's Ministry of Interior announced a change that lets **highly skilled expatriate heads of household** process **entry visas for eligible family members at the same time as their own work visa**, instead of waiting until the work visa is finished.\n\nSiasat, Gulf News and Saudi Gazette report the announcement as made on **Tuesday, 6 October 2026**. Nairametrics says Wednesday, and Pakistan Observer's report is dated 8 October, so outlets differ by a day or two. All of them describe the same measure, coordinated with the Ministries of Foreign Affairs and Human Resources and Social Development, and Saudi Gazette frames it as part of improving quality of life for residents.`,
      },
      {
        heading: "Who can be added",
        body: `Every outlet we read lists the same three groups:\n\n| Family member | Covered? |\n|---|---|\n| Spouse | Yes |\n| Sons **under 25** | Yes |\n| **Unmarried** daughters | Yes. One summary notes the announcement gives no age limit for daughters |\n| Sons aged 25 or over | Not named |\n| Married daughters | Not named |\n| Parents | Not named |\n\nThe Saudi Arabia OFW site and 4StoGo both note that parents, married daughters and sons aged 25 or older were **not included** in the announced arrangement. That is their reading of what the ministry listed, not a separate ministry statement, so check Absher before you assume anyone else can be added.`,
      },
      {
        heading: "What changed from the old process",
        body: `Nairametrics describes the earlier process: skilled workers generally had to **finish their own work visa procedures first** and only then obtain entry visas for qualifying family members. Under the new arrangement, the family entry visas are processed **concurrently**. After the dependants enter the Kingdom, residence procedures are completed under the existing laws and rules (Saudi Gazette and TrueScho both describe it this way).\n\nThis is why the headline matters for people who were separated from their families for months. It does **not** remove the other requirements of a Saudi family visa. It changes the **timing**.`,
      },
      {
        heading: "Is it only for skilled workers? What counts as skilled?",
        body: `Yes, the announcement is about **skilled** (several outlets say **highly skilled**) expatriates. Gulf News, Saudi Gazette and Siasat use "highly skilled", while Nairametrics and The Kathmandu Post say "skilled". 4StoGo adds that workers outside the skilled category are **not described as covered**.\n\nNone of the reports we found **defines the category**. Whether your profession qualifies depends on your job title in the system, which the employer sees on Qiwa and Absher. The Kathmandu Post notes the measure could help skilled Nepali workers, and Pakistan Observer and Pakera frame it for Pakistanis, but the ministry's statement as reported does **not list nationalities**. Treat any claim that "all Pakistanis qualify" as unverified.`,
      },
      {
        heading: "What has not been published",
        body: `- A **definition of skilled**, and which job categories or professions qualify.\n- The **application steps** and the platform used (Absher, the Saudi visa platform, or Qiwa through the employer).\n- **Fees**, insurance and processing time for the family entry visas.\n- Whether the entry visa is a **visit visa** before residence is issued, and how long it lasts.\n- Whether **every nationality** is covered.\n\nPakera says the visa platform route applies, but we could not confirm the exact service name from an official page. Ask your employer's government-relations officer, and look for a Ministry of Interior or Absher notice rather than relying on agents.`,
      },
      {
        heading: "How this compares with other Saudi family routes",
        body: `| Route | Best for | Notes |\n|---|---|---|\n| **This new measure** | Highly skilled workers whose own visa is still being processed | Spouse, sons under 25, unmarried daughters; details of steps and fees not published |\n| **Family visit visa** (host applies on the Saudi visa platform) | Relatives visiting a resident | See our Saudi tourist eVisa guide for the fee figures sources give |\n| **Dependent iqama** | Families of residents already working in the Kingdom | Sponsor pays the dependent levy, reported at SAR 400 a month per dependant by secondary sites |\n| **Tourist eVisa / package visa** | Pakistanis with a US, UK or Schengen visa, or buying a package | Not a family residence route |`,
      },
      {
        heading: "Checklist before you bring family",
        body: `1. Get **written confirmation** from your employer that your job category qualifies as skilled under the new measure.\n2. Prepare **attested marriage and birth certificates**, as for any family visa, and passports valid for at least six months.\n3. Check that your family list only includes the **spouse, sons under 25 and unmarried daughters**.\n4. Confirm housing, insurance and the cost of living before travel, since fees and insurance rules may apply.\n5. Do not pay anyone who promises a "special skilled family visa" outside the official platforms.`,
      },
      {
        heading: "What we could not confirm",
        body: `We did not open the Ministry of Interior's own notice, so every detail above comes from news outlets quoting the ministry. If anything on Absher or the Saudi visa platform differs from what we wrote, trust the official page and tell us. This is a summary of published reports, not legal or immigration advice.`,
      },
    ],
  },
  {
    slug: "us-spouse-immigrant-visa-pakistan-wait-time-2026",
    title: "US Spouse Visa From Pakistan: Wait Time After the Freeze",
    metaDescription:
      "Dawn reports US immigrant visas for Pakistani spouses fell sharply in 2026 and interviews now follow documents completed in September 2025. What the court ordered, and what to plan for.",
    category: "country-guide",
    publishedAt: "2026-12-21",
    lastVerified: "2026-12-21",
    readingTimeMinutes: 5,
    tags: ["us spouse visa pakistan", "immigrant visa freeze", "ir1 cr1 pakistan", "us embassy islamabad", "immediate relative visa wait"],
    sources: [
      { label: "Marriage visa freeze — Dawn (19 Dec 2026), an opinion column by Rafia Zakaria", url: "https://www.dawn.com/news/2052249/marriage-visa-freeze" },
      { label: "Status of U.S. Visa Services by Country — Boundless (4 Dec 2026)", url: "https://www.boundless.com/blog/us-embassy-and-consulate-statuses" },
      { label: "US Embassy warns Pakistanis: no visas for giving birth — ARY News (4 Dec 2026)", url: "https://arynews.tv/us-embassy-warns-pakistani-citizens-no-visas-for-giving-birth" },
      { label: "US Embassy Islamabad", url: "https://pk.usembassy.gov/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `A Dawn column published on **19 December 2026** reports that, as of December, the US Embassy in Islamabad was **scheduling interviews for immediate relatives of US citizens whose documents were completed in September 2025**. That is a gap of roughly **15 months**, and it **does not include the time to approve the petition first**.\n\nThe author advises couples to be ready for **two years or longer**. That is her estimate, not an official processing time. This guide separates the reported facts from her opinion, and we could not confirm figures on the State Department site, so check it before making plans.`,
      },
      {
        heading: "What Dawn reports as fact",
        body: `- Pakistan was one of **75 countries** hit by an immigrant visa "freeze" in **January 2026**.\n- A **federal judge ruled the freeze illegal in August**, but the ruling has been **implemented slowly**.\n- In early December the judge ordered the State Department to take **"all reasonable steps" to reconsider affected applications by 19 March 2027**.\n- About **4,500 spousal visas** went to Pakistani nationals from **March 2025 to February 2026**, yet only **10** were issued in **February 2026**, a fall of more than 98% on the previous February.\n- **Petitions can still be filed**.\n- **Spousal immigrant visas are exempt from annual quotas.**`,
      },
      {
        heading: "What is opinion, not fact",
        body: `The columnist argues the measures are part of a wider effort to **cut US migration sharply**, and that **normal processing might not return until 2029 or later**. She also says long waits strain engagements and careers. These are her views and a forecast, so do not treat them as official dates.`,
      },
      {
        heading: "How this relates to the earlier pause",
        body: `Our guide on the **US immigrant visa pause and visa bond** covers the State Department's statement that the pause was no longer in effect from **21 August 2026** after the court ruling. The Dawn column describes what applicants see in practice: **slow restarts and long queues**. Both can be true, so read the official line and the on-the-ground waiting time together.`,
      },
      {
        heading: "What to do if you are waiting",
        body: `1. **Keep filing and keep your documents current.** Expired civil documents or medical results delay an interview.\n2. **Check your case status** on the official USCIS and NVC systems, not on third-party sites.\n3. **Do not pay anyone for a "fast-track" appointment.** The embassy does not sell priority slots.\n4. **Tourist or fiancé travel is a separate matter.** A visitor visa cannot be used to marry and stay, and the embassy has warned that visitor visas must not be used for **giving birth** in the US.\n5. Consider a **lawyer licensed in the US** for complicated cases, and verify them on the state bar's site.\n\nWe are not lawyers, and this is general information, not legal advice.`,
      },
    ],
  },
  {
    slug: "oman-work-visa-pakistanis-fees-process-2026",
    title: "Oman Work Visa for Pakistanis: Fees, Process, Rules",
    metaDescription:
      "How an Oman work visa works for Pakistanis: the employer applies, reported OMR 20 fee, two-year validity, documents, the domestic-worker permit route, and what is still unconfirmed.",
    category: "country-guide",
    publishedAt: "2026-12-22",
    lastVerified: "2026-12-22",
    readingTimeMinutes: 6,
    tags: ["oman work visa", "oman visa pakistan", "royal oman police", "oman labour permit", "gulf work visa pakistanis"],
    sources: [
      { label: "Oman work visa for Pakistani nationals: fees, requirements, age limit and validity — Pakistan Observer (10 Nov 2026)", url: "https://pakobserver.net/?p=786768" },
      { label: "Oman Jobs for Pakistanis with launch of new work permit service — Pakistan Observer (10 Oct 2026)", url: "https://pakobserver.net/?p=781244" },
      { label: "Oman considers lifting restrictions on arrival of Pakistani skilled workers — ARY News (6 Oct 2026)", url: "https://arynews.tv/oman-considers-lifting-restrictions-on-arrival-of-pakistani-skilled-workers" },
      { label: "Pakistan, Oman discuss bilateral ties, visa issues in Muscat — Arab News Pakistan", url: "https://www.arabnews.pk/node/2620819/pakistan" },
      { label: "Royal Oman Police e-visa services", url: "https://evisa.rop.gov.om/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `An Oman work visa is **requested by the employer, not by the worker**. Pakistan Observer (10 November 2026) reports that the employer, or an authorised signatory, files an electronic form on the **Royal Oman Police (ROP)** website, and that the visa is granted **at the employer's request and responsibility**. A labour permit from the Ministry of Labour is needed unless a government body invites the worker.\n\nThere is no route for a Pakistani to buy an Oman work visa from an agent and arrive without an employer. We could not open the ROP pages, so the figures below are **reported by a secondary source** and the article itself gives no link to the official page. Check the ROP site before paying anything.`,
      },
      {
        heading: "Reported fee, validity and age",
        body: `| Item | Reported detail |\n|---|---|\n| Who applies | Employer or authorised signatory, on the ROP website |\n| Fee | OMR 20 (about Rs 14,381 at the article's rate of Rs 719 per rial) |\n| Validity | 2 years from the passport stamping date, multiple entry |\n| Minimum age | 21 (no maximum stated) |\n| Local sponsor | A person with full legal competence |\n\nThe article does not say **who pays the fee** or whether it covers other charges. The rupee amount will change with the exchange rate. Treat the 2-year validity and the age limit as **reported, not confirmed**.`,
      },
      {
        heading: "Documents usually listed",
        body: `- Two **photographs**.\n- A **passport valid for at least six months**.\n- The **labour permit** and a copy.\n- An **original and copy of a medical certificate** attested by the Ministry of Health.\n- **Approvals or letters** for certain jobs, such as teaching, religious, media, medical and engineering roles.\n\nThe form is in Arabic for Arab nationals and in English for others.`,
      },
      {
        heading: "Domestic, farm and fishing workers: a separate permit",
        body: `On 10 October 2026 Pakistan Observer reported that Oman's Ministry of Labour put its **special work permit service** online through the ministry's electronic services portal or Sanad service centres.\n\n- It covers mainly **domestic and household jobs** (housekeepers, nannies, drivers, gardeners, security guards, private nurses), plus **agriculture, camel and livestock breeding, horse-related work and artisanal fishing**.\n- The **employer files**, not the worker. Corporate jobs follow other procedures.\n- Processing is reported at **1 to 10 days** if documents are complete.\n- Reported fees range from **101 rials** for one to three domestic workers up to **241 rials** for some agricultural permits. These are described as reported and may not be official.\n- A work permit **does not guarantee entry**: ROP visa rules still apply.`,
      },
      {
        heading: "Easing for Punjab workers: not decided",
        body: `ARY News reported on 6 October 2026 that Oman's Minister of Agriculture, Fisheries and Water Resources told Punjab Chief Minister Maryam Nawaz that Oman would **consider** easing restrictions on skilled workers from Punjab. Construction, aquaculture and agriculture were named as sectors that would welcome them.\n\nThis came from a **Punjab government handout**, not an Omani statement. The article does not describe the restrictions, and **no decision or timeline has been published**. Nobody can honestly sell a "Punjab quota" visa on this basis.`,
      },
      {
        heading: "Before you pay anyone",
        body: `1. Ask for the **employer's name, licence and job offer in writing**, and check the job through Pakistan's Bureau of Emigration and Overseas Employment before you hand over money.\n2. Remember the visit-visa trap: a **visit visa is not a work visa**, and Oman has said workers must apply from abroad rather than convert a tourist visa (as reported by secondary sources).\n3. Do not pay for a **"free visa"** or a **guaranteed** job.\n4. Keep your **medical certificate and documents** attested exactly as the employer's PRO instructs.\n5. Confirm who pays the **visa fee, medical and ticket** before you sign.`,
      },
    ],
  },
  {
    slug: "philippines-e-visa-pakistan-residents-december-2026",
    title: "Philippines e-Visa for Pakistan Residents: How It Works",
    metaDescription:
      "The Philippine Embassy in Islamabad fully launched e-Visas on 1 December 2026. How to apply on evisa.gov.ph, the e-Travel step, official processing times and the limits.",
    category: "country-guide",
    publishedAt: "2026-12-22",
    lastVerified: "2026-12-22",
    readingTimeMinutes: 5,
    tags: ["philippines e-visa", "philippines visa pakistan", "evisa.gov.ph", "etravel philippines", "philippine embassy islamabad"],
    sources: [
      { label: "Another country launches e-visa system in Pakistan — Daily Pakistan (1 Dec 2026)", url: "https://en.dailypakistan.com.pk/01-Dec-2026/another-country-launches-e-visa-system-in-pakistan" },
      { label: "Pakistanis can apply for Philippine e-Visas online from December 1 — Pakistan Observer (30 Nov 2026)", url: "https://pakobserver.net/pakistanis-can-apply-for-philippine-e-visas-online-from-december-1/" },
      { label: "Frequently Asked Questions on the Philippine e-Visa — official portal", url: "https://evisa.gov.ph/frequently-ask-questions" },
      { label: "Philippine e-Visa FAQs — Philippine Embassy in Tokyo (official FAQ text)", url: "https://tokyo.philembassy.net/consular-section/services/visa/non-immigrant-visa-requirements/non-immigrant-visa-requirements-for-temporary-visitors-to-the-philippines-9a/frequently-asked-questions-faqs-on-the-philippine-e-visa/" },
      { label: "Philippine e-Visa official portal", url: "https://evisa.gov.ph/" },
      { label: "Philippine e-Travel registration", url: "https://etravel.gov.ph/" },
    ],
    sections: [
      {
        heading: "Quick answer",
        body: `The **Philippine Embassy in Islamabad** has fully implemented its **e-Visa** system for residents of Pakistan from **1 December 2026**. It was officially rolled out on **5 October 2026** but ran on a limited basis until then.\n\n- Apply online at **evisa.gov.ph** (the official portal).\n- The approved e-Visa is **digital or printed** and is **no longer stuck in your passport**.\n- After it is issued, complete the **e-Travel** form at **etravel.gov.ph** within **72 hours before arrival**.\n\nThe Embassy notice, as reported by Daily Pakistan and Pakistan Observer, **does not give fee amounts, documents or validity**. We could not open the Embassy's own notice, so use the portal for those details.`,
      },
      {
        heading: "How to apply, step by step",
        body: `1. Create an account and apply at **evisa.gov.ph**. Use only this government portal, not agents who "issue Philippine visas".\n2. **Pay the fee** by direct bank transfer or onsite at the Embassy, "as applicable". No amounts are given in the news reports.\n3. Wait for the Embassy to issue the e-Visa. An email goes to the address you registered.\n4. Download it, keep a **printed copy**, then complete **e-Travel registration** at etravel.gov.ph **only after the e-Visa is issued** and within **72 hours before you land**.`,
      },
      {
        heading: "Processing time",
        body: `The official e-Visa FAQ (as shown on the portal and the Philippine Embassy in Tokyo's site) says processing takes:\n\n| Type | Official processing time |\n|---|---|\n| Single entry | **7 to 12 working days** |\n| Multiple entry | **15 to 21 working days** |\n\nThe Embassy FAQ adds that there is **no expedited processing**, so apply early and do not buy tickets that cannot be changed before you are approved. Those timings come from the general e-Visa FAQ, not from a notice specific to Pakistan.`,
      },
      {
        heading: "Limits you should know",
        body: `- An e-Visa **cannot be converted** to another visa type.\n- The authorised stay **cannot be extended**.\n- It is for **temporary visits**. For **study, work or other non-tourism purposes**, apply for a regular visa sticker at the Embassy.\n- The reports say "residents of Pakistan who are eligible". They do not explain who counts as eligible, so check the portal's eligibility pages before paying.`,
      },
      {
        heading: "What is still unclear",
        body: `- **Fee amounts** and currency, and whether an extra convenience fee applies.\n- The **validity period** and length of stay for Pakistani applicants.\n- The **list of documents** required.\n- When **onsite payment** applies instead of bank transfer.\n- Whether the **e-Travel form** has a fee.\n\nThis is a news-based summary, not an official notice. Confirm each point on evisa.gov.ph or with the Embassy before you pay.`,
      },
    ],
  },
  {
    slug: "uae-visa-overstay-fine-per-day-grace-period-2026",
    title: "UAE Overstay Fine: AED 50 a Day, Grace Period, How to Pay",
    metaDescription:
      "UAE visa overstay fine in 2026: AED 50 a day, grace periods by visa type, how to check and pay on ICP or GDRFA, extension fees, absconding cases and what is not confirmed.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 12,
    tags: ["uae overstay fine", "dubai overstay fine", "uae visa grace period", "overstay penalty uae", "icp overstay", "uae visit visa extension", "absconding report uae"],
    sources: [
      { label: "UAE unifies daily fine for expiry of residence visas, tourist and visit visas — Gulf News", url: "https://gulfnews.com/uae/government/uae-unifies-daily-fine-for-expiry-of-residence-visas-tourist-and-visit-visas-1.1691251991187" },
      { label: "UAE immigration law: duties and penalties — Legal 500", url: "https://www.legal500.com/intelligence/united-arab-emirates/immigration/uae-immigration-law" },
      { label: "Fines schedule — UAE Legislation portal", url: "https://uaelegislation.gov.ae/en/legislations/1810/download" },
      { label: "Dubai scraps 10-day visit visa grace period for tourists — Arabian Business", url: "https://www.arabianbusiness.com/industries/travel-hospitality/dubai-scraps-10-day-visit-visa-grace-period-for-tourists" },
      { label: "UAE cancels waiver of overstay fines and introduces 30-day grace period — EY Global Tax News (6 Jul 2026)", url: "https://globaltaxnews.ey.com/news/2026-1405-uae-cancels-waiver-of-overstay-fines-and-introduces-30-day-grace-period-for-individuals-to-regularize-status-or-exit" },
      { label: "UAE visa violations: how to apply for fine waiver in Dubai — Khaleej Times", url: "https://www.khaleejtimes.com/uae-visa-violations-how-to-apply-for-fine-waiver-in-dubai-eligibility-process-explained" },
      { label: "UAE visit visa: overstaying, absconding visitors cause fines for travel agencies — Khaleej Times", url: "https://www.khaleejtimes.com/uae-visas-overstaying-absconding-visitors-cause-fines-penalties-for-travel-agencies" },
      { label: "UAE visit visa extension: who can extend, fees and rules — Gulf News", url: "https://gulfnews.com/living-in-uae/visa-immigration/uae-tourist-visa-extension-options-1.500690793" },
      { label: "How to apply for a UAE visa extension in 2026 — Wego", url: "https://blog.wego.com/uae-visa-extension-how-to-apply-gdrfa-icp-2026/" },
      { label: "UAE overstay fines: the AED 50 a day rule — UAE Inform", url: "https://uaeinform.com/visa-guide/overstay-fines" },
      { label: "UAE overstay fine 2026: check, pay and reduce visa fines — EGSH", url: "https://egsh.ae/insights/uae-visa-overstay-fines" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `The overstay fine most often reported for the UAE is **AED 50 for each day** you stay after your permitted period, whether you hold a tourist visa, a visit visa or a residence visa. Gulf News reported that the UAE unified the daily fine across these categories. The federal fines schedule on the UAE Legislation portal also lists **AED 50 per day** for staying after the period allowed once an entry visa or residence permit is cancelled or has expired.\n\nThree things decide what you actually pay, and each is explained below: **which visa you hold** (grace periods differ), **how many calendar days** you are over, and **whether the visa was issued by Dubai (GDRFA) or by another emirate (ICP)**.`,
      },
      {
        heading: "What the law says",
        body: `Legal 500's summary of the UAE immigration law says a foreigner must **leave the country when a visa or residence permit expires or is cancelled**, unless it is renewed or replaced. The executive regulation sets how long a person may stay, and any extension.\n\nThe same summary lists these consequences:\n\n| Violation | Consequence | Article |\n|---|---|---|\n| Staying after a visa or permit expires or is cancelled, and after the grace period | A fine for each day, set by Cabinet resolution | 11 |\n| Not paying that fine | Up to 3 months in prison or a fine of up to AED 4,000. The court may order deportation | 29 |\n| Not obtaining documents and residence for a newborn within 4 months | A daily administrative fine set by Cabinet resolution | 12 |\n\nIn plain terms, a standard overstay is an **administrative fine** that grows daily. The prison and court risk in the law relates to **not paying** the fine. Khaleej Times has also explained that an overstay on its own is a fine and not a criminal case, but that staying far beyond a grace period can lead to extra penalties and a blacklist entry. Treat the blacklist point as a warning rather than a fixed rule.`,
      },
      {
        heading: "Grace periods: what is reported for each visa",
        body: `Grace periods are the most confusing part of this topic. Recent explainers mostly agree on the following, but you should still confirm your own case with ICP or GDRFA.\n\n| Situation | What is reported |\n|---|---|\n| Tourist or visit visa expires | Several 2026 explainers (UAE Inform, Khaleej Times) say there is **no grace period**, so AED 50 a day starts the day after your permitted stay ends. Arabian Business reported that Dubai scrapped the old **10-day** grace period for tourists. |\n| Visa on arrival | One guide says it is reported to keep a 10-day grace period. This is **not confirmed**, so do not rely on it. |\n| Residence visa cancelled or expired | Grace period depends on the category. Khaleej Times says it can range from **30 days to six months**. Gulf News says GDRFA grants **30 days** after residency cancellation. |\n| Golden Visa, Green Visa, some skilled categories | A Bayut table lists **180 days** for Golden Visa and Green Visa holders and some skilled-professional levels, and **90 days** for third-level skilled professionals. These are reported figures. |\n| Employer-sponsored resident after job ends | One 2026 summary says the period moved from 60 to 90 days. This is also reported, not confirmed. |\n| 2026 emergency relief | EY reports ICP gave a temporary **30-day grace period from 10 June to 9 July 2026**. That window has **closed**. |\n\nThe lesson is simple. **Tourists and visitors should assume there is no grace period.** Residents should find out their exact category and count the days from the cancellation date, not from when they last worked.`,
      },
      {
        heading: "How the fine adds up",
        body: `The fine is counted in **calendar days**. Weekends and public holidays are included. The count starts the day after your permitted stay ends, unless a grace period applies to your visa type.\n\n| Days overstayed | Fine at AED 50 a day |\n|---|---|\n| 1 | AED 50 |\n| 7 | AED 350 |\n| 10 | AED 500 |\n| 30 | AED 1,500 |\n| 60 | AED 3,000 |\n| 180 | AED 9,000 |\n\nThese are simple multiplications of the reported daily rate. Your own total can differ because of other charges on your file. EGSH lists an **AED 100 Smart Services fee** when you pay online through ICP, and Bayut mentions an **exit permit fee of AED 250 to 350** for some overstay cases. Treat these as reported extras and check the final amount on screen before you pay.\n\nOlder articles quote different numbers, such as a first-day fine of Dh200 followed by Dh100 a day, or Dh125 followed by Dh25. Those are **old rules**, from before the daily fine was unified. If you see them, ignore them.`,
      },
      {
        heading: "How to check your fine",
        body: `Which authority you use depends on who issued your visa:\n\n- **Dubai-issued visas:** GDRFA Dubai. Use the GDRFA website (gdrfad.gov.ae), the GDRFA Dubai app, or its fines inquiry service.\n- **All other emirates:** ICP smart services, on the ICP website or app, signing in with UAE PASS.\n\nBefore you check, look at the **expiry date on your visa or e-visa**, not just the stamp you got at the airport. Some visas have a period to enter the country and a separate period to stay, and mixing them up is a common reason people overstay without realising. Wego explains that a 30 or 60 day tourist visa first gives you a window to enter, and then a separate permitted stay that starts on arrival.`,
      },
      {
        heading: "How to pay",
        body: `Several outlets describe these ways to pay:\n\n1. **Online through ICP smart services** with UAE PASS, using a card.\n2. **Online through GDRFA Dubai** for Dubai visa files.\n3. **Amer centres, typing centres and authorised immigration offices**, as described by BNW.\n4. **At the airport before you leave.** Gulf News reported that for violations of less than 30 days, fines can be paid at Dubai airports or at the GDRFA main building.\n\nEGSH describes paying through ICP in three steps: submit the payment request, review the retrieved data and correct it where needed, then pay the fine and the smart services fee. It also says holders of cards from participating banks can convert the payment into **instalments of 3 to 12 months** through the bank. Instalment availability depends on your bank, so ask it before you rely on this.\n\nUse only official government channels. Do not pay a third party who promises to remove a fine. Keep the receipt.`,
      },
      {
        heading: "Can you extend instead of overstaying?",
        body: `For visitors, the safer option is to **extend before the visa expires**. The fees below are listed by Gulf News and Wego from the official service pages, and they can change:\n\n| Authority | Reported charges |\n|---|---|\n| GDRFA Dubai | Extension fee AED 600 plus 5% VAT. If the person is inside the UAE, extra charges can include AED 10 Knowledge Dirham, AED 10 Innovation Dirham and an AED 500 inside-country fee. |\n| ICP (other emirates) | Application fee AED 100 and extension fee AED 500. |\n\nWego puts a typical in-country extension at roughly AED 1,000 to 1,200 in total for Dubai. Standard 30 and 60 day tourist visas can usually be extended in 30-day steps, with a reported overall limit of about 120 days, but one guide says the sponsor that issued the visa must apply. Check with the sponsor or travel agent.\n\nCompare the options. An extension of roughly AED 1,000 to 1,200 for 30 days costs a little less than the AED 1,500 that 30 days of overstay would add up to, and it avoids the risk of an absconding report, a blacklist entry and airport problems. Leaving the country and returning on a new visa is another route that travel agents often suggest, though the cost depends on your nationality and the new visa.`,
      },
      {
        heading: "Visitors, agents and absconding cases",
        body: `Khaleej Times reports that travel agents sponsor many 30 and 60 day visit visas. If a visitor overstays, the agent can be fined, and some agents report the visitor as **absconding** to protect themselves. According to industry experts quoted by Khaleej Times, the minimum penalty to remove an absconding status is reported as **Dh2,000**, and it increases every day. Many visitors only find out when they reach the airport.\n\nThis is reported by agents and journalists, not published as a fixed government fee, so treat the figure as an estimate. The practical advice is the same: contact your sponsor or agent **before** the visa expires, tell them your plan, and keep written proof of what was agreed.`,
      },
      {
        heading: "Children and newborns",
        body: `The law requires documents and residence for a **newborn within 4 months** of birth, with a daily fine if this is missed (Article 12, per Legal 500). Older Khaleej Times answers also mention separate fines for children who overstay with their parents, but those figures date from 2012 and 2015 and should not be used. If a child is on a visa linked to a parent who loses their job, check the grace period for the child's own file, not just the parent's.`,
      },
      {
        heading: "Fine waivers",
        body: `BNW says a fine waiver is available only in exceptional circumstances, and Khaleej Times has published a guide on applying for a waiver in Dubai. Examples usually involve cases such as medical or humanitarian reasons, and the decision rests with the authority. There is no guarantee, and you should not stay longer in the hope of getting a waiver.\n\nThe temporary relief during 10 June to 9 July 2026, reported by EY, is a separate matter and is **no longer open**.`,
      },
      {
        heading: "If you have already overstayed",
        body: `1. **Do not ignore it.** The daily amount keeps growing.\n2. **Check your total** on ICP or GDRFA, depending on who issued the visa.\n3. **Pay and exit**, or ask the issuing authority about regularising your status.\n4. **Contact the sponsor** if the visa was sponsored by a company, family member or travel agent, because they may be involved.\n5. **Keep proof** of payment and your exit stamp. It helps with future visa applications.\n\nIf you cannot afford the fine, contact your embassy or consulate. For Pakistani citizens, that is the Pakistan Embassy in Abu Dhabi or the Consulate General in Dubai. Our UAE visa status check guide explains how to look up your file.`,
      },
      {
        heading: "Common mistakes",
        body: `- Counting from the stamp date instead of the visa's stay period.\n- Assuming a 10-day grace period exists for tourist visas.\n- Forgetting that days are calendar days, including weekends.\n- Using old fine amounts (Dh100 or Dh125 on the first day) from older articles.\n- Paying an agent to "clear" a fine instead of paying the authority directly.\n- Leaving it until the airport, where a hold on your file can mean a missed flight.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **exact date** the tourist grace period ended differs between outlets, so verify it with the ICP.\n- Whether a **visa on arrival** keeps a 10-day grace period.\n- The **exact grace period** for each resident category and the 60-to-90-day change for employer-sponsored visas.\n- The **absconding fine** of Dh2,000, which is an industry estimate.\n- Whether **instalments** are available on your card.\n- Any new emergency relief. None is active as of this update.\n\nThis guide is a news-based summary, not legal advice. Fines and grace rules can change, so confirm with the ICP or GDRFA before acting.`,
      },
    ],
  },
  {
    slug: "saudi-visa-overstay-penalty-fine-jail-final-exit-2026",
    title: "Saudi Visa Overstay Penalty: SAR 50,000 Fine and Jail",
    metaDescription:
      "Saudi Arabia visa overstay penalties in 2026: up to SAR 50,000 fine, up to 6 months jail and deportation for visitors, sponsor liability, and the SAR 1,000 expired final exit visa fine.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 11,
    tags: ["saudi overstay penalty", "saudi visa overstay", "saudi final exit visa expired", "jawazat fine", "absher visa extension", "saudi visit visa extension", "huroob"],
    sources: [
      { label: "Saudi Arabia: SR50,000 fine, jail and deportation for visa overstays — Gulf News", url: "https://gulfnews.com/amp/story/world%2Fgulf%2Fsaudi%2Fsaudi-arabia-sr50000-fine-jail-and-deportation-for-visa-overstays-1.500606665" },
      { label: "Saudi Interior Ministry warns expatriates of SAR50,000 fine for visa overstays — Asharq Al-Awsat", url: "https://english.aawsat.com/gulf/5135051-saudi-interior-ministry-warns-expatriates-sar50000-fine-visa-overstays" },
      { label: "Saudi Arabia: Clarification on procedures and penalties for expired final exit visas — KPMG Flash Alert 2026-164", url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-164.html" },
      { label: "Saudi Arabia announces huge fines and jail time for visa violations — ProPakistani (17 Feb 2026)", url: "https://propakistani.pk/2026/02/17/saudi-arabia-announces-huge-fines-and-jail-time-for-visa-violations/" },
      { label: "Saudi visa relief deadline has passed — Wego Blog (12 May 2026)", url: "https://blog.wego.com/stranded-in-saudi-visa-extensions/" },
      { label: "Final exit visa in Saudi Arabia: requirements, validity, steps — Sabbar", url: "https://sabbar.com/en/blog/final-exit-visa-saudi-arabia" },
      { label: "Saudi Passports Directorate clarifies penalty for overstaying final exit visa — Ajel News", url: "https://english.ajel.sa/news/xoks55vym" },
      { label: "Saudi Jawazat explains fines, procedures for final exit overstay — RightCompound", url: "https://rightcompound.com/blog/article/jawazat-fines-final-exit-overstay-procedures" },
      { label: "Extend your Saudi Arabia visit visa online via Absher — Saudi Life Guide", url: "https://saudilifeguide.com/extend-your-saudi-arabia-visit-visa/" },
      { label: "Visit visa extension Saudi Arabia 2026: process and fees — KSA Guides", url: "https://ksaguides.com/visit-visa-extension/" },
      { label: "Saudi visit visa not eligible to extend: 2026 fix — Wathim", url: "https://www.wathim.com/blog/saudi-visit-visa-cant-extend-insurance-fix" },
      { label: "Expatriate workers in Saudi Arabia given 60 days to transition to new jobs or exit — Gulf News", url: "https://gulfnews.com/amp/world/gulf/saudi/expatriate-workers-in-saudi-arabia-given-60-days-to-transition-to-new-jobs-or-exit-1.1728553111744" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Saudi Arabia's Ministry of Interior has repeatedly warned that foreigners who overstay a visa face **a fine of up to SAR 50,000, imprisonment of up to six months, and deportation**. The warning was reported in April, May and July 2026, including by Gulf News and Asharq Al-Awsat. These are **maximum** penalties, not a fixed charge for every case.\n\nSaudi Arabia does not appear to have **one single overstay rate**. Different situations are handled under different rules: a **visitor** whose visa expires, a **resident** whose final exit visa expires, a late **iqama** renewal, and a **sponsor** who fails to report. This guide separates them so you can find your own situation.`,
      },
      {
        heading: "Which rule applies to you?",
        body: `| Your situation | What is reported | Where to read more |\n|---|---|---|\n| Visitor, visit or Umrah visa expired | Up to SAR 50,000, up to 6 months in prison, deportation (maximums) | Next section |\n| Resident, final exit visa expired | SAR 1,000 fine (60-day visa) | Final exit section below |\n| Resident, iqama expired | Separate late-renewal fines | Our Saudi iqama late renewal guide |\n| Host or sponsor who did not report an overstay | Up to SAR 50,000 and up to 6 months | Sponsors section below |\n| Exit re-entry visa expired | Separate rules | Our Saudi exit re-entry guide |`,
      },
      {
        heading: "Visitors who overstay",
        body: `For visit and entry visas, the reported consequences are:\n\n| Penalty | Reported maximum |\n|---|---|\n| Fine | Up to **SAR 50,000** |\n| Prison | Up to **6 months** |\n| Other | **Deportation** |\n\nThe ministry linked these warnings to the Hajj and Umrah seasons and urged visitors to follow official guidelines and leave before their visa expires. If you came for **Umrah**, plan your departure date from the start, because a long Umrah stay on a short visa is a common source of overstays. See our Umrah visa guide for how the visa works.\n\nWhat you may actually pay on a standard overstay is **not published as one number**. Some guides say SAR 50 a day for each visitor aged 18 or older, while another calculator says SAR 100 a day plus a statutory penalty by offence number, and another says a single day of overstay costs SAR 100. We could not confirm any of these from an official page, so **do not budget using a per-day figure**. The only figure officials have announced is the **SAR 50,000 maximum**. Treat anything lower as an estimate.`,
      },
      {
        heading: "Extending a visit visa before it expires",
        body: `The cheapest way to avoid an overstay is to **extend before expiry**. Guides based on the Absher process describe it like this:\n\n- The sponsor (for a family visit visa) or the visitor (for some visas) applies through **Absher** or the visitor visa platform. KSA Guides says the option opens **seven days before expiry**.\n- The visitor must still be **inside Saudi Arabia**, the visa must **not already be expired**, and the passport must be valid.\n- **Medical insurance** must be active and cover the whole extension period. KSA Guides and Wathim both say that without valid insurance, Absher can refuse the extension.\n- Saudi Life Guide lists no unpaid **traffic fines** on the visitor's record as a condition.\n- The extension fee is paid through SADAD.\n\nFees are reported differently by different sources: about **SAR 100** for the first month in several guides, and **SAR 200 a month** for a single-entry family visit visa in another. Saudi Life Guide gives a maximum total stay of **180 days** including extensions. Confirm the exact fee and maximum on the Absher payment screen, because government fees are updated periodically.\n\nSome multiple-entry family visit visas are reported to require **leaving and re-entering** rather than an in-country extension. If Absher says "not eligible to extend", check insurance first, as Wathim advises.`,
      },
      {
        heading: "Sponsors and hosts are liable too",
        body: `In February 2026 Saudi Public Security and Jawazat warned that anyone who **fails to report a visitor overstaying** may face a fine of up to **SAR 50,000** and up to six months in prison, according to ProPakistani and VisaVerge. A foreign resident in that position could also face deportation.\n\nIf you invited family or friends on a visit visa, you are responsible for making sure they leave or extend in time. Keep a written record of the visitor's expiry date and flight booking.`,
      },
      {
        heading: "Expired final exit visa: SAR 1,000",
        body: `On 20 June 2026 Jawazat clarified the rules for residents whose **final exit visa expires** before they leave. KPMG summarises:\n\n- The final exit visa is valid for **60 days** from issue, regardless of Iqama expiry.\n- You must leave within that period.\n- Failing to leave results in a **SAR 1,000 fine**.\n- The employer can cancel the expired visa **only after paying the fine**, provided the Iqama is still valid.\n\nKPMG notes an expired final exit visa can also delay repatriation and complicate future entry or employment.\n\nFurther details from other sources:\n\n- Sabbar says the iqama needs **at least 30 days** left to issue a final exit visa. With 30 to 60 days left, the visa is issued for the remaining period, and with 60 days or more it is issued for 60 days. After an expired visa is cancelled on payment of the fine, a **new visa can be issued** if you still intend to leave.\n- Ajel News reports that Jawazat answered a question about a **dependent** whose final exit visa expired without departure, confirming the same SAR 1,000 fine.\n- RightCompound says that if an employer cannot locate the resident, the employer should cancel the visa and, when appropriate, file an absence (huroob) report.`,
      },
      {
        heading: "Repeat cases (older reports)",
        body: `A 2021 report on Saudi Expatriates quoted Jawazat as saying the SAR 1,000 fine applies again for a **second** case, and that a **third** case can lead to deportation. This is an **older statement**, and we could not confirm that it still applies in 2026. If your final exit visa has expired more than once, ask Jawazat directly.`,
      },
      {
        heading: "Workers who lose a job",
        body: `Gulf News reported that an expatriate worker has up to **60 days** to transfer to another employer or leave on a final exit visa, counting from the day they stop reporting to their original job. If nothing is done, the worker's status can change to "absent from work". Workers in this position should act quickly and keep written proof of every step. Pakistani workers can contact the Pakistan Embassy in Riyadh or the Consulate in Jeddah for help.`,
      },
      {
        heading: "Extensions and the 2026 relief",
        body: `Wego reports that Saudi Arabia's emergency visa relief for people stranded by the regional airspace disruption **ended on 18 April 2026**. It says border officials no longer waive overstay fines at exit, and that the **SAR 500 late-application fee** for visa extensions on Absher was reinstated. These details come from a travel blog, so confirm them on Absher or with Jawazat.\n\nGulf News has also reported earlier Jawazat initiatives that gave holders of expired visit visas a **30-day** or **60-day** window to leave the Kingdom. Those were announced for specific periods, so **do not assume any such window is open today**. Check Jawazat before relying on it.`,
      },
      {
        heading: "What to do",
        body: `1. Check the **exact expiry date** of your visa and the permitted stay.\n2. If you need longer, apply for an extension through the official channels (Absher or the visitor visa platform as applicable) **before** it ends, and make sure insurance covers the extension.\n3. If you have already overstayed, contact **Jawazat (call 992)** or visit a Jawazat office to understand your case before you try to leave.\n4. If you are a sponsor, check your hosted visitors' dates now.\n5. Pakistani citizens in difficulty can contact the Pakistan Embassy in Riyadh or the Consulate in Jeddah.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **per-day overstay amount** for visitors. Sources give SAR 50 and SAR 100, and neither is confirmed.\n- The **extension fee** (SAR 100 or SAR 200 a month) and the **180-day maximum**.\n- Whether the **repeat-offence** rule from 2021 still applies.\n- Whether any **grace window** for expired visit visas is open now.\n- Details from Wego on the **SAR 500 late fee**, which come from a travel blog.\n\nThis is a news-based summary and not legal advice. Penalties are applied case by case, and the amounts above are the maximums that officials have announced.`,
      },
    ],
  },
  {
    slug: "qatar-visa-overstay-fine-qar-200-per-day-2026",
    title: "Qatar Overstay Fine: QAR 200 a Day and 14-Day Grace",
    metaDescription:
      "Qatar visa overstay fine in 2026: QAR 200 per day for visit visas (capped at QAR 12,000 per reports), the new 14-day grace after residence cancellation, and how to check status on Metrash.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 8,
    tags: ["qatar overstay fine", "qatar visit visa overstay", "qatar residence cancellation grace period", "metrash", "qatar visa extension"],
    sources: [
      { label: "Qatar cuts post-cancellation residency grace period to 14 days — Gulf News", url: "https://gulfnews.com/world/gulf/qatar/qatar-cuts-post-cancellation-residency-grace-period-to-14-days-1.500577009" },
      { label: "Qatar: Reduced grace period following residence permit cancellation or expiry — Fragomen", url: "https://www.fragomen.com/insights/qatar-reduced-grace-period-following-residence-permit-cancellation-or-expiry.html" },
      { label: "Qatar residence permit cancellation grace period reduced to 14 days — Deloitte Middle East", url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/deloitte-immigration-update-qatar-residence-permit-cancellation-grace-period-reduced-to-14-days.html" },
      { label: "Qatar flash alert 2026-167 — KPMG", url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-167.html" },
      { label: "Qatar visa overstay fine 2026: online check and pay — Qatar Visa Status", url: "https://qatarvissastatus.com/qatar-visa-overstay-fine/" },
      { label: "Qatar visa overstay: penalties, fines and what to do — QVC Visa Check", url: "https://qvcvisacheck.com/qatar-visa-overstay/" },
      { label: "Qatar visa extension: can you extend your stay in 2026? — QVC Visa Check", url: "https://qvcvisacheck.com/qatar-visa-extension/" },
      { label: "Qatar suspension of entry visa extension 2026: new MOI rules — Qatar Visa Help", url: "https://qatarvisahelp.com/qatar-suspension-of-entry-visa-extension-2026/" },
      { label: "Qatar overstay fine 2026 — Commoner Law", url: "https://commoner-law.com/qatar/immigration-rights/overstay-penalties" },
      { label: "Qatar visa extension for stranded travellers has ended — Wego Blog (9 Jun 2026)", url: "https://blog.wego.com/qatar-visa-extension-stranded-travelers-2026/" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Officials quoted by Gulf News, Deloitte and KPMG say that overstaying a **visit visa** in Qatar carries a fine of **QAR 200 per day**. Separately, people whose **residence permit is cancelled** now have **14 days** to leave (down from 30), and after that a fine of **QAR 10 per day** applies.\n\nDo not mix the two. They are different situations with very different daily amounts.`,
      },
      {
        heading: "Visit visa and tourist visa overstay",
        body: `| Item | What is reported |\n|---|---|\n| Daily fine | **QAR 200** per day |\n| Cap | Reported at **QAR 12,000** in total (Wego and other outlets) |\n| Grace period | None reported for visit visas |\n| Leaving | Wego says fines must be settled before you can exit |\n\nFamily visit visas are granted for one month, and a medical checkup is needed before the month ends if you want to extend. The cap and exit rule come from secondary reports, so check them with the Ministry of Interior before you rely on them.\n\nIf you came on a free visa on arrival, see our Qatar visa on arrival guide. For family visits, see the Qatar visit visa guide.`,
      },
      {
        heading: "Residence permit cancelled: 14-day grace",
        body: `Fragomen and Deloitte report that the period to remain in Qatar after a residence permit is cancelled or expires is now **14 days**, down from 30 days, effective immediately when announced in June 2026. After those 14 days the fine is **QAR 10 per day**.\n\nThis matters for anyone changing jobs or leaving Qatar: your sponsor cancels the permit, and the 14-day clock starts. Plan your exit or your new sponsorship within that time.`,
      },
      {
        heading: "Extensions and the 2026 relief",
        body: `Qatar's free automatic visa extensions for travellers stranded by the early-2026 airspace disruption **ended on 7 June 2026**, according to Wego, and VisaVerge reports the Ministry of Interior confirmed standard renewal fees apply. A tourist visa can reportedly be extended **once for 30 days** for a fee through the Ministry of Interior portal or the Metrash app. Confirm the current fee on the official service, because it can change.\n\nIf you had a violation from before 28 February 2026, Deloitte notes you had to pay the overstay fine first before benefiting from the relief.`,
      },
      {
        heading: "How to check your status",
        body: `KPMG notes that travellers can check their residency and compliance status, such as unpaid fines or overstay penalties, through the **Metrash** mobile app **before departure**. A simple routine:\n\n1. Read the **stay period printed on your visa**, not only the entry date.\n2. Check it in Metrash or on the Ministry of Interior portal.\n3. Extend **before** expiry if you need more time.\n4. Pay any fine through official channels and keep the receipt.\n\nPakistani citizens who need help can contact the Embassy of Pakistan in Doha.`,
      },
      {
        heading: "How a visit visa overstay adds up",
        body: `Several 2026 guides describe the same pattern: the fine starts **the day after expiry**, there is **no grace period** for visit and tourist visas, and the fine is **paid before you can exit**. One guide says the amount is not negotiable. The reported cap is **QAR 12,000**.\n\n| Days over | Fine at QAR 200 a day |\n|---|---|\n| 1 | QAR 200 |\n| 5 | QAR 1,000 |\n| 10 | QAR 2,000 |\n| 30 | QAR 6,000 |\n| 60 | QAR 12,000 (the reported cap) |\n\nThe cap is reached after 60 days if it applies as reported. One law-firm style page says someone who cannot pay may wait for a Ministry of Interior amnesty period. Do not plan around that, because amnesties are announced by the authority for specific periods and none is confirmed open now.`,
      },
      {
        heading: "Extending a tourist visa before expiry",
        body: `QVC Visa Check says you must apply before your current visa status expires, pay the fee and meet the conditions for your visa type, and that after expiry the extension option closes and overstay fines take over. Several guides report that most tourist visas can be extended **once for another 30 days**, bringing the total stay to about 60 days.\n\nThe extension fee is quoted as **QAR 200 per month** by QVC Visa Check and other secondary sites, and one site describes up to two additional months. These are not official figures, and QVC itself tells readers to verify the rate on Metrash or the MOI portal. Use the official service to see the real amount.\n\nA practical path, based on the guides:\n\n1. Open the Metrash app or the Ministry of Interior portal.\n2. Register as a visitor with the visa number if asked.\n3. Apply for the extension **before** the visa expires.\n4. Pay the fee and keep the new validity date.`,
      },
      {
        heading: "Residents: 14 days or 90 days?",
        body: `The 14-day period after a residence permit is cancelled or expires is reported by Gulf News, Deloitte, Fragomen and KPMG. Some other sites still describe a **90-day grace period** for expired residence permits (QID) before the QAR 10 daily rate applies. Those pages conflict with the 14-day rule and may reflect older rules or confusion between **renewal** and **cancellation**.\n\nWhat to do: assume **14 days** after a cancellation, because it is the shorter and safer assumption, and check your own file on Metrash. The QAR 10 a day fine after the period is reported with no published cap.`,
      },
      {
        heading: "Common mistakes",
        body: `- Treating the QAR 10 resident fine as if it applied to visitors. Visitors pay QAR 200.\n- Assuming a grace period for a visit visa.\n- Counting the 14 days from the last working day instead of the cancellation date.\n- Waiting for another automatic extension. The free extension ended on 7 June 2026.\n- Forgetting a pre-March 2026 fine, which stands and must be settled separately.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **QAR 12,000 cap** appears in secondary reports and should be verified on the official portal.\n- The exact **fee for extending** a visit visa now.\n- Some websites describe a longer grace period after residence expiry (for example 90 days). That conflicts with the 14-day rule reported by Gulf News, Deloitte, Fragomen and KPMG, so rely on the official portal.\n\nThis is a news-based summary and not legal advice.`,
      },
    ],
  },
  {
    slug: "kuwait-visa-overstay-fine-kd-10-per-day-2026",
    title: "Kuwait Overstay Fine: KD 10 a Day, Max KD 2,000",
    metaDescription:
      "Kuwait visa overstay fines under the 2025 residency law: KD 10 per day for visit visas (max KD 2,000), KD 2 to KD 4 a day for residency violations, no grace period, and how to avoid fines.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 8,
    tags: ["kuwait overstay fine", "kuwait visit visa overstay", "kuwait residency law fines", "kuwait visa penalty", "kuwait iqama expired fine"],
    sources: [
      { label: "Kuwait's new residency law takes effect; hefty fines for violators — Gulf News", url: "https://gulfnews.com/world/gulf/kuwait/kuwaits-new-residency-law-takes-effect-hefty-fines-for-violators-1.500010914" },
      { label: "Kuwait overstay fine calculator 2026 — Wathim", url: "https://www.wathim.com/tools/kuwait-overstay-fine-calculator" },
      { label: "Kuwait residency violation fines 2026 and how to pay — Kuwaiti Expats", url: "https://kuwaitiexpats.com/residency-violation-fines-kuwait/" },
      { label: "How to check and pay Kuwait Civil ID fines online — Indian in Q8", url: "https://indianinq8.com/how-to-check-pay-kuwait-civil-id-fines/" },
      { label: "Visit visa overstay fines updated in Kuwait — Travel And Tour World", url: "https://www.travelandtourworld.com/news/article/visit-visa-overstay-fines-updated-in-kuwait-what-foreign-visitors-need-to-know/" },
      { label: "Kuwait: Important updates on penalties and residency law violations — Deloitte Middle East", url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/deloitte-immigration-news-kuwait-important-updates-on-penalties-and-residency-law-violations.html" },
      { label: "Know the fines for visit visa overstay in Kuwait — Arab Times (10 Feb 2026)", url: "https://www.arabtimesonline.com/news/know-the-fines-for-visit-visa-overstay-in-kuwait" },
      { label: "Kuwait introduces new fines for residency and visit visa violations — ProPakistani", url: "https://propakistani.pk/2025/01/05/kuwait-introduces-new-fines-for-residency-and-visit-visa-violations/" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Under Kuwait's updated residency law, which took effect on 5 January 2025, a foreigner who overstays a **visit visa** is fined **KD 10 for each day**, up to a maximum of **KD 2,000**. Deloitte quotes this as Article 11 of the new rules, and it covers government, private, tourism, commercial, transit and family visits.\n\nThe Arab Times reported in February 2026 that Kuwait offers **no grace period**, so even one day after expiry counts as a violation. Treat the date on your visa as the last day you can stay.`,
      },
      {
        heading: "Fine table",
        body: `| Violation | Reported fine | Maximum |\n|---|---|---|\n| Overstaying a visit visa | KD 10 per day | KD 2,000 |\n| Failing to get or renew a residence permit (work visa holders) | KD 2 per day for the first month, then KD 4 per day | KD 1,200 |\n| Expired residency and not leaving | KD 2 per day for the first month, then KD 4 per day | KD 1,200 |\n| Domestic workers: residency expired or not renewed | KD 2 per day | KD 600 |\n\nThe amounts come from Gulf News, Deloitte and ProPakistani coverage of the law. Your own total can differ, so confirm it with the Ministry of Interior or Sahel service before paying.`,
      },
      {
        heading: "Worked example",
        body: `If a family visit visa expires and the visitor stays 12 extra days, the reported fine is 12 x KD 10 = **KD 120**. A stay of 30 extra days would be **KD 300**. The KD 2,000 cap is reached after 200 days of overstay at KD 10 a day.\n\nFor a work-visa holder who delays residency for 45 days, the reported scale is 30 days at KD 2 plus 15 days at KD 4, which is **KD 120**. These are simple calculations from the reported rates, not an official calculator result.`,
      },
      {
        heading: "Who else is affected",
        body: `- **Sponsors.** Gulf News reported in 2024 that Kuwait's Ministry of Interior was going after visit visa violators **and their sponsors**, and gave a short window to correct the violation. If you invited a relative, you are responsible for making sure they leave or extend in time.\n- **Employers.** Residency and work visa violations can fall on both the worker and the company.\n- **Domestic workers** have lower daily fines and a lower cap than other categories.\n\nFor how Kuwait work visas currently work for Pakistani workers, read our Kuwait work visa guide.`,
      },
      {
        heading: "How to avoid a fine",
        body: `1. Write down your **visa expiry date**, not just your arrival date.\n2. If you need more time, ask your sponsor to apply for an **extension before expiry**.\n3. If you are leaving, check for any outstanding fines **before** you go to the airport.\n4. Keep proof of payment and your exit record.\n\nIf you have already overstayed, do not wait. The fine grows every day until you leave or regularise your status.`,
      },
      {
        heading: "When the clock starts",
        body: `Travel And Tour World explains that the time limit counts from the **day of arrival**, not the day the visa was issued. A visitor must leave before the permitted period ends. Wathim and Travel And Tour World both say there is **no grace period**, and that the KD 10 fine starts on the day after the visit visa expires.\n\nThe same rule is reported for every visit visa category: family, tourist, commercial and repeat entry.`,
      },
      {
        heading: "How to check and pay",
        body: `Wathim says Ministry of Interior fines and overstay are handled through **Sahel**, the unified government app, using the PACI Civil ID and the **Kuwait Mobile ID**, with payment by KNET. For a visit visa, Wathim also says you can pay **through Sahel or at the airport before you exit**. Indian in Q8 says residency violations are handled by the Ministry of Interior and checked separately from PACI Civil ID fines.\n\nBecause visitors may not have a Kuwait Mobile ID, the sponsor often has to check the file. If you cannot check it yourself, ask the sponsor to do it **before the travel date**.`,
      },
      {
        heading: "Sources disagree on residency fines",
        body: `The visit visa figure (KD 10 a day, maximum KD 2,000) is consistent across sources. The **residency** figures are not:\n\n| Source | Expired residency |\n|---|---|\n| Gulf News and Deloitte coverage | KD 2 a day for the first month, then KD 4, maximum KD 1,200 |\n| Kuwaiti Expats | The same KD 2 then KD 4, maximum KD 1,200, with no general grace period |\n| An eVisa guide | KD 2 a day for the first 60 days, then KD 10, with no cap on visit visas |\n\nThe eVisa guide's no-cap statement also conflicts with the KD 2,000 maximum reported by Gulf News, Deloitte, Wathim and Arab Times. We treat the **KD 2,000 maximum as the better-supported figure** and the other as unconfirmed.`,
      },
      {
        heading: "Common mistakes",
        body: `- Counting from the date the visa was issued instead of the date of arrival.\n- Assuming a grace period exists because other Gulf countries had one.\n- Leaving fines unpaid and discovering them at the airport.\n- Forgetting that the sponsor is also exposed.\n- Relying on an old amnesty announcement that has already closed.`,
      },
      {
        heading: "What is not confirmed",
        body: `- Whether any **amnesty or correction window** is open now. Past windows have existed in Kuwait, but none is confirmed as active as of this update.\n- The current **extension fee** for each visa type.
- Whether the airport can always settle a fine on the day of travel.
- The **residency** fine scale where sources disagree (see above).\n- How the rules apply to a specific visa category that is not listed above.\n\nThis is a news-based summary and not legal advice. Check the Ministry of Interior's official services for your own case.`,
      },
    ],
  },
  {
    slug: "oman-visa-overstay-fine-omr-10-per-day-2026",
    title: "Oman Overstay Fine: OMR 10 a Day, How to Pay at Exit",
    metaDescription:
      "Oman visa overstay fine: OMR 10 per day reported for visit visas, how Royal Oman Police e-payment works, extension options, fine waiver notices, and the 14-day visa-free stay rule.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 8,
    tags: ["oman overstay fine", "oman visa overstay", "royal oman police fine", "oman visa extension", "oman 14 day visa free"],
    sources: [
      { label: "Major changes in Oman visa rules: all you need to know — Khaleej Times", url: "https://www.khaleejtimes.com/uae/major-changes-in-oman-visa-rules-all-you-need-to-know?amp=1" },
      { label: "ROP launches e-payment service for overstaying fines — Oman Observer", url: "https://www.omanobserver.om/article/17116/Main/rop-launches-e-payment-service-for-overstaying-fines" },
      { label: "Oman Visa Extension 2026: Current rules for visitors — Wego Blog (10 Sep 2026)", url: "https://blog.wego.com/stranded-in-oman-visa-extensions/" },
      { label: "ROP clarifies on fine waivers for overstaying expats — Oman Observer", url: "https://www.omanobserver.om/article/1170046/oman/labour/rop-clarifies-on-fine-waivers-for-overstaying-expats" },
      { label: "Overstayed your visa in Oman? Fines, tolerances and how to fix it — Sanad Service", url: "https://sanadservice.com/en/guides/overstay-oman/" },
      { label: "Your visa when you resign, are sacked, or the company closes in Oman — Sanad Service", url: "https://sanadservice.com/en/guides/visa-when-job-ends-oman/" },
      { label: "Oman overstay fine calculator 2026 — Wathim", url: "https://www.wathim.com/tools/oman-overstay-fine-calculator" },
      { label: "Oman tourist visa complete guide 2026 — Oman Visa Check", url: "https://omanvisacheck.com/oman-tourist-visa/" },
      { label: "Oman visa guide 2026: all types — Oman Business Setup", url: "https://omanbusinesssetup.com/blog/oman-visa-guide/" },
      { label: "Gulf exit re-entry fine estimator — Visaora", url: "https://visaora.io/gulf-exit-re-entry-fine-estimator/" },
      { label: "Oman introduces new penalties for expat permit delays — DLA Piper", url: "https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2025/Oman-introduces-new-penalties-for-expat-permit-delays" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Khaleej Times reported that Royal Oman Police (ROP) set the fine for not leaving Oman when your visa expires at **OMR 10 per day for all visa categories**. Travel sites in 2026 still quote the same OMR 10 a day, for example in coverage of the visa-free tourist stay.\n\nFor visit visas, the Oman Observer reported that fines are collected when a person overstays by **more than 24 hours** after the visa expires. The exact rule can change, so confirm it on the ROP service before you travel.`,
      },
      {
        heading: "How to pay",
        body: `The Oman Observer reported that ROP launched an **online fine payment service** for visitors and residents who are leaving the Sultanate. Wego's 2026 guide also lists an ROP exit penalty payment service among the official routes.\n\nIn practice, check for fines **before** your departure day, pay through the official ROP e-service, and keep the receipt. Do not pay anyone who says they can remove a fine for you.`,
      },
      {
        heading: "Extending instead of overstaying",
        body: `Wego says the official route to stay longer is the **ROP visit-visa extension service**. A 30-day sponsored tourist visa can reportedly be extended for a similar period, and approval depends on the case. Apply **before** the visa expires, not after.\n\nA 14-day visa-free stay for tourists was reported in 2026, and it is described as **not extendable**. Overstaying it is reported to cost OMR 10 per day as well. Check eligibility for your passport on the ROP eVisa portal before relying on it, since the reports do not list nationalities for Pakistani passport holders.`,
      },
      {
        heading: "Fine waiver notices",
        body: `The ROP has clarified publicly that certain overstaying workers and visitors could be exempted from fines or legal action if they used a **correction period** and met conditions. Oman Observer's report says the period was time-limited. **Do not assume a waiver is open now.** If you are overstaying, ask ROP directly whether any current exemption applies to you.`,
      },
      {
        heading: "Employers and residents",
        body: `DLA Piper reported in 2025 that Oman introduced penalties for late renewals and registrations: employers face **OMR 10 per month** per worker for late renewals, capped at **OMR 500 per worker**, with additional monthly penalties for mismanaging a worker's legal status (OMR 15 for individuals, OMR 20 for companies). If your employer handles your residence card, ask them to renew early.\n\nIf you are applying for an Oman work visa from Pakistan, read our Oman work visa guide for the reported process and fees.`,
      },
      {
        heading: "Visit visa: when the fine starts",
        body: `Sanad Service, citing the Royal Oman Police Exit Penalty Payment service, says a visit visa attracts a fine **only once you exceed 24 hours past expiry**. Oman Visa Check says the same, and calls it effectively **no meaningful grace period**. After that, the reported rate is **OMR 10 for every day**.\n\n| Days over | Fine at OMR 10 a day |\n|---|---|\n| 5 | OMR 50 |\n| 12 | OMR 120 |\n| 30 | OMR 300 |\n\nSanad Service says no cap is published. One site says fines are payable in cash or by card at the airport or land border before you are allowed to leave. Another says the ROP service lets you settle online, print the receipt and show it at the exit desk.`,
      },
      {
        heading: "Residence visa: sources disagree",
        body: `This is the part where careful readers should slow down. The visit visa rate is consistent across sources. The **residence visa** figures are not:\n\n| Source | Reported residence overstay |\n|---|---|\n| Sanad Service, citing the gov.om departure page | OMR 20 a day, with a 30-day tolerance period, no cap published |\n| Visaora | OMR 20 a day on residence visas |\n| Wathim | A flat OMR 10 a day for all visa types, applying only after more than 30 days past expiry |\n| Oman Business Setup | OMR 1.5 a day for work and family residence cards |\n| A resident card renewal guide | OMR 10 a day from day one, described as previously OMR 20 |\n\nThese cannot all be right. Sanad Service warns that consultancy pages often quote the visit visa figure for residents, which understates the exposure. We could not confirm which number is current from an official page, so **if you hold a residence card, check your actual amount on the ROP service before you travel**. Do not budget using any single figure from this table.`,
      },
      {
        heading: "If your job ends",
        body: `Sanad Service says nothing stops a residence from expiring on the day it expires, even if your job ends earlier, and that the residence overstay clock follows the card's rules. If you resign, are dismissed or the company closes, check your status on the ROP portal right away, and ask your employer for a written record of the cancellation date.`,
      },
      {
        heading: "Common mistakes",
        body: `- Using the visit visa rate for a residence card without checking.\n- Counting a grace period for visitors beyond the 24 hours that is reported.\n- Waiting until the airport, where unpaid fines can block the exit.\n- Believing an old fine waiver is still open.\n- Paying agents or third parties to clear a fine.`,
      },
      {
        heading: "What is not confirmed",
        body: `- Whether the OMR 10 daily amount has a **cap**. Sanad Service says none is published.
- The **residence visa** daily fine, where sources give OMR 20, OMR 10 and OMR 1.5.\n- The current **extension fee** for each visa type.\n- Which nationalities can use the **14-day visa-free** stay.\n\nThis is a news-based summary and not legal advice. Use the Royal Oman Police website or service centres for your own case.`,
      },
    ],
  },
  {
    slug: "saudi-iqama-late-renewal-fine-absher-2026",
    title: "Saudi Iqama Late Renewal Fine: SAR 500, SAR 1,000, Rules",
    metaDescription:
      "Saudi iqama late renewal fine: SAR 500 first delay, SAR 1,000 repeat, who pays, how to renew on Absher, the renewal fee, and what an expired iqama can lead to.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-27",
    readingTimeMinutes: 8,
    tags: ["iqama late renewal fine", "iqama renewal fee", "absher iqama renewal", "saudi iqama expired", "iqama fine check"],
    sources: [
      { label: "Expats face fines, deportation for failure to renew resident IDs — Saudi Gazette (10 Jun 2019)", url: "https://www.saudigazette.com.sa/article/568501" },
      { label: "SR500 fine for failing to renew iqama 3 days after its expiry — Saudi Gazette (19 Nov 2017)", url: "https://saudigazette.com.sa/article/522258" },
      { label: "Latest fine amount for late renewal of Saudi Arabia Iqama — ARY News (16 Oct 2024)", url: "https://arynews.tv/latest-fine-amount-for-late-renewal-saudi-arabia-iqama-october-2024" },
      { label: "A guide to Saudi labor and immigration rules (Ministry of Interior penalty list) — Philippines DFA", url: "https://dfa.gov.ph/public-advisory/164-a-guide-to-saudi-labor-and-immigration-rules" },
      { label: "Iqama Renewal in Saudi Arabia: Requirements, Fees, Steps and Late Fines 2026 — Sabbar (6 Dec 2026)", url: "https://sabbar.com/en/blog/iqama-renewal-saudi-arabia" },
      { label: "Iqama Renewal Fees for 1 Year in Saudi Arabia 2026 — Saudi Life Guide", url: "https://saudilifeguide.com/iqama-renewal-fees-for-1-year/" },
      { label: "Iqama Renewal Fees 2026: Costs, Levy and Fines — Moaqeb", url: "https://moaqeb.com/en/iqama-renewal-fees-employees/" },
      { label: "Saudi Arabia: Up to SR1,000 fine for delaying ID renewal — Gulf News", url: "https://gulfnews.com/amp/world/gulf/saudi/saudi-arabia-up-to-sr1000-fine-for-delaying-id-renewal-these-are-the-conditions-for-renewal-1.103900733" },
      { label: "Iqama Fines in Saudi Arabia: Complete guide to checking and paying penalties — Wego Blog (8 May 2026)", url: "https://blog.wego.com/iqama-fine/" },
      { label: "Iqama Renewal: How to renew your KSA Resident Identity Card — Wego Blog (15 Apr 2026)", url: "https://blog.wego.com/iqama-renewal/" },
      { label: "Updated fee for Iqama renewal SR51.75 — Saudi Gazette (2 Jan 2025)", url: "https://saudigazette.com.sa/article/648316/SAUDI-ARABIA/Updated-fee-for-Iqama-renewal-SR5175-and-reentry-visa-extension-SR1035" },
      { label: "Saudi Arabia flexible iqama renewal for domestic workers via Absher — KPMG Flash Alert 2026-194", url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-194.html" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Gulf News reported that for the first delay in renewing an iqama, a fine of **SAR 500** is imposed, and if renewal is delayed again the penalty rises to **SAR 1,000**. Wego's 2026 guide says the penalties escalate further and, by the third offence, can include deportation. Those later steps come from a travel blog, so verify them with Jawazat.\n\nRenewal is normally done online through **Absher** or **Muqeem**, and the iqama fine has to be paid before a new card is issued.`,
      },
      {
        heading: "Late renewal fines",
        body: `| Offence | Reported penalty |\n|---|---|\n| First delay | SAR 500 |\n| Second delay | SAR 1,000 |\n| Third delay | Reported by Wego to include deportation, so verify with Jawazat |\n\nWego also reports that an employer that is an individual or a private company may have to pay **double the renewal fee** as an extra penalty.`,
      },
      {
        heading: "The deadline is not fully clear",
        body: `Sources describe the deadline differently. Wego says Saudi law requires renewal **at least three days before** the expiry date. ARY News reported in 2025 that foreign nationals must renew within **three days of expiry**. Because the two readings conflict, **renew well before the expiry date** and do not use the last three days as your plan.`,
      },
      {
        heading: "Who pays",
        body: `Wego notes that under Article 40 of the Saudi Labor Law the **employer bears the iqama fee, work permit fee and any late-renewal fines**, while the resident sponsor pays the dependent levy. If your employer lets your iqama expire, keep records and ask your HR department or the Ministry of Human Resources (Qiwa) for the correct route. This is a general summary, so check your own contract.`,
      },
      {
        heading: "How renewal works on Absher",
        body: `Based on Wego's step list:\n\n1. Make sure the **work permit fee and any dependent levies** are paid first. The Absher transaction only completes when the fees show in the system.\n2. Clear any **traffic fines** on the sponsor or on dependants being renewed.\n3. Check that the **passport** and **medical insurance** are valid.\n4. In Absher or Muqeem, choose the duration (3, 6, 9 or 12 months are listed) and select renew.\n5. Pay the Jawazat fee. Saudi Gazette reported the **Absher service fee for iqama renewal at SAR 51.75** from January 2025.\n\nFor domestic workers, KPMG reports that employers can now renew for **3 to 24 months** through Absher.`,
      },
      {
        heading: "Fine timeline: what Jawazat has said over the years",
        body: `The SAR 500 and SAR 1,000 figures are not new. They come from several Jawazat statements reported by the press:\n\n| Date | Source | What was reported |\n|---|---|---|\n| Nov 2017 | Saudi Gazette | SAR 500 fine for delaying renewal, with a **three-day grace period** |\n| Jun 2019 | Saudi Gazette | SAR 500 first time, SAR 1,000 second time, **deportation the third time** |\n| Feb 2022 | Saudi Expatriates (quoting a Jawazat reply) | Fine imposed 3 days after expiry: SAR 500, then SAR 1,000 on repetition |\n| Oct 2024 | ARY News | Same amounts, renew within three days of expiry |\n\nWego (May 2026) repeats the SAR 500 and SAR 1,000 amounts and says the third offence carries SAR 1,000 plus possible deportation in one table, and "SAR 2,000 or more" in another article. Because outlets disagree on the third step, treat the third-offence amount as **unconfirmed**.`,
      },
      {
        heading: "A conflicting older list: SAR 1,000, 2,000 and 3,000",
        body: `A Philippines Department of Foreign Affairs advisory, which says it reproduces the Saudi Ministry of Interior penalty list, shows a different scale for "non-reporting for iqama renewal prior to 3 days of its expiry without applicable reason": **SAR 1,000** for the first instance, **SAR 2,000** for the second and **SAR 3,000** for the third.\n\nThat document is older and is a third-party copy, so we do not treat it as current. We mention it because it shows why people see different numbers online. If you are asked to pay something different from SAR 500, check the violation on your own Absher record before paying, and ask Jawazat (992) what it is for.`,
      },
      {
        heading: "What does an iqama renewal cost?",
        body: `Several 2026 guides (Saudi Life Guide, Moaqeb, Sabbar) list the same building blocks. These come from secondary websites, **not from a Jawazat price list**, so confirm in Absher or Muqeem:\n\n| Item | Amount reported |\n|---|---|\n| Iqama fee, company or institution worker | SAR 650 a year (about SAR 163 per quarter) |\n| Iqama fee, domestic workers, drivers, guards | SAR 600 a year |\n| Iqama fee, dependants over 18 | SAR 500 a year |\n| Work permit fee (HRSD, through Qiwa) | SAR 100 a year (SAR 25 per quarter) |\n| Work permit levy (expat levy) | SAR 800 a month, or SAR 700 a month where expats do not outnumber Saudi staff |\n| Dependent levy | SAR 400 a month per dependant |\n| Absher processing fee | SAR 51.75 (Saudi Gazette, Jan 2025) |\n\nMoaqeb adds up a full year for one worker at about SAR 10,350 (or SAR 9,150 at the lower levy) before insurance. That is an illustration, and the real amount depends on your employer's category and Saudisation ratio. Under Article 40, Sabbar and Wego both say the employer carries the iqama fee, work permit fee and late fines, while the sponsor pays the dependent levy.`,
      },
      {
        heading: "Before you renew: the checklist",
        body: `Sabbar and Wego list the same prerequisites:\n\n1. **Work permit** renewed and paid on Qiwa first. Iqama renewal depends on it.\n2. **Medical insurance** valid for the worker and any dependants.\n3. **Passport** valid.\n4. **Traffic fines** on the sponsor or dependants cleared.\n5. **Jawazat fee** paid through the government payment system.\n\nFor domestic workers and dependants, the individual employer or family head does the same on Absher Individuals, without the work permit step.`,
      },
      {
        heading: "If your iqama has already expired",
        body: `- Check the status on Absher or Muqeem so you know the exact expiry date and whether any fine is recorded.\n- If it is **within the three-day window**, renew immediately. If it is past that, the fine reported above applies.\n- Some secondary guides say an expired iqama can affect bank services, SIM top-ups and exit re-entry visas. Those are not official statements, so confirm with your bank or Jawazat.\n- **Do not travel** on an expired iqama without asking Jawazat first. Our exit re-entry guide explains why the visa and the iqama validity must match.\n- If you think the employer is responsible, keep records and ask the employer or Qiwa to resolve it. Do not pay fixers.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **current 2026 base iqama fee** for each category varies between websites. Check the amount in Absher before paying.\n- The exact **third-offence penalty**.\n- Whether the 5-year physical iqama mentioned in some reports applies to your category.\n\nThis is a news-based summary and not legal advice. If your iqama has already expired, contact Jawazat on 992 or visit an office. See also our guide on Saudi visa overstay penalties.`,
      },
    ],
  },
  {
    slug: "uae-visa-status-check-icp-gdrfa-overstay-2026",
    title: "How to Check UAE Visa Status: ICP and GDRFA Steps",
    metaDescription:
      "How to check your UAE visa or residency status online: ICP Smart Services for most emirates, GDRFA for Dubai, what Active and Expired mean, and what to do about overstay fines.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-27",
    readingTimeMinutes: 8,
    tags: ["uae visa status check", "icp visa validity", "gdrfa dubai visa check", "uae visa expiry check", "uae entry ban check"],
    sources: [
      { label: "How to check your UAE visa status on the ICP website (2026 guide) — Wego Blog", url: "https://blog.wego.com/icp-visa-status/" },
      { label: "UAE overstay fine waiver 2026: who qualifies and how to check your status — Gulf News", url: "https://gulfnews.com/living-in-uae/visa-immigration/uae-overstay-fine-waiver-2026-who-qualifies-and-how-to-check-your-status-1.500464243" },
      { label: "UAE cancels waiver of overstay fines and introduces 30-day grace period — EY Global Tax News", url: "https://globaltaxnews.ey.com/news/2026-1405-uae-cancels-waiver-of-overstay-fines-and-introduces-30-day-grace-period-for-individuals-to-regularize-status-or-exit" },
      { label: "How to check travel ban in UAE — Property Finder", url: "https://www.propertyfinder.ae/blog/how-to-check-travel-ban-in-uae/" },
      { label: "Track visa application and validity — UAE Government Portal (u.ae)", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Apply-and-track-visa/track-visa-application-and-validity" },
      { label: "How to check UAE visa validity, issuance and expiry dates — Gulf News", url: "https://gulfnews.com/living-in-uae/visa-immigration/how-to-check-uae-visa-validity-issuance-and-expiry-dates-1.1677511820536" },
      { label: "How to check UAE visa status online using your passport details — The National", url: "https://thenationalnews.com/news/uae/2024/07/31/check-visa-status-online-uae-passport" },
      { label: "How to check your UAE visa status online — Property Finder", url: "https://www.propertyfinder.ae/blog/visa-status-check-uae" },
    ],
    sections: [
      {
        heading: "Which website to use",
        body: `Which portal you use depends on **which emirate issued your visa**.\n\n| Visa issued in | Check on |\n|---|---|\n| Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah | **ICP** Smart Services (icp.gov.ae) |\n| Dubai | **GDRFA Dubai** (gdrfad.gov.ae) |\n\nWego notes that the ICP portal does not cover visas issued by Dubai. Gulf News gives the same split between Dubai visas (GDRFA) and the rest. If you check on the wrong portal you may see "no record", which does not mean your visa is invalid.`,
      },
      {
        heading: "Steps on ICP",
        body: `Based on the step list in Wego's 2026 guide:\n\n1. Open the **ICP Smart Services file validity** page.\n2. Under "Search by", choose **Passport Information**.\n3. Select **Visa** for an entry permit, or **Residency** for a residence visa.\n4. Enter your **passport number** and **passport expiry date**.\n5. Select your **nationality**.\n6. Complete the captcha and search.\n7. Read the status on the screen.\n\nUse only the official government website or app. Do not enter your passport details on lookalike or third-party sites.`,
      },
      {
        heading: "Steps for a Dubai visa",
        body: `For Dubai-issued visas, Wego says to open the **GDRFA Dubai** visa or file-validity enquiry and enter your passport or file number plus the fields requested. Menus and field names can change, so follow the labels on the live page.`,
      },
      {
        heading: "What the result means",
        body: `| Status | Meaning | What to do |\n|---|---|---|\n| Active or valid | The visa or residency is within its validity period | Note the expiry date and plan any extension early |\n| Expired | You need to renew or leave | Overstay fines may apply if you missed the deadline |\n\nA visa that shows as expired can already be accruing a fine. Our UAE overstay fine guide explains the reported AED 50 per day amount and the grace-period reports.`,
      },
      {
        heading: "Fines and grace period notes",
        body: `Wego's guide, updated June 2026, reports:\n\n- Since **11 February 2026**, overstays carry a flat **AED 50 per day** across all seven emirates and visa types.\n- Tourist and visit-visa holders generally start accruing fines the day after expiry, and those with a cancelled residence visa get a grace window of **30 days or more**, depending on category.\n- Overstays beyond 30 days may need an **exit permit**, reported at about AED 200 to 300, issued only after fines are paid.\n- The emergency grace period for re-entry on expired permits **ended on 31 March 2026**.\n\nEY separately reports the ICP's temporary 30-day grace period from 10 June to 9 July 2026, which has also closed. Because outlets describe some of these details differently, verify the amount on your own file before paying.`,
      },
      {
        heading: "Travel ban and entry ban are different",
        body: `People often mix these up. Property Finder explains that checking for a **travel ban** can involve different systems depending on the emirate and the type of case, including Dubai Police for financial cases. An **entry ban** is a separate restriction that stops you from coming back in, and it is checked with the ICP or GDRFA.\n\nOne explainer says an overstay generally creates an immigration violation and fines rather than an automatic judicial travel ban, while some law-firm pages describe a re-entry ban after absconding or deportation. These sources disagree, so **do not assume either outcome**. Check your own file, and if you are unsure, ask the ICP or GDRFA or consult a licensed lawyer.`,
      },
      {
        heading: "What you need before you search",
        body: `You can search in two ways: by **file number** or by **passport information**. Gulf News lists the details you may be asked for: the file number, the Emirates Unified Number (UID), and, if you choose the residency option, your Emirates ID number.\n\n- **File number:** Gulf News says it is printed on the visa sticker in your passport, or on the e-visa you received as a visitor. The National adds that if your passport has no sticker, you can download or print the digital visa document and read the file number from it.\n- **Passport details:** Wego and Property Finder both list the passport number, passport expiry date and nationality.\n- **Entry permit or residence:** the ICP page asks you to choose **Visa** for an entry permit or **Residency** for a residence visa. Picking the wrong one is a common reason for a "not found" result.\n\nGulf News also points out that a passport-only search shows the status and validity only **after the visa has been issued**, not while the application is still being processed. For a pending application, use the application number from your sponsor, employer or travel agent instead.`,
      },
      {
        heading: "Where the ICP file validity page is",
        body: `Several outlets (Gulf News, The National, Khaleej Times) describe the same route: open ICP Smart Services, go to **Public Services**, then choose **File Validity**. Property Finder's wording varies slightly ("Online Visa Status Check"), so look for the file-validity option if the menu names differ on the day you visit. The UAE Government Portal (u.ae) confirms the split between portals: ICP for Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah, and GDRFA for Dubai.`,
      },
      {
        heading: "What details the result shows",
        body: `ARY News and Gulf News list what a successful search displays:\n\n- File number\n- Unified ID (UID) number\n- File status\n- Visa issue date\n- Visa expiry date\n\nProperty Finder reports that the file status can show as **Active**, **Cancelled** or **Expired**. Cancelled and expired are not the same thing. A cancelled file means the sponsor or an authority has ended the visa. An expired file means the validity period ran out. In either case, check the date on your own record and read our UAE overstay fine guide before you decide what to do next.`,
      },
      {
        heading: "Dubai visas: GDRFA details",
        body: `Wego says to choose the **File** option on the GDRFA status tracking page. Property Finder describes a route through **Services, Residency Services, File Status Inquiry** and says Dubai's tracking options are more detailed than ICP's. ARY News says you can search by application number (for a recent application), by file number (if the visa has been issued) or by passport number plus date of birth, then complete the captcha.\n\nThese outlets describe the menus differently, which suggests the site layout has changed over time. Trust the labels you see on the live GDRFA page over any written guide, ours included.`,
      },
      {
        heading: "If the portal shows no record or an error",
        body: `- **Check the emirate.** A Dubai visa will not show on ICP, and the reverse. Try the other portal before worrying.\n- **Check the details.** Enter the passport number exactly as printed, and use the date format the page expects.\n- **Check the category.** Switch between Visa and Residency.\n- **Do not use third-party sites** that ask for your passport scan or payment to "unlock" the result. The official check is free to view.\n- **Call ICP.** The UAE Government Portal and Gulf News both give the ICP toll-free number **600522222** for questions about visa issuance, types and validity.\n\nIf you are outside the UAE, remember that some details, such as a pending ban or fine, may need your sponsor or a licensed typing centre to look into your file.`,
      },
      {
        heading: "Quick checklist",
        body: `1. Find out which emirate issued your visa.\n2. Check the status on ICP or GDRFA **at least a week before** expiry.\n3. If it is close to expiry, apply for renewal or an extension early.\n4. If it has expired, check for fines, pay through official channels and keep the receipt.\n\nThis is a news-based summary and not legal advice. Portal steps can change.`,
      },
    ],
  },
  {
    slug: "saudi-exit-re-entry-visa-fee-extension-status-2026",
    title: "Saudi Exit Re-Entry Visa: Fees, Extension, Status Check",
    metaDescription:
      "Saudi exit re-entry visa explained: SAR 200 single visa fee, SAR 100 per extra month, extension on Absher or Muqeem, how to check status, and the difference from a final exit visa.",
    category: "country-guide",
    publishedAt: "2026-12-23",
    lastVerified: "2026-12-27",
    readingTimeMinutes: 8,
    tags: ["saudi exit re-entry visa", "exit reentry visa fee", "absher exit reentry extension", "muqeem visa check", "saudi final exit visa"],
    sources: [
      { label: "Saudi Arabia: No refunds for cancelled exit and re-entry visas — Gulf News", url: "https://gulfnews.com/world/gulf/saudi/saudi-arabia-no-refunds-for-canceled-exit-and-re-entry-visas-1.500163506" },
      { label: "Saudi Exit/Re-Entry Visa Extension 2026: How to extend on Absher and Muqeem — Wego Blog (10 Jun 2026)", url: "https://blog.wego.com/saudi-exit-re-entry-visa-extension/" },
      { label: "Saudi Exit/Re-Entry Visa 2026: Check status on Muqeem, fees, validity and penalties — Wego Blog (11 Jun 2026)", url: "https://blog.wego.com/saudi-exit-re-entry-visa/" },
      { label: "Saudi Arabia revises fees for seven services, including visa and Iqama renewals — Gulf News", url: "https://gulfnews.com/world/gulf/saudi/saudi-arabia-revises-fees-for-seven-services-including-visa-and-iqama-renewals-1.500010679" },
      { label: "Exit re-entry visa in Saudi Arabia: types, fees, requirements — Sabbar (6 Dec 2026)", url: "https://sabbar.com/en/blog/exit-reentry-visa-saudi-arabia" },
      { label: "Saudi Arabia lifts 3-year entry ban on expats who fail to return before expiry of visa — Saudi Gazette (17 Jan 2024)", url: "https://saudigazette.com.sa/article/639701" },
      { label: "Three-year ban lifted for foreign workers who did not return before exit and re-entry visa expiry — Deloitte (31 Jan 2024)", url: "https://www2.deloitte.com/om/en/pages/tax/articles/three-year-ban-lifted-for-foreign-workers-not-return-kingdom-before-the-expiry-visa.html" },
      { label: "Exit and re-entry visa not convertible to final exit while outside the Kingdom — Saudi Gazette (Okaz)", url: "https://www.saudigazette.com.sa/article/611166" },
      { label: "Saudi Arabia: Clarification on procedures and penalties for expired final exit visas — KPMG Flash Alert 2026-164", url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-164.html" },
    ],
    sections: [
      {
        heading: "What it is",
        body: `An **exit re-entry visa** is the permit a Saudi resident needs to leave the Kingdom and come back on the **same iqama**. Sabbar explains that without it you can leave, but you cannot return on your current residency.\n\nIt is **not** the same as a **final exit visa**, which closes the iqama. Sabbar adds that an exit re-entry visa cannot be converted into a final exit while the holder is outside the Kingdom.\n\n| Type | What it allows |\n|---|---|\n| Single | One departure and one return |\n| Multiple | Unlimited trips during its validity period |`,
      },
      {
        heading: "Fees",
        body: `Gulf News, citing Jawazat, reports that the fee for a **single** exit and re-entry visa is **SAR 200**, valid for up to two months, with **SAR 100 for each extra month** within the validity of the iqama. The same report gives a fee of 500 riyals for multiple exit and re-entry visas. Sabbar describes the same single-visa structure.\n\nFor **extending** an exit and re-entry visa, Gulf News reported a fee of **SAR 103.5** (an Absher Business fee update in January 2025). An older Gulf News report, based on press coverage at the time, said the fee is higher for expatriates who are outside the Kingdom. Fee schedules change, so confirm the amount in Absher before you pay.\n\nJawazat has also stated that fees paid for an exit and re-entry visa are **non-refundable** even if the visa is cancelled.`,
      },
      {
        heading: "Fee table: single and multiple visas",
        body: `Gulf News, Wego, Sabbar and Arab Times all report the same schedule, attributed to Jawazat:\n\n| Visa | Base fee | Each extra month (inside the Kingdom) | Extension from outside the Kingdom |\n|---|---|---|---|\n| Single | SAR 200 (up to 2 months) | SAR 100 | SAR 200 per month |\n| Multiple | SAR 500 (up to 3 months) | SAR 200 | SAR 400 per month |\n\nSabbar adds that a month means anything from 1 to 30 days, so part of a month is charged as a full month. Extending from abroad costs double the in-Kingdom rate. One smaller site quoted SAR 400 and SAR 800 for extensions from abroad, but that does not match Jawazat's figures reported by Gulf News, Wego and Arab Times, so we do not rely on it.`,
      },
      {
        heading: "Example: how the cost adds up",
        body: `These are worked examples from the schedule above, not quotes from Jawazat:\n\n- **Single visa for 2 months:** SAR 200.\n- **Single visa for 3 months, issued inside the Kingdom:** SAR 200 + SAR 100 = SAR 300.\n- **Multiple visa for 3 months:** SAR 500.\n- **Multiple visa for 4 months:** SAR 500 + SAR 200 = SAR 700.\n- **Single visa extended by 1 month while you are abroad:** SAR 200.\n\nBecause the fee is non-refundable, choose the duration carefully. Jawazat has said a fee is not returned even if the visa is cancelled, and that an issued visa cannot be amended, only cancelled and re-issued with a new fee. The Saudi Gazette (2019) reported the same no-amendment rule.`,
      },
      {
        heading: "Iqama and passport conditions",
        body: `Sabbar reports that Jawazat requires the iqama to be valid, with at least **90 days** left, to extend a visa. An older Saudi Gazette report (2017) also notes that returning after an expired re-entry visa is only possible if the iqama still has enough validity. If your iqama is close to expiry, renew it first. Our Saudi iqama renewal guide covers that step. Passport validity rules also apply, so check the minimum on Absher before you apply.`,
      },
      {
        heading: "What if you do not return in time",
        body: `This area has changed, so read the dates carefully.\n\n- **Earlier rule (2019 to 2023):** Jawazat reported that residents who did not return before the visa expired would face a **three-year entry ban** counted from the expiry date, with the status "exited and did not return" recorded automatically after a grace period (Gulf News, Saudi Gazette).\n- **Current position:** Saudi Gazette reported on 17 January 2024 that Jawazat **lifted** that three-year ban and told entry points to allow such expatriates in. Deloitte confirmed the decision took effect on **16 January 2024**.\n\nLifting the ban does not mean the iqama stays usable. The older Saudi Gazette reports said the residency of a person who stays out past the visa is cancelled and the record becomes "left and not returned". Domestic workers were reported to be removed from Absher automatically six months after expiry. Those details are from earlier reports and may have changed, so the safe approach is simple: **extend before expiry**, and if you are already late, ask your sponsor or Jawazat before you travel.`,
      },
      {
        heading: "Cancel, convert and common mistakes",
        body: `- **Cancel:** Wego and Arab Times say cancelling or extending can be done on Absher. The fee is not refunded.\n- **No conversion abroad:** Saudi Gazette (Okaz) reports that an exit and re-entry visa cannot be converted into a final exit visa while the holder is outside the Kingdom.\n- **Counting the validity:** Saudi Gazette reported that the validity of the visa is calculated from the date you actually leave the Kingdom. Check the exact start date on your own record.\n- **Waiting until the last day:** extending from abroad costs double, so ask your sponsor early.\n- **Dependents:** the sponsor issues dependent visas through Absher.`,
      },
      {
        heading: "How to extend",
        body: `Wego says you can extend a visa **online through Absher or Muqeem before it expires**, as long as your iqama is valid and you plan to return on time. The sponsor or employer does it electronically, with no Jawazat office visit.\n\n1. Sign in to your **Absher Individuals** account with your credentials and OTP.\n2. Go to My Services, then Passports, then Exit and Re-Entry Visa.\n3. Choose **Extend Exit and Re-Entry Visa**.\n4. Set the new duration and pay.\n\nCompany accounts follow a similar path through **Absher Business**, with payment via SADAD. If you are abroad, ask your sponsor or employer to do it, and do it **before** the visa expires.`,
      },
      {
        heading: "How to check status",
        body: `Wego lists two ways:\n\n- **Absher:** Inquiries, then Exit and Return Visa Status.\n- **Muqeem visa-validity portal:** enter your iqama number or visa number. This works without an Absher login, which helps when you are abroad.\n\nCheck it **before booking a flight**, because the visa's validity decides whether you can return on your iqama.`,
      },
      {
        heading: "Final exit visa warning",
        body: `If you are leaving for good, a **final exit visa** works differently. Per KPMG's summary of Jawazat's 20 June 2026 clarification, it is valid for **60 days**, and failing to leave in that time brings a **SAR 1,000 fine**. See our Saudi visa overstay guide for details.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **current multiple-visa fee** and its validity should be checked on Absher, since the figure above comes from a news report.\n- Whether the **extension fee** has changed since January 2025.\n- Exact **processing time**. Wego says typically 24 to 72 hours depending on the platform, which should be treated as an estimate.\n\nThis is a news-based summary and not legal advice. Use Absher or Jawazat (992) for your own case.`,
      },
    ],
  },
  {
    slug: "umrah-visa-fee-status-check-pakistan-nusuk-2026",
    title: "Umrah Visa from Pakistan: Fee, Nusuk Rule, Status Check",
    metaDescription: "Umrah visa for Pakistanis in 2026: why you cannot apply directly on Nusuk, the unconfirmed fee figures, season dates and how to check visa status by passport number.",
    category: "country-guide",
    publishedAt: "2026-12-26",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 6,
    tags: ["Umrah visa", "Pakistan", "Saudi Arabia", "Nusuk", "visa status check"],
    sources: [
      { label: "Wego: Umrah visa fee and trip cost for Pakistani pilgrims 2026", url: "https://blog.wego.com/pakistan-umrah-visa-fee-cost-2026/" },
      { label: "Wego: Umrah visa check 2026", url: "https://blog.wego.com/umrah-visa-check/" },
      { label: "Wego: Umrah visa price 2026 and the Nusuk rule", url: "https://blog.wego.com/2026-umrah-visa-price/" },
      { label: "Trips.pk: Umrah visa requirements 2026", url: "https://www.trips.pk/umrah/umrah-visa-requirements/" },
      { label: "Nusuk Umrah platform", url: "https://umrah.nusuk.sa" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: `As reported by Wego (updated September 2026), **Pakistani passport holders cannot apply for an Umrah visa directly on Nusuk**. The practical route is a **licensed Umrah operator in Pakistan** working through the Nusuk Masar system.\n\nOur general Nusuk guide describes the platform for pilgrims outside the Kingdom, but Wego says this direct route does not currently apply to Pakistani passport holders, so check with your operator.\n\nWego also reports that standalone Umrah visa applications are no longer accepted for international pilgrims. **Every visa must be tied to a verified Nusuk booking** for hotel and transport.`,
      },
      {
        heading: "Season dates",
        body: `Wego reports that the **1448 AH season** is open. Saudi Arabia resumed Umrah visa issuance on **31 May 2026**, and the final visa this season is due to be issued on **9 March 2027**.\n\nDates can change, so confirm them with your operator before paying.`,
      },
      {
        heading: "What the fee is: sources disagree",
        body: `We could not confirm one official figure. Different sources give different numbers:\n\n| Source | Figure reported |\n|---|---|\n| GoTest guide | SAR 300 plus mandatory insurance |\n| Trips.pk (operator) | about SAR 850 with transport, from a 2026 policy |\n| Wego | a separate official fee, plus a trip cost of PKR 220,000 and up |\n\nOperator sites also sell visas, so their numbers may include service charges. **Ask your operator for a written breakdown** that separates the government visa fee, insurance, transport and their own charge.`,
      },
      {
        heading: "What you usually need",
        body: `Trips.pk and Wego list these common requirements:\n\n- Passport valid for at least **6 months** from the entry date, with blank pages.\n- A confirmed **Nusuk booking reference** covering every night of the stay.\n- Health and vaccination requirements from the Saudi Ministry of Health. Trips.pk mentions a NADRA digital vaccination certificate.\n- Passport name, date of birth and passport number must match everywhere. Mismatches delay or reject applications, says Wego.\n\nRequirements change, so check the current list with your operator.`,
      },
      {
        heading: "How to check your Umrah visa status",
        body: `Wego says the check works for all nationalities and takes under a minute. The Saudi visa portal asks for **any two** of these, plus nationality and a captcha:\n\n- Visa number\n- Passport number\n- Application number\n- Ministry of Hajj reference number\n- First name\n\nYou can also log in at **umrah.nusuk.sa** and open My Applications or My Bookings to see status next to your package and permit.\n\nAn older Maqam service (eservices.haj.gov.sa) is also described by some sites. We have not tested it, so use the Saudi visa portal or Nusuk first.`,
      },
      {
        heading: "A valid visa is not enough",
        body: `Wego warns that without a confirmed Nusuk-linked booking and an Umrah permit, **you cannot perform Umrah even with a valid visa**. This applies to tourist visa holders too.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **exact government fee** for Pakistanis (see the table).\n- Whether the **one-year multiple-entry option** mentioned by Trips.pk is open to your operator.\n- Any change in season dates after September 2026.\n\nThis is a news and industry-source summary and not official advice. Use your licensed operator and the Saudi visa portal for your own case.`,
      },
    ],
  },
  {
    slug: "malaysia-evisa-pakistani-citizens-fee-process-2026",
    title: "Malaysia eVisa for Pakistanis: Fee, Documents, Stay",
    metaDescription: "Malaysia visa for Pakistani citizens: eVisa required, no eNTRI, RM 125 fee, 30-day stay, documents, and the validity detail where sources conflict.",
    category: "country-guide",
    publishedAt: "2026-12-26",
    lastVerified: "2026-12-28",
    readingTimeMinutes: 8,
    tags: ["Malaysia visa", "Pakistan", "eVisa", "visit visa"],
    sources: [
      { label: "Visa-requirements.io: Malaysia e-Visa for Pakistani citizens (as of 8 Sep 2026)", url: "https://www.visa-requirements.io/visa-requirements/malaysia/from/pakistani-passport-holders/" },
      { label: "Visa Fee Calculator: Malaysia visa for Pakistan citizens", url: "https://visafeecalculator.com/malaysia/tourist-visa/pakistan/" },
      { label: "Daily Pakistan: Malaysia visit visa process and fee, April 2025", url: "https://en.dailypakistan.com.pk/19-Apr-2025/malaysia-visit-visa-process-and-fee-update-for-april-2025" },
      { label: "ARY News: Malaysia visit visa requirements for Pakistanis", url: "https://arynews.tv/malaysia-visit-visa-requirements-pakistani-citizens-april-2025" },
      { label: "OraVisa: Malaysia visa for Pakistani passport holders in Dubai", url: "https://oravisa.com/blog/malaysia-visa-pakistani-passport-dubai/" },
      { label: "Malaysia eVisa for Pakistanis: requirements and validity — 3Musafir (verified 12 Oct 2026)", url: "https://3musafir.com/easyvisa/malaysia" },
      { label: "MyVISA portal upload and photo tutorial for Malaysia (2026) — AMG Visa", url: "https://amgvisa.com/blog/malaysia-visa-from-pakistan-requirements-documents-guide" },
      { label: "Malaysia tourist visa from Pakistan — MyTravel.pk", url: "https://mytravel.pk/visas/malaysia" },
      { label: "Malaysia visa from Pakistan 2026 — DTravel", url: "https://dtravel.pk/visas/malaysia" },
      { label: "Malaysia eVisa for Pakistanis: 2026 application guide — Kimi.pk", url: "https://kimi.pk/blogs/malaysia-evisa-pakistanis-2026-guide" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: `Pakistani citizens need a visa before travelling to Malaysia. Daily Pakistan and ARY News both report that arriving without one risks being refused entry or deported. The visit visa is applied for online as an **eVisa**.\n\nThe **eNTRI** (free, instant travel registration) is **not available** to Pakistani passport holders, according to OraVisa.`,
      },
      {
        heading: "Fee",
        body: `Two sources agree on this breakdown:\n\n| Item | Amount |\n|---|---|\n| Visa fee | RM 20 |\n| Processing fee | RM 105 |\n| Total | about RM 125 |\n\nVisa Fee Calculator adds that online payment can carry extra charges of 0.8% for cards and 1.7% for e-wallets, and that PKR amounts move with exchange rates. One Dubai-focused site quotes about MYR 200, which we could not match to an official figure, so check the total on the portal before paying.`,
      },
      {
        heading: "Stay and processing time",
        body: `- **Stay:** 30 days per entry, per Visa-requirements.io and Bol News.\n- **Processing:** Visa-requirements.io says 2 working days as standard. Visa Fee Calculator says 2 to 10 working days. Apply well ahead of travel.\n- **Validity (sources conflict):** Visa-requirements.io, citing the Immigration Department list of 8 September 2026, says single entry valid for **three months** from issue. Older Pakistani news reports say **six months**. Treat the shorter period as the safe assumption and check the issued visa.`,
      },
      {
        heading: "Documents commonly asked for",
        body: `Pakistani news reports list:\n\n- A digital copy of the passport biographical page.\n- A recent passport-size photograph.\n- Return ticket and accommodation proof.\n- Proof of funds. Visa Fee Calculator suggests recent salary slips for employed applicants and NTN or business registration for self-employed applicants.\n\nUpload clear, readable files. Daily Pakistan notes that unreadable documents are a common reason for problems.`,
      },
      {
        heading: "Validity: 3 months or 6 months?",
        body: `We found the conflict has two camps, and it matters for when you can fly:\n\n| Says | Sources |\n|---|---|\n| **3 months** from issue | Visa-requirements.io (citing the Immigration Department list of 8 Sep 2026), AMG Visa, Kimi.pk |\n| **6 months** from issue | 3Musafir, which says Malaysia's eVISA portal states the journey must be made within six months of issue; MyTravel.pk; older Pakistani news |\n\nWe cannot settle this from here. The practical rule is simple: read the validity printed on **your approved eVisa** and book flights inside the shorter period unless the visa clearly shows longer. Do not buy tickets that depend on the longer period.`,
      },
      {
        heading: "Malaysia Digital Arrival Card (MDAC)",
        body: `AMG Visa and 3Musafir both mention the **Malaysia Digital Arrival Card (MDAC)**, a separate online arrival form. AMG Visa says all Pakistani travellers must complete it within **three days before landing**. The eVisa and the MDAC are two different things, so having one does not replace the other. Check the Malaysian Immigration Department's official MDAC page before you fly. Never pay a third party to fill it in.`,
      },
      {
        heading: "Passport and photo conditions",
        body: `Most sources say the passport should be valid for **at least six months**. MyTravel.pk says seven months from departure, so if your passport is close to six months, renew it first rather than risk a rejection. Several sites say the portal wants JPEG files, a white-background photo and a clear passport bio-data page, and MyTravel.pk also lists CNIC copies and, for minors, the birth certificate. Requirements can change, so match the portal's own upload instructions.`,
      },
      {
        heading: "Bank statement: what agents ask for",
        body: `There is **no single official figure** we could confirm. Third-party Pakistani sites suggest:\n\n- DTravel: a six-month statement with about PKR 300,000 closing balance.\n- MyTravel.pk: six months with a minimum balance of PKR 500,000.\n- AMG Visa: six months, recommending roughly PKR 400,000 to 500,000 for an individual and PKR 800,000 or more for a family.\n\nThese are agency guidelines, not Malaysian government rules. A stronger application usually shows steady income, a real return ticket and a genuine accommodation booking. Do not fake or inflate statements. False documents can lead to refusal and a record against your passport.`,
      },
      {
        heading: "Agent prices in rupees and processing time",
        body: `The government amount is RM 20 plus RM 105 (see above). Pakistani agencies quote a final price in rupees that includes their service charge: MyTravel.pk lists PKR 12,000 for a single-entry eVisa and DTravel lists PKR 18,000, while also saying the government fee is roughly PKR 8,000 to 12,000. Processing is quoted as 3 to 5 working days (MyTravel.pk, OraVisa, AMG Visa), 2 to 7 (Kimi.pk) and 10 to 15 (DTravel). Plan for the longer end, especially around holidays.`,
      },
      {
        heading: "Step-by-step",
        body: `1. Check that your passport has at least six months left, and scan the bio-data page.\n2. Prepare a plain-background photo and your supporting documents as clear files.\n3. Start from the **official Malaysian Immigration Department** link, not an ad or messaging app link.\n4. Fill the form exactly as in your passport and upload the files.\n5. Pay the portal total and keep the receipt.\n6. Wait for the email decision, then print the approved eVisa.\n7. Complete the MDAC within the window before arrival and carry the ticket and hotel booking.`,
      },
      {
        heading: "If you live in the UAE",
        body: `OraVisa says Pakistani passport holders with a valid UAE residence visa can apply for the Malaysia eVisa from the UAE, using the same online route.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **exact portal address**: Visa-requirements.io names malaysiavisa.imi.gov.my and OraVisa names evisa.imi.gov.my. Use only the address linked from the official Malaysian Immigration Department site.\n- **Approval rates** quoted by third-party sites. We do not repeat them.\n- Any fee change after December 2026.\n\nThis is a summary of published sources and not legal advice. The Malaysian Immigration Department decides each application.`,
      },
    ],
  },
  {
    slug: "turkey-visa-pakistani-citizens-evisa-sticker-visa-2026",
    title: "Turkey Visa for Pakistanis: e-Visa or Sticker Visa?",
    metaDescription: "Turkey visa for Pakistani citizens in 2026: who qualifies for the conditional e-Visa, when you need a sticker visa, reported fees and what is not confirmed.",
    category: "country-guide",
    publishedAt: "2026-12-26",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 5,
    tags: ["Turkey visa", "Pakistan", "e-Visa", "sticker visa"],
    sources: [
      { label: "Turkish Consulate General Karachi: Visa regime for Pakistani nationals", url: "https://karachi-cg.mfa.gov.tr/Mission/ShowInfoNote/390232" },
      { label: "Wego: Turkey visa for Pakistanis", url: "https://blog.wego.com/turkey-visa-for-pakistanis/" },
      { label: "My Turkey Adventure: Turkey visa for Pakistan citizens 2026", url: "https://myturkeyadventure.com/s/turkey-visa-for-pakistan" },
      { label: "Abroadmate: Turkey tourist visa from Pakistan", url: "https://abroadmate.me/guides/turkey-tourist-visa-pakistan" },
      { label: "Bloom Pakistan: Turkey visa policy news", url: "https://bloompakistan.com/turkey-visa-policy-news-pakistan/" },
      { label: "Official Turkish e-Visa portal", url: "https://www.evisa.gov.tr" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: `Pakistani passport holders need a visa before travelling to Turkey. There are two routes:\n\n- A **conditional e-Visa** applied for online, only for those who meet extra conditions.\n- A **sticker visa** from a visa application centre in Pakistan for everyone else.\n\nThe Turkish Consulate General in Karachi states that Pakistani nationals who are not eligible for an e-visa can apply for a sticker visa through authorised Anatolia Travel Services application centres in Pakistan. Its note is dated May 2022, so check the current rule on the official portals.`,
      },
      {
        heading: "Who can use the e-Visa",
        body: `My Turkey Adventure and Wego both describe the e-Visa for Pakistanis as **conditional**. They say it is available to Pakistani citizens who hold a **valid multiple-entry visa or residence permit** for the **United States, United Kingdom, Ireland or the Schengen area**.\n\nApply only on the official portal, evisa.gov.tr. Copycat sites charge extra.\n\nIf you do not hold one of those visas or permits, or you plan to stay longer than the e-Visa allows, Wego says you apply for a visit or sticker visa instead.`,
      },
      {
        heading: "Fee: sources do not agree",
        body: `We could not confirm one figure:\n\n| Source | Reported cost |\n|---|---|\n| My Turkey Adventure | e-Visa about USD 50 to 60 |\n| Visa Fee Calculator | USD 60 |\n| A visa assistance service | USD 97.95 government fee plus its own service fee |\n\nThe portal shows the real price at the end of the form, so check it there. Sticker visa fees depend on the validity you choose, according to Abroadmate, and agencies add service charges.`,
      },
      {
        heading: "Validity and processing time (reported)",
        body: `- **e-Visa validity:** 180 days, per Abroadmate. Check the issued document for the exact stay allowed.\n- **Sticker visa validity:** 3, 6 or 12 months depending on the fee paid, per Abroadmate.\n- **Processing:** Bloom Pakistan reports 24 to 48 hours for the e-Visa and 10 to 15 working days for a sticker visa. Another site lists 15 to 20 working days. These are estimates, so apply early.`,
      },
      {
        heading: "Documents commonly asked for",
        body: `Based on Trips.pk and Bloom Pakistan:\n\n- Passport with at least **6 months** validity.\n- For the e-Visa: a copy of the qualifying US, UK, Ireland or Schengen visa or residence permit.\n- For a sticker visa: the application centre's own checklist, which usually includes travel and accommodation plans and proof of funds.\n\nKeep a printed copy of an e-Visa. Bol News advises this in case of system problems at entry points.`,
      },
      {
        heading: "Is there a visa ban on Pakistanis?",
        body: `Bloom Pakistan says that as of May 2025 Turkey had not imposed a visa ban or new restriction on Pakistani citizens, and that reports of extra restrictions in April 2022 were clarified by the Pakistan Embassy in Turkey. It is an older statement, so check before travel.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **exact current e-Visa fee** and any sticker visa fee.\n- Whether the **eligibility conditions** changed after the 2022 Karachi notice.\n- **Processing times**, which differ between sources.\n\nThis is a summary of published sources and not legal advice. Use evisa.gov.tr and the Turkish mission for your own case.`,
      },
    ],
  },
  {
    slug: "china-visa-pakistani-citizens-fee-waiver-gerrys-2026",
    title: "China Visa for Pakistanis: Fee Waiver, Gerry's, Steps",
    metaDescription: "China visa for Pakistani citizens: a visa is required, the Chinese visa fee is waived, Gerry's centre charges PKR 13,200 regular, with timing, steps and open points.",
    category: "country-guide",
    publishedAt: "2026-12-26",
    lastVerified: "2026-12-26",
    readingTimeMinutes: 5,
    tags: ["China visa", "Pakistan", "L visa", "visa fee"],
    sources: [
      { label: "Visabeat: China tourist visa for Pakistan citizens", url: "https://visabeat.com/visa/pakistan/china/tourist" },
      { label: "Travel China Guide: Chinese embassy in Pakistan", url: "https://travelchinaguide.com/embassy/pakistan.htm" },
      { label: "Times Consultant: China study visa from Pakistan 2026", url: "https://timesconsultant.com/blog/how-to-apply-for-china-study-visa-from-pakistan/" },
      { label: "Visarun: China visa cost and fees for Pakistanis", url: "https://visarun.ai/blog/china-visa-cost-and-fees-for-pakistanis-2027" },
      { label: "Entrybrief: China entry requirements for Pakistan passport holders", url: "https://entrybrief.com/pk-passport/cn/" },
      { label: "Chinese Visa Application Service Centre, Islamabad", url: "https://www.visaforchina.cn/ISB2_EN/" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: `Pakistani passport holders need a visa to enter mainland China. Entrybrief says there is **no visa on arrival and no e-visa** for Pakistani citizens, so you apply before you travel.\n\nThe good news is cost. Travel China Guide says Pakistanis are **exempt from Chinese visa fees** for mainland China. You still pay the **service centre charge**.`,
      },
      {
        heading: "What you pay",
        body: `Visabeat lists the centre charges for Pakistani applicants:\n\n| Item | Amount |\n|---|---|\n| Chinese visa fee | Waived for Pakistani citizens |\n| Gerry's centre, regular service | PKR 13,200 (tax included) |\n| Gerry's centre, express service | PKR 19,800 (tax included) |\n\nTimes Consultant puts the regular centre charge at roughly PKR 13,300, so small differences exist between sources. Confirm the current table with the visa centre before paying.`,
      },
      {
        heading: "How long the waiver lasts: sources differ",
        body: `Times Consultant says the Chinese Embassy in Pakistan lists the exemption as valid until **31 December 2026**. Visarun says Chinese embassies announced in December 2026 that the general temporary fee reduction would continue through **31 December 2027**, and that the Pakistani exemption already brings the mainland fee to zero.\n\nWe could not confirm either date on an official page, so check with the embassy or the visa centre when you apply. The waiver is also described as covering mainland China only. Hong Kong and Macao are handled separately.`,
      },
      {
        heading: "Where and how to apply",
        body: `Visabeat says the tourist (L) visa for Pakistanis is applied for through **Gerry's Chinese Visa Application Service Centres**, authorised by the Chinese embassy and consulates in Pakistan. Entrybrief names the embassy in Islamabad and the consulate in Karachi, and another source mentions Lahore.\n\nThe general steps are:\n\n1. Check the visa category and the document list on the visa centre website.\n2. Prepare the passport, photos and the supporting papers for your trip.\n3. Submit at the centre and pay the service charge.\n4. Collect the passport using the pick-up receipt.`,
      },
      {
        heading: "Processing time",
        body: `Visabeat gives **4 working days** for regular service. Chinafortravelers lists a typical 4 to 10 working days, and other agency sites quote longer. Treat it as an estimate and apply at least a few weeks ahead, as Entrybrief suggests.`,
      },
      {
        heading: "Tourist visa and the group rule",
        body: `Visarun says the Chinese embassy in Islamabad lists a **group tourist visa for at least five people**, and that a couple booking their own flights and hotels may not meet that published requirement. Other sites describe a normal individual L visa with an invitation or itinerary.\n\nThis is a point where sources conflict. Check the embassy's current tourist visa rules for your exact situation before you book.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **end date of the fee waiver** (31 December 2026 or 2027).\n- Whether an **individual tourist visa** is accepted without an invitation letter.\n- Current **service charges** at the centre.\n\nThis is a summary of published sources and not legal advice. The Chinese embassy and the visa centre decide your application.`,
      },
    ],
  },
  {
    slug: "saudi-tourist-evisa-pakistani-us-uk-schengen-visa-2026",
    title: "Saudi Tourist eVisa for Pakistanis: US, UK, Schengen Visa",
    metaDescription:
      "Can Pakistanis get a Saudi tourist eVisa? Who qualifies (US, UK, Schengen visa or residence, GCC residents), the fee sources disagree on, the package eVisa, and what to check first.",
    category: "country-guide",
    publishedAt: "2026-12-27",
    lastVerified: "2026-12-27",
    readingTimeMinutes: 8,
    tags: ["saudi evisa pakistan", "saudi tourist visa pakistani", "saudi visa on arrival pakistan", "saudi visa fee pakistan", "saudi visa us uk schengen holders"],
    sources: [
      { label: "Saudi Tourist eVisa for Pakistanis with a US, UK or Schengen Visa — Sky Raah (19 Nov 2026)", url: "https://www.skyraah.com/blog/saudi-evisa-for-pakistani-with-us-visa" },
      { label: "Saudi Visit Visa Fee: eVisa and Package Visa for Pakistanis — Qaaf", url: "https://qaaf.com.pk/saudi-visa-fee-calculator/" },
      { label: "Saudi Visit Visa from Pakistan 2026 — Westside Visa", url: "https://westsidevisa.com/saudi-visit-visa/" },
      { label: "Saudi Arabia tourist visa for Pakistanis — Visa Planner", url: "https://www.visa-planner.com/guides/pk/sa/visit" },
      { label: "Saudi e-Visa 2026: Eligible countries, fees and how to apply — Wego Blog", url: "https://blog.wego.com/saudi-e-visa/" },
      { label: "Saudi Arabia visit visa guide: eVisa, visa on arrival and transit — Gulf News", url: "https://gulfnews.com/preview/story/kxPSLz6dyeu59ninGIXqRljCPxqYSF0HHSlpRLdzLCaz1E2tYfQSIUF8twDtgdlD" },
      { label: "Saudi Ministry of Foreign Affairs (UK mission): visa on arrival and eVisa rules", url: "https://embassies.mofa.gov.sa/sites/uk/EN/DiplomaticMissionServices/Consulates/ConsulatesServices/Other%20Visas%20Services%20e/Pages/UK-Travel-Agents-for-Visa-Services14.aspx" },
      { label: "Saudi Arabia introduces visa-on-arrival facility for Pakistanis — Dawn", url: "https://www.dawn.com/news/1536405" },
      { label: "Saudi Arabia eVisa for GCC Residents — Wego Blog (26 May 2026)", url: "https://blog.wego.com/saudi-arabia-evisa-for-gcc-residents/" },
      { label: "Saudi Arabia visa for Pakistanis — Visarun", url: "https://visarun.ai/blog/saudi-arabia-visa-for-pakistanis-2027" },
      { label: "Saudi Arabia entry requirements — Roafly", url: "https://www.roafly.com/blog/saudi-arabia-entry-requirements" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Pakistani passport holders **cannot get the Saudi tourist eVisa on their passport alone**. Sky Raah and Visa Planner both say Pakistan is not on Saudi Arabia's list of nationalities for the standard online tourist eVisa (the list is reported as 66 countries).\n\nPakistanis can still use the online eVisa if they fall into one of the **special categories**:\n\n- they hold a valid **US, UK or Schengen** tourist or business visa that has already been used, or\n- they hold **permanent residence** in the US, UK or EU, or\n- they are **residents of a GCC country**.\n\nOtherwise the routes are a **package eVisa** (if you buy an approved travel package), a **family or personal visit visa** through the Saudi visa system, or an application through a Tasheer visa office or Saudi mission.`,
      },
      {
        heading: "Who qualifies for the eVisa or visa on arrival",
        body: `The Saudi Ministry of Foreign Affairs page for its UK mission says US, UK or Schengen (business or tourist) visa holders are eligible for the visa on arrival, that **the visa must have been used at least once and carry an entry stamp from the issuing country**, and that permanent residents of the UK are also eligible. Dawn reported the same used-at-least-once condition when the facility was introduced for Pakistanis.\n\nSky Raah (rules stated as of October 2026) adds these details:\n\n- Only **business or tourist** visas count. Student, work and transit visas do not.\n- The page says **digital entry stamps are not accepted**; a physical stamp is needed.\n- The passport must be valid for at least **six months** beyond your Saudi entry date.\n- US, UK or EU **permanent residence** qualifies through the residence permit.\n- **GCC residents** need a residence permit valid for at least three more months beyond entry.\n- Applicants must be **18 or older** unless with a legal guardian.\n\nGulf News and Wego both list GCC residents as eligible, and Wego says all GCC residents have qualified since March 2023 regardless of profession. Some travel sites say the sticker or stamp can be in an old passport. If your valid visa is in an expired passport, carry both and ask your airline.`,
      },
      {
        heading: "Fee: the sources disagree",
        body: `This is the biggest problem for Pakistani applicants. We found **at least four different figures** for the same route:\n\n| Figure | Reported by | Notes |\n|---|---|---|\n| **SAR 339.44** plus insurance | Sky Raah, Qaaf, Visarun | Described as the official price for the US/UK/Schengen route. Sky Raah breaks it down as USD 80 visa fee, USD 10.50 visa digital services fee and USD 10.50 insurance digital services fee, plus the insurance premium |\n| **SAR 300** plus insurance | Westside Visa | Older visa-fee headline, before added digital charges |\n| **SAR 395** including insurance | Sky Raah, Roafly | Quoted for the visa on arrival route |\n| **SAR 535** | Wego, Visa Planner | Wego gives this for citizens of eligible countries; Visa Planner applies it to Pakistanis using a used US/UK/Schengen visa |\n\nWe cannot tell you which figure is current. The portal total depends on the route, the insurance chosen and the day. Apply only through the official Saudi eVisa platform (visa.visitsaudi.com) or the Ministry of Foreign Affairs visa platform, and read the **final payment screen** before you pay. If a website or agent quotes a lot more, ask them to itemise it.`,
      },
      {
        heading: "Validity and stay",
        body: `Sky Raah reports the eVisa can be **multiple entry for one year** or **single entry for three months**, with stays of **up to 90 consecutive days**, and processing from about one minute to three business days. Wego reports a one-year multiple-entry visa for GCC residents and for the instant visa. These are consistent, but the final decision on validity is the ministry's, so read your visa after it is issued.`,
      },
      {
        heading: "The package eVisa",
        body: `Sky Raah says Pakistan is one of **seven countries** on Visit Saudi's package visa page. The package eVisa costs **SAR 402.21 including insurance**, is **single entry and valid three months**, and requires a package of **flights and a hotel rated four stars or higher** from an approved provider. Visa Planner reports a SAR 4,000 minimum package, which we could not confirm. Sky Raah also says these packages cover destinations **excluding Makkah and Madinah**, so they are not for Umrah. We cover what is and is not known in our Saudi package visa guide.`,
      },
      {
        heading: "Umrah and Hajj season",
        body: `The Saudi Ministry of Foreign Affairs page says eVisa holders can perform Umrah, **but not during the Hajj season**. Pakistanis should also read our Umrah visa fee and status guide, because Umrah for Pakistanis is mostly arranged through agents and the Saudi visa platform rather than a direct Nusuk application.`,
      },
      {
        heading: "Family visit visa",
        body: `If you do not qualify for the eVisa, a Saudi resident or citizen can invite relatives through the family visit route on the Saudi visa platform. Visarun's blog lists the family visit visa fee as **SAR 300 plus SAR 78.75 in digital charges** before insurance, while Sky Raah gives no conditions and warns that each traveller should be treated separately. Our Saudi family entry visa guide explains how it applies to skilled-worker expats. Check the platform for the current fee and conditions.`,
      },
      {
        heading: "Before you apply: checklist",
        body: `1. Confirm the foreign visa is **tourist or business**, **already used**, with a **physical entry stamp**.\n2. Check passport validity (six months beyond entry is reported).\n3. Open the **official** Saudi eVisa platform yourself. Do not follow links from messages.\n4. Read the **final total** and what insurance is included before paying.\n5. Save the visa PDF and insurance document.\n6. Book flights only after approval if your visa is not yet issued.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **exact current fee** and insurance charge for Pakistanis, which differ between websites.\n- Whether **first-degree relatives** of qualifying visa holders can use the visa on arrival: Gulf News (2023) reported it, but Sky Raah advises treating each traveller separately.\n- Whether the minimum package amount for the package eVisa is SAR 4,000.\n\nThis is a news-based summary, not legal or immigration advice, and Saudi rules change often.`,
      },
    ],
  },
  {
    slug: "saudi-free-visa-azad-visa-illegal-pakistani-workers-2026",
    title: "Saudi Free Visa (Azad Visa): Illegal, Foreign Office Warns",
    metaDescription:
      "Pakistan's Foreign Ministry says free visas have no legal status in Saudi Arabia. What was reported, employer penalties, who pays iqama fees, and warning signs.",
    category: "country-guide",
    publishedAt: "2026-12-29",
    lastVerified: "2026-12-29",
    readingTimeMinutes: 6,
    tags: ["saudi free visa pakistan", "azad visa saudi arabia", "free visa illegal saudi", "saudi iqama employer pays", "pakistani workers saudi arabia warning"],
    sources: [
      { label: "Saudi Arabia has no legal status for free visas, warns Foreign Office — Pakistan Connect (18 Dec 2026)", url: "https://thepakistanconnect.com/saudi-arabia-fr-ee-visas/" },
      { label: "Foreign Ministry warns Pakistanis in Saudi Arabia over free visas — Times of Islamabad (18 Dec 2026)", url: "https://timesofislamabad.com/18-12-2026/foreign-ministry-warns-pakistanis-in-saudi-arabia-over-free-visas/" },
      { label: "Pakistanis on open visas in Saudi Arabia at risk of arrest — Daily Pakistan", url: "https://en.dailypakistan.com.pk/?p=354704" },
      { label: "Saudi Arabia free visas illegal for Pakistani workers — Bloom Pakistan", url: "https://bloompakistan.com/saudi-arabia-free-visas-illegal-pakistani-workers/" },
      { label: "Update for Pakistanis on Azad Visa of Gulf countries — Pakistan Observer", url: "https://pakobserver.net/?p=726746" },
    ],
    sections: [
      {
        heading: "The short answer",
        body: `Pakistan's Foreign Ministry told the National Assembly in mid-December 2026 that so-called **free visas (azad visas) have no legal status in Saudi Arabia**. Pakistan Connect, Times of Islamabad, Daily Pakistan and Bloom Pakistan all report the same core message: Pakistanis working on them **risk arrest, detention and deportation**, and the employers who hire such workers face penalties.\n\nThis is a warning about working outside the sponsor named on your visa or iqama. It is **not** a new law, and the reports do not describe any new Saudi rule. It restates how Saudi labour and residency rules already work.`,
      },
      {
        heading: "What was said, and by whom",
        body: `Pakistan Connect dated its report **18 December 2026** and says the ministry gave a **written reply during National Assembly question hour**, chaired by Speaker Ayaz Sadiq. Bloom Pakistan adds that the reply was submitted by Deputy Prime Minister and Foreign Minister Ishaq Dar in answer to a question from MNA Muhammad Bashir Khan. Other outlets attribute it simply to the Ministry of Foreign Affairs. We have not seen the Assembly record itself, so treat the wording as **reported by news sites**.\n\nAccording to these reports, the ministry said:\n\n- Many Pakistanis buy free visas from **unauthorised agents** and then make **informal payments to sponsors** to get an iqama.\n- Those workers often work for someone other than their registered sponsor, which breaks Saudi labour rules.\n- Saudi Arabia has **not raised the basic iqama or work permit fees**.\n- Pakistanis with legal employment contracts face a **lower risk** from the labour reforms.`,
      },
      {
        heading: "Penalties reported for employers",
        body: `Times of Islamabad and Pakistan Connect report that employers who hire illegal workers can face a fine of **up to SAR 100,000**, **six months in prison** and a **ban of up to five years** on recruiting foreign workers. Daily Pakistan reports the SAR 100,000 fine. The reports do not give the Saudi legal article, so confirm the exact penalties with the Saudi authorities.\n\nFor the worker, the reports describe arrest and deportation as the risk. They do not give a fixed fine or ban period, so we are not stating one.`,
      },
      {
        heading: "Who pays for what, according to the ministry",
        body: `Pakistan Connect and Bloom Pakistan report that under Saudi labour rules the **employer** is responsible for:\n\n| Cost | Who pays (as reported) |\n|---|---|\n| Recruitment and employment expenses | Employer |\n| Iqama issuance and renewal | Employer |\n| Work permit fees | Employer |\n| Late-renewal fines | Employer |\n| Exit and re-entry visas | Employer |\n| Return ticket when employment ends | Employer |\n\nIf a sponsor asks you to pay these yourself every year, that is the arrangement the ministry describes as an informal payment outside legal employment. For related costs see our guides on the iqama late renewal fine and the exit re-entry visa fee.`,
      },
      {
        heading: "The small-business levy point",
        body: `Pakistan Connect reports that Saudi businesses with **nine or fewer workers** currently have temporary relief from the financial levy on foreign workers, and that the relief is **expected to end in early 2027**. We found this only in that report, so we cannot call it confirmed. If it applies, those businesses would start paying the levy, which could change how many foreign workers they hire. The ministry also said less-skilled Pakistani workers could see fewer opportunities.`,
      },
      {
        heading: "Pakistan's emigration bureau says the same",
        body: `A separate advisory reported by Pakistan Observer says the **Bureau of Emigration and Overseas Employment** told the public that **no foreign country offers a legal category called azad visa**, that work visas are tied to a specific company or sponsor, and that workers must serve only the employer named in their contract. The report is undated in the text we saw, so check the bureau's own notice for the current wording.`,
      },
      {
        heading: "Warning signs before you pay anyone",
        body: `These are our cautions based on what the ministry and bureau describe, not an official checklist:\n\n1. An agent sells a visa and says you can **work for anyone** or choose your own employer.\n2. You are asked to pay a sponsor **cash outside a contract**, or to pay yearly for iqama renewal.\n3. There is **no written employment contract** naming a real company and your job.\n4. The agent is **not registered** and will not give a receipt.\n5. You are told the visa is legal because other people use it.\n\nIf any of these apply, stop and check the job through official channels before travelling.`,
      },
      {
        heading: "If you are already in Saudi Arabia on this arrangement",
        body: `The sources we reviewed do not give a step-by-step process for people already on an azad arrangement, and we will not invent one. What the reports do say is that working for a non-sponsor is a violation and carries arrest and deportation risk. If you are affected, speak to the **Pakistan Embassy in Riyadh or the Consulate in Jeddah** and to a licensed Saudi labour adviser. Our Saudi overstay and iqama guides explain related fines and status checks.`,
      },
      {
        heading: "What is not confirmed",
        body: `- The **Assembly record** itself, and whether the reply came from the ministry or the minister personally (reports differ on wording).\n- The **legal basis** for the employer penalties.\n- The **end date** of the small-business levy relief.\n- Any change to the iqama or work permit fees, which the ministry says has not happened.\n\nWe will update this guide when an official Saudi or Pakistani notice is published.`,
      },
    ],
  },
];
