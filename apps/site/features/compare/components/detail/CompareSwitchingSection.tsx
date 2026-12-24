import { PageSection, TYPE } from "@/components/marketing/PageLayout";

import { type Competitor } from "../../types";

interface CompareSwitchingSectionProps {
  competitor: Competitor;
}

/** How to move from the competitor, naming only import paths VeriWorkly really has (CP-10). */
export const CompareSwitchingSection = ({ competitor }: CompareSwitchingSectionProps) => {
  const { freeExport } = competitor.matrix;
  const freeDownload =
    typeof freeExport === "string"
      ? freeExport
      : freeExport
        ? "Free downloads"
        : "No free download";

  const steps = [
    {
      title: `Take your text out of ${competitor.name}`,
      body: `${competitor.name}'s free plan: ${freeDownload}. Download what your plan allows, or copy the text straight from its editor.`,
    },
    {
      title: "Fill your Master Profile",
      body: "Paste or type it in, section by section. GitHub import is free once a day; LinkedIn import (a profile PDF or pasted text) is AI-parsed and needs AI credits, on sale at launch. A PDF or Word resume from another builder becomes an editable VeriWorkly resume through AI conversion in the ATS checker, which also needs AI credits.",
    },
    {
      title: "Tailor, check and export",
      body: "Pick a template, run the job-description ATS check, and export as PDF, Word, Markdown, HTML, plain text or JSON, free and with no watermark.",
    },
  ];

  return (
    <PageSection
      id="switching"
      title={`Switching from ${competitor.name}.`}
      lede="Three steps, and no account needed to start."
    >
      <ol className="grid gap-6 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="bg-card reveal rounded-3xl p-7 lg:p-8">
            <p className="text-accent text-sm font-semibold">Step {index + 1}</p>
            <h3 className={`mt-2 ${TYPE.title}`}>{step.title}</h3>
            <p className="text-muted mt-3 text-base leading-7 text-pretty">{step.body}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  );
};

export default CompareSwitchingSection;
