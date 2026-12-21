import { Check } from "lucide-react";

const seoTopics = [
  {
    title: "Portfolio website builder for developers",
    copy: "Show projects, systems, technical decisions, links, and credibility in a site that reads faster than a resume.",
  },

  {
    title: "Online portfolio for designers and builders",
    copy: "Turn services, case studies, testimonials, screenshots, and experiments into a polished public profile.",
  },

  {
    title: "Professional portfolio with SEO controls",
    copy: "Pick your public address and template for free. Creator Pro adds control of the page title and social description.",
  },
];

const proofPoints = [
  { id: "content", text: "Fill profile content once" },
  { id: "templates", text: "Switch visual templates anytime" },
  { id: "subdomain", text: "Free VeriWorkly subdomain (publishing opens at launch)" },
  { id: "seo", text: "SEO title and description with Creator Pro" },
  { id: "previews", text: "Preview real templates before choosing" },
  { id: "drafts", text: "Keep private drafts while editing" },
];

const SeoSection = () => {
  return (
    <section className="mx-auto grid w-[min(1360px,calc(100%-48px))] gap-12 py-32 max-sm:w-[min(calc(100%-30px),1360px)] md:py-44 lg:grid-cols-[0.82fr_1.18fr]">
      <div data-reveal className="lg:sticky lg:top-30 lg:self-start">
        <p className="mb-5 text-[0.72rem] font-medium tracking-[0.16em] uppercase">
          Built for search and humans
        </p>

        <h2 className="max-w-4xl text-[clamp(3.4rem,7vw,7rem)] leading-none tracking-tighter wrap-normal">
          More than a pretty portfolio page.
        </h2>

        <p className="text-ink-2/60 mt-10 max-w-md text-sm leading-5">
          VeriWorkly Portfolio gives your work a public home with enough structure for search
          engines and enough personality for real people.
        </p>
      </div>

      <div className="grid gap-4">
        {seoTopics.map((topic, index) => (
          <article
            data-reveal
            key={topic.title}
            className="border-ink-2/15 bg-panel/72 rounded-4xl border p-7 shadow-[10px_12px_0_rgba(37,99,235,0.08)]"
          >
            <span className="text-accent text-xs font-medium" aria-hidden="true">
              0{index + 1}
            </span>

            <h3 className="mt-4 text-[clamp(2rem,4vw,4rem)] leading-[0.92] font-medium tracking-[-0.07em]">
              {topic.title}
            </h3>

            <p className="text-ink-2/62 mt-5 max-w-2xl text-sm leading-7">{topic.copy}</p>
          </article>
        ))}

        <div className="grid gap-3 sm:grid-cols-2" data-reveal>
          {proofPoints.map((point) => (
            <div
              key={point.id}
              className="border-ink-2/12 bg-ink-2 text-paper flex items-center gap-3 rounded-2xl border px-4 py-4 text-sm font-medium"
            >
              <Check className="size-4 text-[#93c5fd] dark:text-[#2563eb]" aria-hidden="true" />
              {point.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeoSection;
