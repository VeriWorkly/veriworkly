import type { Metadata } from "next";
import type { ReactNode } from "react";

import nextDynamic from "next/dynamic";

import { siteConfig } from "@/config/site";
import { jsonLdScriptProps } from "@/utils/json-ld";

import { faqs } from "@/features/landing/faq/data/faqItems";

import DocumentPortfolioSwitcher, {
  type DocumentPreviewTabId,
} from "@/features/landing/document-switcher/DocumentPortfolioSwitcher";

import PremiumFAQ from "@/features/landing/faq/PremiumFAQ";
import { HeroHeader } from "@/features/landing/hero/HeroHeader";
import GaplessBento from "@/features/landing/bento/GaplessBento";
import BrandTrust from "@/features/landing/brand-trust/BrandTrust";
import PrivacyWhyUs from "@/features/landing/privacy/PrivacyWhyUs";
import InteractiveCTA from "@/features/marketing/cta/InteractiveCTA";
import ComparisonMatrix from "@/features/landing/comparison/ComparisonMatrix";
import MetricsProofBar from "@/features/landing/metrics-proof/MetricsProofBar";
import ResumePreview from "@/features/landing/document-switcher/ResumePreview";
import TemplateShowcase from "@/features/landing/template-showcase/TemplateShowcase";
import PortfolioPreview from "@/features/landing/document-switcher/PortfolioPreview";
import CoverLetterPreview from "@/features/landing/document-switcher/CoverLetterPreview";
import { MotionIsland } from "@/providers/motion-island";
import { BelowFold } from "@/components/marketing/BelowFold";

const InteractiveProcess = nextDynamic(
  () => import("@/features/landing/process/InteractiveProcess"),
);

const documentPreviews: Record<DocumentPreviewTabId, ReactNode> = {
  resume: <ResumePreview />,
  "cover-letter": <CoverLetterPreview />,
  portfolio: <PortfolioPreview />,
};

const pageUrl = siteConfig.url;
const pageOgImage = `${siteConfig.url}/og/landing-page-og.png`;

export const revalidate = false;
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Free AI Resume, Cover Letter & Portfolio Maker | ${siteConfig.shortName}`,
  description:
    "Build ATS-friendly resumes, cover letters and web portfolios, free and with no login. Local-first and open-core. Portfolio publishing opens at launch.",

  openGraph: {
    title: `Free AI Resumes, Cover Letters & Web Portfolios | ${siteConfig.shortName}`,
    description:
      "Create professional resumes, cover letters, and web portfolios in minutes with VeriWorkly's privacy-first AI tools. Free, open-core, and no signup required. Customize professional templates, sync dynamic sections with AI tailoring, and export in six formats.",
    url: pageUrl,
    siteName: siteConfig.shortName,
    type: "website",
    images: [
      {
        url: pageOgImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.shortName} Resume, Cover Letter & Web Portfolio Platform`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `Free AI Resumes, Cover Letters & Web Portfolios | ${siteConfig.shortName}`,
    description:
      "Build ATS-friendly resumes, cover letters, and custom web portfolios instantly with private AI assistance. No signup required. Open-core and privacy-first.",
    images: [pageOgImage],
  },

  alternates: {
    canonical: pageUrl,
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Build an ATS Resume & Web Portfolio with VeriWorkly",
  description:
    "Build a professional, ATS-friendly resume in 3 steps, without signing up. These are the same 3 steps shown on the page.",

  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Import or write your Master Profile",
      text: "Open the VeriWorkly Studio at app.veriworkly.com (no account needed) and write your career history, or upload an existing resume or LinkedIn PDF, into one private, editable Master Profile.",
      url: siteConfig.links.app,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Target the job description",
      text: "Paste the role you want. The AI pulls relevant accomplishments from your Master Profile and formats bullet points with impact metrics.",
      url: `${siteConfig.url}/how-it-works`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Export and apply",
      text: "Download an ATS-ready PDF, or any of six formats, all free and unwatermarked. Portfolio publishing on your own subdomain opens at launch.",
      url: `${siteConfig.url}/templates`,
    },
  ],
  totalTime: "PT5M",

  estimatedCost: {
    "@type": "MonetaryAmount",
    currency: "USD",
    value: "0",
  },
};

const Home = () => {
  return (
    <MotionIsland>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScriptProps(faqPageSchema)}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(howToSchema)} />

      <HeroHeader />
      <BrandTrust />
      <MetricsProofBar />
      <BelowFold>
        <GaplessBento />
      </BelowFold>
      <BelowFold>
        <TemplateShowcase />
      </BelowFold>
      <BelowFold>
        <InteractiveProcess />
      </BelowFold>
      <BelowFold>
        <DocumentPortfolioSwitcher previews={documentPreviews} />
      </BelowFold>
      <BelowFold>
        <PrivacyWhyUs />
      </BelowFold>
      <BelowFold>
        <ComparisonMatrix />
      </BelowFold>
      <BelowFold>
        <PremiumFAQ />
      </BelowFold>
      <BelowFold>
        <InteractiveCTA />
      </BelowFold>
    </MotionIsland>
  );
};

export default Home;
