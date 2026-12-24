import { LayoutTemplate } from "lucide-react";

import type { TemplateDetails } from "../data/template-details";
import type { TemplateSummary } from "@/templates/catalog/templates";

import { premiumBadge, templatesShell } from "../constants";
import { siteConfig } from "@/config/site";

const TemplateDetailHero = ({
  template,
  details,
}: {
  template: TemplateSummary;
  details: TemplateDetails;
}) => {
  return (
    <header
      className={`${templatesShell} grid gap-10 pt-20 pb-14 lg:grid-cols-[1fr_26rem] lg:items-end`}
    >
      <div>
        <p className="bg-accent inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white">
          <LayoutTemplate size={13} /> Live portfolio template
        </p>
        {template.isPremium ? (
          <p className={`${premiumBadge} ml-2`}>Included with Creator Pro</p>
        ) : null}

        <h1 className="mt-7 max-w-6xl text-[clamp(3.8rem,8vw,7.5rem)] leading-none font-bold tracking-tighter wrap-normal">
          {template.name} portfolio template for {template.audience.toLowerCase()}.
        </h1>
      </div>

      <div className="border-ink-2 border-t-2 pt-6">
        <p className="text-ink-2/62 text-sm leading-7">{details.positioning}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {template.strengths.map((strength) => (
            <span
              key={strength}
              className="border-ink-2/15 bg-panel rounded-full border px-3 py-1.5 text-xs font-bold"
            >
              {strength}
            </span>
          ))}
        </div>

        <p className="text-ink-2/62 mt-5 text-sm leading-7">
          The same profile also fills{" "}
          <a
            href={`${siteConfig.links.main}/templates`}
            className="text-ink font-bold underline underline-offset-4"
          >
            resume and cover letter templates
          </a>
          .
        </p>
      </div>
    </header>
  );
};

export default TemplateDetailHero;
