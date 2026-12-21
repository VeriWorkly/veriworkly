type PostFaqProps = {
  items: { question: string; answer: string }[];
};

/**
 * Renders frontmatter FAQ pairs. The same items are emitted as FAQPage JSON-LD,
 * so the visible answer and the structured answer never drift apart.
 *
 * Native <details>, not an accordion component: closed panels must still be in the
 * HTML, or crawlers that read text see the questions without their answers.
 */
export default function PostFaq({ items }: PostFaqProps) {
  if (items.length === 0) return null;

  return (
    <section className="mt-16 space-y-6">
      <h2 className="text-foreground text-2xl font-bold tracking-tight md:text-3xl">
        Frequently asked questions
      </h2>

      <div className="divide-border border-border bg-card divide-y overflow-hidden rounded-2xl border">
        {items.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="text-foreground hover:bg-muted/40 focus-visible:ring-accent flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="text-muted shrink-0 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-muted px-5 pb-5 leading-7">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
