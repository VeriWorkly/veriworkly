import type { Competitor } from "../types";

export const COMPETITORS: Competitor[] = [
  {
    id: "rezi",
    name: "Rezi",
    shortName: "Rezi",
    initials: "RZ",
    color: "#0EA5E9",
    website: "https://www.rezi.ai",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://www.rezi.ai/pricing" },
    metaDescription:
      "Rezi caps free users at 3 PDF downloads and needs an account to save. VeriWorkly: unlimited free downloads, no login to start.",
    positioning:
      "Rezi is an ATS resume builder built around the Rezi Score, grading your resume against job postings to find missing keywords.",
    verdict:
      "Rezi gives solid ATS feedback, but caps free users at 3 PDF downloads and asks you to create a free account to save your work. VeriWorkly gives you a job-description keyword check, with unlimited downloads, no watermarks, and no login needed to start.",
    bestForCompetitor:
      "People who only need one resume and are ready to pay $29/month, $57 a quarter, or $149 for a lifetime pass once they hit the 3-download limit.",
    bestForVeriworkly:
      "Job seekers who want unlimited free downloads in every format and no account. (The free plan keeps one active resume at a time.)",
    pricingSummary:
      "The free plan allows 1 active resume and 3 PDF downloads, with a partial Rezi Score and no cover letter builder. Pro is $29/month or $57 a quarter; Lifetime is $149 once.",
    pricingModel: "$29/month, $57 every 3 months, or $149 one-time lifetime",
    paidPlans: [
      "Pro Monthly: $29/month",
      "Pro Quarterly: $57 every 3 months",
      "Lifetime Pass: $149 one-time payment",
      "Enterprise: price on request",
    ],
    standoutFeature:
      "Detailed ATS scoring: the Rezi Score checks your resume against pasted job posts and highlights missing keywords in real time.",
    knownLimitation:
      "The free plan stops PDF downloads after 3. To keep downloading, you buy Pro at $29/month or $57 a quarter, or pay $149 once for Lifetime.",
    whySwitch:
      "You get a job-description keyword check, with unlimited free downloads in PDF, Word, Markdown, HTML, plain text and JSON, plus a free portfolio builder (publishing opens at launch).",
    deepDive: [
      {
        title: "ATS keyword checks",
        competitorApproach:
          "Rezi compares your resume against a job post to calculate a score and list missing keywords.",
        veriworklyApproach:
          "VeriWorkly runs a job-description keyword check and format checks without locking downloads afterwards.",
        takeaway:
          "Both show which keywords from the job post your resume is missing. VeriWorkly lets you download the edited resume free.",
      },
      {
        title: "Download limits",
        competitorApproach:
          "Caps you at 3 PDF downloads on the free plan, then asks for $29/month.",
        veriworklyApproach:
          "Unlimited downloads in PDF, Word, Markdown, HTML, plain text and JSON on the free plan.",
        takeaway: "No surprise paywalls when you are in the middle of sending job applications.",
      },
      {
        title: "Sign-up friction and privacy",
        competitorApproach: "Asks you to create a free account to save your work.",
        veriworklyApproach:
          "Opens straight in your browser. Your data stays on your computer until you choose to sync.",
        takeaway:
          "You can finish a quick resume in minutes without handing over your personal email first.",
      },
    ],
    matrix: {
      loginRequired: "Required to save your work",
      localFirst: false,
      openSource: false,
      freePlan: "1 active resume, 3 PDF downloads",
      documentLimit: "1 active resume",
      freeExport: "Capped at 3 PDF downloads",
      watermarkFree: true,
      atsChecker: "Partial on free (Rezi Score); full on Pro",
      coverLetterBuilder: "Pro and Lifetime only",
      portfolioBuilder: false,
      multiFormatExport: "PDF on free; Word on Pro/Lifetime",
      linkedinImport: "Not stated",
      githubImport: false,
    },
    faqs: [
      {
        question: "Is Rezi actually free to use?",
        answer:
          "Rezi has a free plan: 1 active resume and 3 PDF downloads. After that, Pro is $29 a month or $57 a quarter, or $149 once for Lifetime. VeriWorkly's free plan has no download limit, but it also keeps one active resume.",
      },
      {
        question: "Do I need an account to try Rezi?",
        answer:
          "Rezi asks you to create a free account to save your work. VeriWorkly lets you build your resume immediately in your browser without logging in.",
      },
      {
        question: "Can Rezi build an online portfolio website?",
        answer:
          "No, Rezi only makes documents. VeriWorkly includes a personal portfolio builder with veriworkly.com subdomain hosting: the two core templates are free and publish with a small badge, and the premium templates plus badge removal come with a paid plan. Publishing opens at launch.",
      },
      {
        question: "How does VeriWorkly's ATS checker compare to Rezi?",
        answer:
          "Both tools let you paste a job posting and see which important keywords are missing from your resume. VeriWorkly gives you this check without restricting your downloads.",
      },
    ],
  },

  {
    id: "teal",
    name: "Teal",
    shortName: "Teal",
    initials: "TL",
    color: "#14B8A6",
    website: "https://www.tealhq.com",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://www.tealhq.com/pricing" },
    metaDescription:
      "Teal pairs a job tracker with its builder; deeper keyword matching is in Teal+. VeriWorkly: free ATS checks, local-first, no login.",
    positioning:
      "Teal is a job-search tracker and resume builder with a browser extension that saves job postings from LinkedIn, Indeed, and other job boards.",
    verdict:
      "Teal is great if you want a Kanban board to bookmark jobs with a Chrome extension. Its free tier includes unlimited resumes and PDF exports, while deeper keyword matching, analysis, templates, and AI sit in Teal+. VeriWorkly is built for people who want private, local-first document creation, free ATS matching, and an online portfolio (publishing opens at launch).",
    bestForCompetitor:
      "Job seekers who want an all-in-one bookmarking tool and tracker extension to organize dozens of job applications.",
    bestForVeriworkly:
      "People who want a private resume and portfolio maker with built-in ATS keyword matching, with no fee for the core builder.",
    pricingSummary:
      "The free tier includes unlimited resumes and PDF downloads, 10 templates, top-five keyword insights, and limited AI credits. Teal+ unlocks the advanced features; for its current prices, see their pricing page (we could not verify them on 21 Dec 2026).",
    pricingModel: "Teal+: see their pricing page",
    paidPlans: ["Teal+: see tealhq.com/pricing (not verified on 21 Dec 2026)"],
    standoutFeature:
      "Job application tracker and Chrome extension that easily clips jobs from 50+ sites into an organized board.",
    knownLimitation:
      "The free tier limits job-description keyword insights to the top five and reserves unlimited matching, advanced analysis, templates, and AI for Teal+.",
    whySwitch:
      "If you already organize your job hunt in a spreadsheet or Notion and just want a fast, private builder with ATS checks and a portfolio builder (publishing opens at launch), VeriWorkly gives you that for free.",
    deepDive: [
      {
        title: "What each tool is built for",
        competitorApproach: "Teal is mainly a job application tracker with an added resume editor.",
        veriworklyApproach:
          "VeriWorkly is a focused workspace for creating resumes, cover letters, and web portfolios.",
        takeaway:
          "Use Teal if you need a job bookmarking board; use VeriWorkly if you want great documents and a portfolio (publishing opens at launch).",
      },
      {
        title: "Where your data stays",
        competitorApproach: "Stored on central cloud servers under an account requirement.",
        veriworklyApproach:
          "Stored locally on your own computer first, with optional cloud backup when you want it.",
        takeaway: "Your career history and personal contact details stay under your control.",
      },
      {
        title: "Developer and portfolio features",
        competitorApproach:
          "Only creates PDF documents; does not build personal websites or sync with GitHub.",
        veriworklyApproach:
          "Imports your GitHub profile and repositories, and will publish a portfolio on a veriworkly.com subdomain (at launch).",
        takeaway: "Easily share both a traditional resume and an interactive project showcase.",
      },
    ],
    matrix: {
      loginRequired: "Required (free signup)",
      localFirst: false,
      openSource: false,
      freePlan: "Unlimited resumes and PDFs; 10 templates",
      documentLimit: "Unlimited resumes",
      freeExport: "Unlimited PDFs",
      watermarkFree: true,
      atsChecker: "Top five keyword insights; unlimited in Teal+",
      coverLetterBuilder: true,
      portfolioBuilder: false,
      multiFormatExport: "PDF only",
      linkedinImport: true,
      githubImport: false,
    },
    faqs: [
      {
        question: "Is Teal free to use?",
        answer:
          "Teal's free tier includes unlimited resumes and PDF exports, plus basic job tracking, analysis, and a limited set of keyword insights and AI credits. Teal+ removes those advanced-feature limits; for its current prices, see their pricing page.",
      },
      {
        question: "How is VeriWorkly different from Teal?",
        answer:
          "Teal is centered around tracking job applications with a browser extension. VeriWorkly focuses on crafting standout resumes, matching keywords for free, and building your personal portfolio website (publishing opens at launch).",
      },
      {
        question: "Can I download a Word (DOCX) file from Teal?",
        answer:
          "No. Teal's help centre says PDF is the only export option. VeriWorkly gives you PDF, editable Word (.docx), Markdown, HTML, plain text and JSON, so you are ready for any recruiter request.",
      },
      {
        question: "Do I have to sign up to use VeriWorkly?",
        answer:
          "No. You can start drafting and downloading right away without creating an account or providing an email.",
      },
    ],
  },

  {
    id: "kickresume",
    name: "Kickresume",
    shortName: "Kickresume",
    initials: "KR",
    color: "#F97316",
    website: "https://www.kickresume.com",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://www.kickresume.com/en/pricing/" },
    metaDescription:
      "Kickresume's free plan has 4 basic templates; Premium adds more and AI. VeriWorkly: free export in 6 formats, no account to start.",
    positioning:
      "Kickresume is a template-focused resume, cover letter, and website builder with thousands of sample bullet points and hired examples.",
    verdict:
      "Kickresume offers visual templates and pre-written phrases. Its free plan has four basic templates and unlimited downloads when you stay with free customization options; Premium unlocks more templates, fonts, colors, AI, and checking tools. VeriWorkly offers a local-first builder with no account needed to start.",
    bestForCompetitor:
      "People who want to browse thousands of pre-written sample phrases and examples from hired candidates.",
    bestForVeriworkly:
      "Job seekers and developers who want clean designs, open-source privacy, zero sign-up friction, and GitHub import.",
    pricingSummary:
      "The free plan has four basic resume templates, limited design control, and unlimited downloads. Premium is $24 monthly, $54 for three months, or $96 yearly (regular prices; sales vary).",
    pricingModel: "$24/month, $54/3 months, or $96/year",
    paidPlans: [
      "Monthly: $24/month",
      "Quarterly: $54 every 3 months ($18/month)",
      "Yearly: $96 every 12 months ($8/month)",
    ],
    // Kept qualitative: unsourced third-party figures fall outside PRICING_VERIFIED_AT and are the highest-liability content here.
    standoutFeature:
      "A large library of pre-written bullet points and example resumes drawn from hired applicants.",
    knownLimitation:
      "Font pairings, color options, and premium templates are locked on the free tier.",
    whySwitch:
      "VeriWorkly does not hold fonts or styling hostage. You get great typography, free multi-format downloads, and no subscription needed for the core builder.",
    deepDive: [
      {
        title: "Design customization",
        competitorApproach:
          "Locks popular templates, colors, and custom fonts behind Kickresume Premium.",
        veriworklyApproach:
          "Every resume template and typography control is free. The free plan's limit is one active resume.",
        takeaway:
          "You will never spend an hour formatting a resume only to find out your font is locked.",
      },
      {
        title: "AI writing and credits",
        competitorApproach:
          "Bundles AI into recurring monthly plans with monthly limits that expire.",
        veriworklyApproach:
          "AI uses credits: one-time packs valid 90 days, or monthly plans whose credits do not roll over (on sale at launch).",
        takeaway: "Writing without AI is free, so you pay only if you want AI.",
      },
      {
        title: "Online portfolio websites",
        competitorApproach:
          "The free plan includes 1 basic website template; more templates come with Premium.",
        veriworklyApproach:
          "Includes free core portfolio templates with veriworkly.com subdomain hosting (at launch) and GitHub project imports.",
        takeaway:
          "Get both a resume and an online portfolio ready for recruiters without extra software.",
      },
    ],
    matrix: {
      loginRequired: "Required (free signup)",
      localFirst: false,
      openSource: false,
      freePlan: "4 basic templates; limited design control",
      documentLimit: "Not stated",
      freeExport: "Unlimited downloads with free options",
      watermarkFree: true,
      atsChecker: "Premium only (AI Resume Checker)",
      coverLetterBuilder: true,
      portfolioBuilder: "1 basic template free; more on Premium",
      multiFormatExport: "PDF (Word not stated)",
      linkedinImport: "Premium only (LinkedIn & PDF import)",
      githubImport: false,
    },
    faqs: [
      {
        question: "Can I build a free portfolio on Kickresume?",
        answer:
          "Kickresume's free plan includes 1 basic website template; more templates come with Premium. VeriWorkly hosts your portfolio on a veriworkly.com subdomain using the free core templates, which carry a small badge, with premium templates and badge removal on a paid plan. Publishing opens at launch.",
      },
      {
        question: "Can I use Kickresume without creating an account?",
        answer:
          "Kickresume asks you to create an account with email, Google, or LinkedIn. VeriWorkly lets you start editing immediately with no sign-up.",
      },
      {
        question: "Are Kickresume templates ATS-friendly?",
        answer:
          "Many are, but some heavy multi-column and graphic designs can cause formatting issues with older company parsers. VeriWorkly templates are designed to be clean and readable for both humans and ATS scanners.",
      },
      {
        question: "How does VeriWorkly's pricing work compared to Kickresume?",
        answer:
          "Kickresume Premium costs $24 monthly, $54 for three months, or $96 yearly. Its free plan has four basic templates, limited design choices, and unlimited downloads with free options. VeriWorkly has no fee for the core editor; AI writing uses credits, sold as one-time packs or monthly plans once payments open.",
      },
    ],
  },

  {
    id: "novoresume",
    name: "Novoresume",
    shortName: "Novoresume",
    initials: "NV",
    color: "#6366F1",
    website: "https://novoresume.com",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://novoresume.com/page/pricing" },
    metaDescription:
      "Novoresume's free PDFs are one page with its branding. VeriWorkly: multi-page resumes, no branding, 6 export formats, all free.",
    positioning:
      "Novoresume is a minimalist, template-driven resume builder built for clean layouts and strict single-page resumes.",
    verdict:
      "Novoresume makes neat one-page resumes, but locks a second page and extra design controls behind Pro, and adds Novoresume branding to free PDFs. Pro is an auto-renewing subscription, or a one-time 1-month Pro Pass. VeriWorkly gives you multi-page resumes, a job-description keyword check, and downloads in six formats with no branding, for free.",
    bestForCompetitor:
      "Students or entry-level candidates who want a clean one-page template that keeps the layout balanced for them.",
    bestForVeriworkly:
      "Experienced professionals, engineers, and career changers who need multi-page resumes, Word/Markdown downloads, and targeted ATS matching.",
    pricingSummary:
      "The free Basic plan allows 2 documents, one page each, with 8 templates, 3 fonts and 2 AI credits a month, and its PDFs carry Novoresume branding. Pro is a subscription at $21.99 a month, $39.99 a quarter or $139.99 a year (US), or a one-time 1-month Pro Pass with 10 AI credits.",
    pricingModel: "$21.99/mo, $39.99/qtr or $139.99/yr (auto-renews), or a one-time Pro Pass",
    paidPlans: [
      "Pro Monthly: $21.99, auto-renews",
      "Pro Quarterly: $39.99, auto-renews",
      "Pro Yearly: $139.99, auto-renews",
      "Pro Pass: one month, charged once (see their pricing page)",
    ],
    standoutFeature:
      "Smart 1-page layout engine that keeps text neatly balanced on a single page without accidental page breaks.",
    knownLimitation:
      "Free resumes cannot exceed one page and carry Novoresume branding. The site does not list Word (DOCX) export.",
    whySwitch:
      "Novoresume requires Pro once your experience spills onto page two. VeriWorkly lets you write multi-page resumes and check them against real job descriptions for free.",
    deepDive: [
      {
        title: "Page length limits",
        competitorApproach: "Strict one-page cap on the free plan; page two requires Pro.",
        veriworklyApproach:
          "Create 1-page, 2-page, or longer resumes on the free tier with complete page controls.",
        takeaway:
          "People with multiple years of experience can share their full background without paying a monthly fee.",
      },
      {
        title: "Branding on free downloads",
        competitorApproach: "Free PDFs carry Novoresume branding.",
        veriworklyApproach: "No branding on any export, on any plan.",
        takeaway: "Your resume is about you, not an advertisement for the tool you used.",
      },
      {
        title: "File formats",
        competitorApproach:
          "The pricing page lists PDF downloads; it does not list Word (.docx) or Markdown export.",
        veriworklyApproach:
          "Exports PDF, editable Word (.docx), Markdown, HTML, plain text and JSON.",
        takeaway: "Ready for recruiters who specifically request a Word document.",
      },
    ],
    matrix: {
      loginRequired: "Not stated",
      localFirst: false,
      openSource: false,
      freePlan: "2 documents, 1 page each",
      documentLimit: "2 documents, 1 page each",
      freeExport: "PDF, 1 page, with branding",
      watermarkFree: "Branding on free PDFs",
      atsChecker: "Included (ATS checker and job matcher)",
      coverLetterBuilder: true,
      portfolioBuilder: false,
      multiFormatExport: "PDF (Word not listed)",
      linkedinImport: "Not stated",
      githubImport: false,
    },
    faqs: [
      {
        question: "Can I make a 2-page resume for free on Novoresume?",
        answer:
          "No. Novoresume's free plan only permits a single page per document. Making a two-page resume requires Pro. VeriWorkly supports multi-page resumes on its free plan.",
      },
      {
        question: "Do Novoresume free downloads have a watermark?",
        answer:
          "Yes. Free Basic plan PDFs carry Novoresume branding, per its pricing page (checked 21 Dec 2026). VeriWorkly exports carry no branding on any plan.",
      },
      {
        question: "Can I export a Word file from Novoresume?",
        answer:
          "Novoresume's site lists PDF downloads and does not list Word (DOCX) export. VeriWorkly lets you download in PDF, Word (.docx), Markdown, HTML, plain text and JSON.",
      },
    ],
  },

  {
    id: "zety",
    name: "Zety",
    shortName: "Zety",
    initials: "ZT",
    color: "#EC4899",
    website: "https://zety.com",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://zety.com/help-center/subscription" },
    metaDescription:
      "Zety's free plan downloads only plain text; a formatted PDF needs a paid trial. VeriWorkly: free PDF and Word downloads, no card.",
    positioning:
      "Zety is a step-by-step guided resume and cover letter wizard aimed at first-time job seekers, with pre-written bullet suggestions.",
    verdict:
      "Zety has a friendly step-by-step wizard, but the free plan only downloads plain text (.txt), which strips the formatting you just built. A formatted PDF or Word file requires paying, usually through a $1.95 14-day trial that renews into a recurring subscription. VeriWorkly gives you formatted PDF and Word downloads free, with no credit card required.",
    bestForCompetitor:
      "First-time resume writers who want an interactive wizard to prompt them for every single field with pre-written sentences.",
    bestForVeriworkly:
      "Anyone who wants to build and download a real resume without hitting a credit card paywall or worrying about auto-renewing subscriptions.",
    pricingSummary:
      "Building and editing are free, but downloads are restricted to plain TXT. Formatted PDF and Word files require payment, usually a $1.95 14-day trial that renews at $25.95 every 4 weeks unless cancelled before the trial ends.",
    pricingModel: "$1.95 14-day trial renewing at $25.95 every 4 weeks",
    paidPlans: [
      "14-Day Trial: $1.95 (auto-renews at $25.95 every 4 weeks unless cancelled)",
      "Annual plan: see their pricing page (not verified on 21 Dec 2026)",
    ],
    standoutFeature:
      "Step-by-step guided creation wizard with contextual pre-written phrases for hundreds of job titles.",
    knownLimitation:
      "The free download is plain text (.txt) only. To get a formatted PDF or Word file, you must enter a credit card for a trial that automatically renews every 4 weeks.",
    whySwitch:
      "Zety lets you finish your entire resume before telling you that formatted downloads cost money. VeriWorkly gives you free PDF and Word downloads from the very start, with no card needed.",
    deepDive: [
      {
        title: "Download paywalls",
        competitorApproach:
          "Free plan only exports an unformatted plain-text (.txt) file; formatted PDFs require entering card details.",
        veriworklyApproach:
          "Formatted PDF, editable Word (.docx), and Markdown downloads are completely free.",
        takeaway: "We never hold your finished resume hostage after you spent time writing it.",
      },
      {
        title: "Auto-renewing trials",
        competitorApproach:
          "Offers a $1.95 14-day trial that turns into a recurring $25.95 charge every 4 weeks unless cancelled before the trial ends.",
        veriworklyApproach:
          "No credit card required. Free core builder forever, with optional AI credits once payments open.",
        takeaway:
          "You never need to remember to cancel a subscription after sending out a job application.",
      },
      {
        title: "Privacy and account safety",
        competitorApproach:
          "Requires an account to download, and card details to unlock a formatted file.",
        veriworklyApproach:
          "Works locally in your browser. No account or credit card needed to download.",
        takeaway: "Zero risk of surprise billing on your bank statement.",
      },
    ],
    matrix: {
      loginRequired: "Required to download",
      localFirst: false,
      openSource: false,
      freePlan: "Build only (Plain text export)",
      documentLimit: "Not stated",
      freeExport: "Plain text (.txt) only",
      watermarkFree: "N/A (PDF is paid only)",
      atsChecker: "Basic readability check",
      coverLetterBuilder: true,
      portfolioBuilder: false,
      multiFormatExport: "Paid for PDF/DOCX",
      linkedinImport: false,
      githubImport: false,
    },
    faqs: [
      {
        question: "Is Zety actually free to download a PDF resume?",
        answer:
          "No. You can write your resume for free, but downloading a formatted PDF or Word document requires payment. The only free download is a plain text (.txt) file. VeriWorkly gives you fully formatted PDF and Word downloads for free.",
      },
      {
        question: "What is Zety's $1.95 trial?",
        answer:
          "Zety offers an introductory 14-day trial for $1.95 so you can download your resume. If you do not cancel before the 14 days end, it auto-renews at $25.95 every 4 weeks. VeriWorkly requires no credit card to build or export.",
      },
      {
        question: "Can I use Zety without creating an account?",
        answer:
          "No, Zety requires an email account before you can save or download. VeriWorkly works instantly with no account needed.",
      },
      {
        question: "Does Zety have a personal portfolio builder?",
        answer:
          "No, Zety only produces resumes and cover letters. VeriWorkly includes a portfolio builder to publish an online website alongside your documents. Publishing opens at launch.",
      },
    ],
  },

  {
    id: "enhancv",
    name: "Enhancv",
    shortName: "Enhancv",
    initials: "EN",
    color: "#8B5CF6",
    website: "https://enhancv.com",
    checkedOn: "2026-12-21",
    sources: { pricing: "https://enhancv.com/pricing/" },
    metaDescription:
      "Enhancv's free plan adds its branding to exports; Pro is $39 a month. VeriWorkly: unwatermarked exports and ATS checks for free.",
    positioning:
      "Enhancv is a design-focused resume builder featuring modern layouts, personal branding sections, and real-time writing tips.",
    verdict:
      "Enhancv offers sleek designs and unique personality sections, but its seven-day free plan adds Enhancv branding to exports. The published Pro prices are $39 monthly, $69 for three months, or $99 for six months. VeriWorkly gives you modern typography, ATS checks, and clean unwatermarked exports without a monthly builder fee.",
    bestForCompetitor:
      "Creatives who want unconventional resume sections, job tailoring, and design controls and are willing to pay for Pro.",
    bestForVeriworkly:
      "Designers, developers, and professionals who want great typography and clean formatting with zero vendor watermarks and no subscription required for the core builder.",
    pricingSummary:
      "The free plan lasts seven days, includes all templates and design tools, caps a resume at 12 section items, and adds Enhancv branding. Pro is $39 monthly, $69 for three months, or $99 for six months.",
    pricingModel: "$39/month, $69/3 months, or $99/6 months",
    paidPlans: [
      "Pro Monthly: $39/month",
      "Pro Quarterly: $69 every 3 months ($23/month)",
      "Pro Semiannual: $99 every 6 months ($16.50/month)",
    ],
    standoutFeature:
      "Real-time writing auditor that flags passive voice, repetitive words, and missing numbers as you type.",
    knownLimitation:
      "The free plan lasts 7 days, caps a resume at 12 section items and adds Enhancv branding. Removing the branding takes Pro, from $39 a month.",
    whySwitch:
      "Enhancv adds its branding to free downloads. VeriWorkly never adds watermarks to your downloads, keeping your resume 100% clean and professional for free.",
    deepDive: [
      {
        title: "Watermark policy",
        competitorApproach: "Free-plan downloads include Enhancv branding.",
        veriworklyApproach:
          "Zero watermarks or branding on your documents, whether you use free tools or paid add-ons.",
        takeaway:
          "Your resume is about you, not an advertisement for the tool you used to make it.",
      },
      {
        title: "Subscription costs",
        competitorApproach: "Plans cost $39 monthly, $69 for three months, or $99 for six months.",
        veriworklyApproach:
          "Core builder is free forever, with no subscription required. AI uses credits, on sale at launch.",
        takeaway: "Save money during your job search while getting clean, professional results.",
      },
      {
        title: "ATS compatibility vs graphics",
        competitorApproach:
          "Visual widgets like pie charts and icons can sometimes confuse corporate ATS applicant parsers.",
        veriworklyApproach:
          "Clean typography-first layouts that look sharp for human recruiters and scan cleanly in ATS systems.",
        takeaway:
          "Great visual design in a layout that parsers read in order, so less of your text gets misread.",
      },
    ],
    matrix: {
      loginRequired: "Required to save or download (guest editing allowed)",
      localFirst: false,
      openSource: false,
      freePlan: "Free for 7 days; 12 section items; branding",
      documentLimit: "Not stated",
      freeExport: "Branding on free tier",
      watermarkFree: "Paid plans only",
      atsChecker: "Included (Writing tips)",
      coverLetterBuilder: true,
      portfolioBuilder: false,
      multiFormatExport: "PDF (Word not stated)",
      linkedinImport: false,
      githubImport: false,
    },
    faqs: [
      {
        question: "Can I download an Enhancv resume for free without a watermark?",
        answer:
          "No. Free-plan downloads include Enhancv branding. Removing it requires Pro, listed at $39 monthly, $69 for three months, or $99 for six months. VeriWorkly never puts watermarks or logos on your documents.",
      },
      {
        question: "Does Enhancv include an online portfolio builder?",
        answer:
          "No, Enhancv only makes resumes and cover letters. VeriWorkly includes a portfolio builder to publish a personal website on a veriworkly.com subdomain: the two core templates are free and carry a small badge, and the premium templates plus badge removal are paid. Publishing opens at launch.",
      },
      {
        question: "How much does Enhancv cost?",
        answer:
          "Pro is $39 a month, $69 for 3 months or $99 for 6 months (checked 21 Dec 2026). VeriWorkly gives you modern typography and ATS checks with no subscription required for the core builder.",
      },
      {
        question: "Can I use Enhancv without signing up?",
        answer:
          "You can start editing as a guest, but you need an account to save or download. VeriWorkly needs no account to edit or download.",
      },
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "21 Dec 2026" from an ISO date, read as UTC so the server's time zone cannot shift the day. */
export function formatCheckedOn(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);

  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** The oldest check across every competitor: the most a page about all of them may claim. */
export const OLDEST_CHECK = COMPETITORS.map((competitor) => competitor.checkedOn).sort()[0]!;

export function getCompetitor(id: string): Competitor | undefined {
  return COMPETITORS.find((competitor) => competitor.id.toLowerCase() === id.toLowerCase());
}
