import { describe, expect, it } from "vitest";

import { AI_CRAWLERS, robotsRules } from "../src/robots";

describe("robotsRules", () => {
  it("repeats the disallow list in the named group, which ignores the * group", () => {
    const [all, named] = robotsRules(["/api/"]);

    expect(all).toEqual({ userAgent: "*", allow: "/", disallow: ["/api/"] });
    expect(named).toEqual({ userAgent: [...AI_CRAWLERS], allow: "/", disallow: ["/api/"] });
  });

  it("names search, user-triggered and training crawlers, and blocks none of them", () => {
    for (const bot of ["OAI-SearchBot", "Claude-User", "GPTBot", "ClaudeBot", "Google-Extended"])
      expect(AI_CRAWLERS).toContain(bot);

    expect(robotsRules()[1]).not.toHaveProperty("disallow");
  });
});
