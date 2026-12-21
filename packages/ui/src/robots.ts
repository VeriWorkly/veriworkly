/**
 * One robots.txt policy for every public app (site, blog, docs, portfolio).
 *
 * Owner decision (2026-12-21): allow search, user-triggered and training crawlers alike.
 * They are still named, so the policy is written down and survives a tighter "*" rule later.
 */
export const AI_CRAWLERS = [
  // Search: decide whether pages can be cited in ChatGPT search, Claude and Perplexity.
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  // User-triggered: a person asked for the page.
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
  // Training. Google-Extended does not affect Search or AI Overviews.
  "GPTBot",
  "ClaudeBot",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
] as const;

/**
 * The `rules` for an app's robots.ts. A crawler that matches a named group ignores the "*" group,
 * so the named group repeats the app's disallow list.
 */
export function robotsRules(disallow: string[] = []) {
  const rule = { allow: "/", ...(disallow.length > 0 && { disallow }) };

  return [
    { userAgent: "*", ...rule },
    { userAgent: [...AI_CRAWLERS], ...rule },
  ];
}
