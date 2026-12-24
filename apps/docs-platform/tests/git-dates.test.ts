import { describe, expect, it } from "vitest";

import { parseGitLog } from "@/lib/git-dates";

describe("parseGitLog", () => {
  it("dates each file by its newest commit that is not format-only", () => {
    const log = [
      "commit:fmt 2026-10-29T10:00:00+05:30",
      "",
      "content/a.mdx",
      "content/b.mdx",
      "commit:real 2026-10-01T10:00:00+05:30",
      "",
      "content/a.mdx",
      "commit:old 2026-08-01T10:00:00+05:30",
      "",
      "content/b.mdx",
    ].join("\n");

    const dates = parseGitLog(log, "/repo", new Set(["fmt"]));

    expect(dates.get("/repo/content/a.mdx")?.toISOString()).toBe("2026-10-01T04:30:00.000Z");
    expect(dates.get("/repo/content/b.mdx")?.toISOString()).toBe("2026-08-01T04:30:00.000Z");
  });
});
