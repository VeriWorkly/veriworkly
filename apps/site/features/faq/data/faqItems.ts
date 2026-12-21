import { BLOG_GUIDES, type BlogGuide } from "@/config/blog-guides";
import {
  Code,
  Globe,
  Shield,
  FileText,
  Sparkles,
  HelpCircle,
  DollarSign,
  CheckCircle2,
} from "lucide-react";

import { engineSize } from "@/features/ats-engine/data/sizes";

export const categories = [
  { id: "all", name: "All Questions", icon: HelpCircle },
  { id: "general", name: "General & Privacy", icon: Shield },
  { id: "documents", name: "Resumes & Documents", icon: FileText },
  { id: "ats", name: "ATS Resume Checker", icon: CheckCircle2 },
  { id: "portfolios", name: "Web Portfolios", icon: Globe },
  { id: "ai", name: "AI & Writing Credits", icon: Sparkles },
  { id: "billing", name: "Pricing, Passes & Billing", icon: DollarSign },
  { id: "developer", name: "Imports, API & Open Source", icon: Code },
] as const;

export interface FaqItem {
  id: string;
  category: (typeof categories)[number]["id"];
  question: string;
  answer: string;
  /** A blog guide that goes deeper, linked under the answer. */
  readMore?: BlogGuide;
}

export const faqs: FaqItem[] = [
  {
    id: "is-it-really-free",
    category: "general",
    question: "Is VeriWorkly really free, or will I hit a surprise paywall at the end?",
    answer:
      "You will never be tricked into paying at the end. On the free tier, you can create 1 resume and 1 cover letter, customize your layouts, and download your clean PDF, Word, or Markdown files as many times as you want without entering a credit card or hitting a paywall.",
  },
  {
    id: "data-privacy-storage",
    category: "general",
    question: "Where is my resume and personal career data stored?",
    answer:
      "As a guest, your documents stay in your browser's local storage. Once you sign in, cloud sync is on by default and keeps a copy in our database; you can turn it off, or keep a single document local only. Publishing a web portfolio also stores its content with us. A few features send content to our servers to do their job: an ATS scan reads your resume in memory and does not keep it, AI actions send the text you choose to our AI provider, and GitHub or LinkedIn imports read the profile you point them at. Our Privacy Policy lists each one.",
  },
  {
    id: "account-requirement",
    category: "general",
    question: "Do I need to create an account to use VeriWorkly?",
    answer:
      "No. You can open the editor as a guest, create your resume and cover letter, and download your files right away without signing up. Guests and free accounts both keep one active document per type. An account adds cloud backups across devices, share links, a public portfolio and paid AI writing credits; a paid plan lifts the document cap.",
  },
  {
    id: "master-profile-concept",
    category: "general",
    question: "What is the Master Profile and how does it work?",
    answer:
      "The Master Profile is your personal career master file. You list all your past jobs, degrees, certifications, projects, and skills in one place. When you want to apply for a job, VeriWorkly creates a separate copy of that data for your new resume. You can edit and tailor that document as much as you like without changing your original master file.",
  },
  {
    id: "data-migration-transfer",
    category: "general",
    question: "How do I move my resume data to another computer?",
    answer:
      "You can download a backup JSON file from the editor settings and upload it to another computer or browser. If you prefer automatic sync, creating a free account backs up your data securely to the cloud so you can log in anywhere.",
  },
  {
    id: "analytics-tracking",
    category: "general",
    question: "Do you track visitors or sell user data?",
    answer:
      "No. We never sell personal data or track your activity across other websites. If you publish a public portfolio, our system counts basic page views and traffic sources anonymously so you can see how many people visited your link. We do not use third-party advertising cookies.",
  },
  {
    id: "mobile-support",
    category: "general",
    question: "Can I edit and download resumes on my phone or tablet?",
    answer:
      "Yes. The editor is fully mobile friendly. You can adjust bullet points, change templates, and download PDFs directly on your phone or tablet browser.",
  },

  {
    id: "resume-length",
    category: "documents",
    question: "How long should a resume be?",
    answer:
      "One page for students and early-career candidates, two pages for most people with several years of relevant experience. The best available experiment found recruiters preferred two-page resumes 2.3 to 1, more so for senior roles. Cut anything that does not earn its space; the page count matters less.",
    readMore: BLOG_GUIDES.resumeLength,
  },
  {
    id: "ats-friendly-templates",
    category: "documents",
    question: "Are your resume templates ATS-friendly?",
    answer:
      "Yes. Every template uses clear headings, standard system fonts, clean single-column reading hierarchy, and uncorrupted text streams. Standard applicant tracking systems can parse every section without jumbling your text or missing dates.",
  },
  {
    id: "watermarks-on-free-tier",
    category: "documents",
    question: "Do free PDF downloads have a watermark or logo?",
    answer:
      "No. Your exported PDF, Word, and Markdown files are 100% clean and professional. We never add VeriWorkly logos, watermarks, or promotional footer text to your documents.",
  },
  {
    id: "export-file-formats",
    category: "documents",
    question: "What file formats can I download?",
    answer:
      "You can export in PDF, Microsoft Word (DOCX), Markdown, HTML, plain text, and JSON backup format. Every export format is completely free.",
  },
  {
    id: "resume-customization-options",
    category: "documents",
    question: "How much can I customize the visual style of my resume?",
    answer:
      "You can adjust page margins, line spacing, font combinations, accent colors, and date formats. You can also reorder sections, hide sections you do not need, and watch changes update instantly in the live preview.",
  },
  {
    id: "custom-sections-support",
    category: "documents",
    question: "Can I add custom sections like Projects, Certifications, or Languages?",
    answer:
      "Yes. You can add as many custom sections as you want. Along with standard work experience and education, you can create sections for side projects, certifications, volunteer work, awards, publications, and languages.",
  },
  {
    id: "cover-letter-matching",
    category: "documents",
    question: "Can I create a matching cover letter for my resume?",
    answer:
      "Yes. You can build cover letters that automatically match your resume font, header style, and accent colors so your job application looks clean and consistent.",
  },
  {
    id: "password-protect-documents",
    category: "documents",
    question: "Can I password-protect shared links to my resume or cover letter?",
    answer:
      "Yes. If you share a live web link to your resume or cover letter, you can add a password so only recruiters or contacts with the password can open it.",
  },

  {
    id: "ats-checker-overview",
    category: "ats",
    question: "How does the free ATS Resume Checker work?",
    answer:
      "Paste your resume text or upload your document, and optionally paste a job description. The scanner evaluates your document against core ATS requirements, checking formatting safety, contact info placement, clear headings, active verbs, and keyword alignment.",
  },
  {
    id: "ats-two-scores-explained",
    category: "ats",
    question: "What is the difference between the Readiness Score and Job Match Score?",
    answer:
      "The Readiness Score checks whether a parser can read the document at all: formatting, section headings, contact placement, and evidence quality that apply to every job. The Job Match Score measures how closely your skills and experience match the specific job description you pasted. If you paste a job posting, you get both scores.",
  },
  {
    id: "ats-checker-limits",
    category: "ats",
    question: "How many free ATS scans do I get?",
    answer:
      "Free registered accounts get 2 full ATS scans every 24 hours. Visitors without an account get 1 scan every 48 hours. Accounts with AI credits (a credit pack, the 3-Day Sprint Pass or 7-Day Hunt Pass, the Job Hunter Bundle or AI Credits) get 300 scans a month; Creator Pro on its own keeps the free-account allowance. Uploading a file to extract its text draws on a separate, more generous allowance (3 for visitors, 6 for free accounts), so uploading a document never costs you a scan.",
  },
  {
    id: "ats-scan-privacy",
    category: "ats",
    question: "Do you save or train AI models on my scanned resume?",
    answer:
      "The free scan is processed in memory to generate your report and discarded when the response is sent. We do not store your document or its text, and we do not train models on it. If you run the optional AI analysis, that step sends your resume text to a model provider so it can write the explanation — the deterministic scan never leaves our servers.",
  },
  {
    id: "ats-improve-score",
    category: "ats",
    question: "How do I raise my Job Match Score?",
    answer:
      "Look at the missing keywords and skills identified in your report. Add the relevant tools, technologies, and responsibilities that you have real experience with into your work history and skills section.",
  },

  {
    id: "portfolio-builder-overview",
    category: "portfolios",
    question: "How does the personal portfolio website builder work?",
    answer:
      "The portfolio builder turns your career profile into a clean, mobile-friendly personal website. You choose a template, select which projects and work experience to show, and publish it on your own veriworkly.com subdomain. Publishing is not switched on yet — you can build and preview a portfolio today, and we will open publishing at launch.",
  },
  {
    id: "custom-subdomain-setup",
    category: "portfolios",
    question: "How do custom subdomains and HTTPS work?",
    answer:
      "You claim a clean web address like yourname.veriworkly.com, and we handle the hosting and the HTTPS certificate so the page is served securely without you configuring anything. Publishing opens at launch — you can build and preview a portfolio today.",
  },
  {
    id: "portfolio-free-preview",
    category: "portfolios",
    question: "Is portfolio website hosting free?",
    answer:
      "Yes, on the free tier you get the two core templates — Signal and Atelier — published on a veriworkly.com subdomain, and the page carries a small “Built with VeriWorkly” badge. Creator Pro, the Bundle, or a short-term pass unlock the two premium templates (Nimbus and Cipher), remove the badge, and add visitor analytics and SEO controls. Publishing opens at launch; until then you can build and preview.",
  },
  {
    id: "custom-apex-domains",
    category: "portfolios",
    question: "Can I connect my own custom domain like myname.com?",
    answer:
      "Right now, portfolios are hosted on clean veriworkly.com subdomains. Direct custom domain mapping (like yourname.com) is on our public roadmap and will be released in an upcoming update.",
  },
  {
    id: "media-hosting-limits",
    category: "portfolios",
    question: "Are there limits on images or project screenshots?",
    answer:
      "You can showcase as many projects as you need. Project screenshots and profile images are optimized on upload and served from edge storage. There is no separate bandwidth tier — image delivery works the same on every plan.",
  },
  {
    id: "portfolio-analytics-dashboard",
    category: "portfolios",
    question: "Can I see how many people visited my portfolio?",
    answer:
      "Creator Pro and pass holders get a private visitor dashboard showing total views and referral sources over time, with no tracking cookies and no attempt to identify individual visitors. It becomes available when publishing opens at launch.",
  },

  {
    id: "ai-no-hallucinations",
    category: "ai",
    question: "How does the AI tailor resumes without inventing fake experience?",
    answer:
      "Our AI assistant is strictly grounded in the facts from your Master Profile. It rephrases bullet points, improves sentence flow, and aligns your wording with target job requirements, but it will never invent fake companies, unearned degrees, or fabricated metrics.",
  },
  {
    id: "ai-credits-usage",
    category: "ai",
    question: "What actions consume AI credits?",
    answer:
      "Every AI feature draws on the same credits: writing, rewriting and tailoring in the editor, AI analysis in the ATS checker, converting or repairing a resume, the LinkedIn import, and the portfolio AI assistant. Each action shows its cost before it runs. Standard editing, typing, changing templates, and exporting files are always free and use zero credits.",
  },
  {
    id: "ai-credits-rollover",
    category: "ai",
    question: "Do subscription AI credits roll over?",
    answer:
      "Subscription plans, monthly and annual alike, grant 1,000 fresh AI credits every month; unused subscription credits expire at the end of the month and do not carry over. Annual plans grant them month by month, not 12,000 up front. One-time top-up packs are valid for 90 days from purchase, which is also what our Terms state.",
  },
  {
    id: "ai-models-used",
    category: "ai",
    question: "Which AI models power the assistant?",
    answer:
      "We reach frontier models through OpenRouter, a gateway that routes each request to a model provider on our behalf — so the specific model can change as better ones appear, without us rewriting the product. OpenRouter is the AI subprocessor named in our Privacy Policy. Whichever model serves your request is prompted to produce clear, natural, professional writing without generic corporate buzzwords, and our provider's terms say API data is not used for training, though we can't verify that ourselves.",
  },
  {
    id: "use-without-ai",
    category: "ai",
    question: "Can I use VeriWorkly completely without AI?",
    answer:
      "Yes. All templates, document editors, manual writing tools, and PDF exports work without using AI. You have total control over every single word in your document.",
  },

  {
    id: "flexible-passes-vs-subscriptions",
    category: "billing",
    question: "What are the 3-Day Sprint Pass and the 7-Day Hunt Pass?",
    answer:
      "The 3-Day Sprint Pass and the 7-Day Hunt Pass are one-time purchases for active job searches. You pay once for 3 days ($2.99) or 7 days ($5.99) to get Creator Pro portfolio features and AI writing credits. They expire automatically with zero recurring charges, so you never have to worry about forgetting to cancel a subscription.",
  },
  {
    id: "paid-plans-summary",
    category: "billing",
    question: "What paid plans and passes are available?",
    answer:
      "We offer the 3-Day Sprint Pass ($2.99 one-time) and 7-Day Hunt Pass ($5.99 one-time). For ongoing searches, we offer the Job Hunter Bundle ($14.99/month, or $143.88/year, which is $11.99/month, with 1,000 monthly AI credits), Creator Pro ($9.99/month, or $95.88/year, which is $7.99/month), and AI Credits ($5.99/month, or $59.88/year, which is $4.99/month). For AI on its own there are one-time credit packs: 250 credits for $2.99, 500 for $4.99 and 1,200 for $9.99, each valid for 90 days.",
  },
  {
    id: "payment-security",
    category: "billing",
    question: "How secure is the checkout process?",
    answer:
      "All payments are processed by Dodo Payments in compliance with strict PCI-DSS standards. We never see, store, or handle your credit card numbers.",
  },
  {
    id: "cancel-subscription",
    category: "billing",
    question: "How do I cancel my subscription?",
    answer:
      "Open the Billing page and use Manage Subscription, which takes you to our payment provider's portal where you can cancel immediately. You keep full access to your paid features until the end of the current billing period, and your card is not charged again. We do not put a retention flow or a phone call in your way.",
  },
  {
    id: "refund-policy",
    category: "billing",
    question: "What is your refund policy?",
    answer:
      "Because we offer affordable short-term passes to try everything with no commitment, we generally do not offer refunds once a paid period begins. If you run into a technical bug or an accidental double charge, reach out to our support team and we will fix it for you promptly.",
  },
  {
    id: "affiliate-ambassador-programs",
    category: "billing",
    question: "Do you have an affiliate or campus ambassador program?",
    answer:
      "Both are built and opening soon; each program page says when sign-ups open. The affiliate program pays 2% to 5% recurring commission on referred customers, paid out once your balance reaches $25. The Student Ambassador program starts with a founding cohort: applications are reviewed by hand, and the rewards (free access to paid features, not cash) will be published before anyone is asked to earn them.",
  },

  {
    id: "linkedin-profile-import",
    category: "developer",
    question: "How does LinkedIn profile import work?",
    answer:
      "Paste your LinkedIn profile text, or upload the PDF LinkedIn lets you export, and an AI call sorts your job titles, companies, dates, descriptions and skills into a new resume. You can also choose to replace your Master Profile with the result. Every LinkedIn import spends AI credits, and the importer shows the cost and your balance before you run it. Without a paid plan it can run once every 30 days.",
  },
  {
    id: "github-repository-import",
    category: "developer",
    question: "Can I import projects directly from GitHub?",
    answer:
      "Yes. Connect your GitHub account via OAuth to import your public repositories, repository descriptions, star counts, and primary coding languages directly into your resume or portfolio projects.",
  },
  {
    id: "developer-api-access",
    category: "developer",
    question: "Does VeriWorkly have a developer API?",
    answer:
      "Yes. You can create secure, hashed API keys in your dashboard to access your profile data, document outputs, or public roadmap programmatically. API requests are rate-limited and protected by secure authentication.",
  },
  {
    id: "open-source-license",
    category: "developer",
    question: "Is VeriWorkly open-source and how is it licensed?",
    answer:
      "Yes. The core document builder and web engines are open-source under the MIT License on GitHub. You can view the source code, review our roadmap, or self-host the application.",
  },
  {
    id: "ats-engine-what",
    category: "developer",
    question: "What is the VeriWorkly ATS Engine?",
    answer:
      "An open-source TypeScript library, MIT licensed, that reads a resume the way an applicant tracking system does, recovers the fields an ATS stores, scores it from 0 to 100 with a published rubric, and compares it with a job posting requirement by requirement. It is the engine behind the VeriWorkly ATS Checker, and it ships as an npm package, a command-line tool, a GitHub Action and an MCP server.",
  },
  {
    id: "ats-engine-no-ai-score",
    category: "developer",
    question: "Does the ATS Engine use AI to score resumes?",
    answer:
      "No. The score comes from 35 published rules, each with its weight, the evidence it found and a fix. The same resume, policy and date always give the same report, and every report names the engine version and a fingerprint of the policy that produced it. AI is an optional add-on with your own API key: it can explain a report, fill gaps in a parse, or convert a resume in a language with no pack. When it repairs or converts, the rules score what the model recovered, after anything that is not in the resume has been dropped. The hosted VeriWorkly ATS Checker uses no AI in its score.",
  },
  {
    id: "ats-engine-runtimes",
    category: "developer",
    question: "Where does the ATS Engine run?",
    answer: `The core makes no network calls, so it runs in the browser, at the edge (Cloudflare Workers, Vercel Edge) or in Node.js 22.12 and later. It is about ${engineSize(".", true)} gzipped. Reading PDF and DOCX files needs Node.js and three optional packages: pdf-parse, pdfjs-dist and mammoth.`,
  },
  {
    id: "ats-engine-vendors",
    category: "developer",
    question: "Does the ATS Engine simulate Workday, Greenhouse or Taleo?",
    answer:
      "No. Vendors do not publish their parsers, so a per-vendor simulation would be guesswork. The engine measures what every ATS depends on: readable text, recoverable fields and clear sections. It can add the notes a vendor documents for Greenhouse, Lever or Taleo as advice, each linked to its source, and that advice is never scored.",
  },
  {
    id: "ats-engine-screening",
    category: "developer",
    question: "Can I use the ATS Engine to rank or filter job applicants?",
    answer:
      "It is not built or validated for that. The engine is for candidates checking their own resume. Scoring applicants to screen them can bring legal duties, such as New York City's Local Law 144 and the EU AI Act, that a resume checker does not meet.",
  },
  {
    id: "ats-engine-languages",
    category: "developer",
    question: "Which languages can the ATS Engine read?",
    answer:
      "English, German, French, Hindi, Spanish and Portuguese, with region rules for the United States, the United Kingdom, Germany, France, India, Spain, Brazil, Portugal, Mexico, Argentina, Colombia and Chile. A resume in another language is named in the report (for example Italian), and the English-only writing rules are skipped instead of judging it on English words.",
  },
  {
    id: "report-bugs-suggest-features",
    category: "developer",
    question: "Where can I report bugs or suggest new features?",
    answer:
      "You can open an issue or start a discussion on our official GitHub repository. You can also visit our public roadmap page to see what features we are building and vote on upcoming items.",
  },
];
