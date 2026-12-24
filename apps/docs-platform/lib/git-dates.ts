import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

/**
 * Commits that only reformatted content (prettier, CI fixes). A page's date is the last commit
 * that changed what it says, so these are skipped; a bulk date teaches search engines to ignore
 * lastmod (audit T-11, S-4). Add a commit here when it touches content without changing it.
 */
export const FORMAT_ONLY_COMMITS = new Set([
  "eab62693f82b0fd7a233020693628e95f0b41f76", // fix/Linting and formating error
  "3ac20645fc7609990c75292e7389a0f4b43f2c6c", // prettier rewrap of the API reference pages
  "e3859be2634f7b16d7ee696abce3b83b64df9fda", // fix(ci): table column widths only
]);

/** Newest date per file from `git log --format=commit:%H %aI --name-only`, skipping `ignored`. */
export function parseGitLog(stdout: string, root: string, ignored: Set<string>) {
  const dates = new Map<string, Date>();
  let date: Date | undefined;

  for (const line of stdout.split("\n")) {
    if (line.startsWith("commit:")) {
      const [hash, iso] = line.slice(7).split(" ");
      const parsed = new Date(iso);
      date = ignored.has(hash) || isNaN(parsed.getTime()) ? undefined : parsed;
    } else if (line && date) {
      const file = path.join(root, line);
      if (!dates.has(file)) dates.set(file, date);
    }
  }

  return dates;
}

let cache: Promise<Map<string, Date>> | undefined;

async function contentDates() {
  try {
    const git = (...args: string[]) => run("git", args, { maxBuffer: 64 * 1024 * 1024 });
    const root = (await git("rev-parse", "--show-toplevel")).stdout.trim();
    const log = await git(
      "-c",
      "core.quotepath=off",
      "log",
      "--format=commit:%H %aI",
      "--name-only",
      "--",
      path.resolve("content"),
    );
    return parseGitLog(log.stdout, root, FORMAT_ONLY_COMMITS);
  } catch {
    return new Map<string, Date>(); // no git (a tarball build): pages go without lastmod
  }
}

/** For fumadocs-mdx's lastModified plugin: the git date of the last real edit to a page. */
export async function lastEdited(filePath: string) {
  cache ??= contentDates();
  return (await cache).get(path.resolve(filePath));
}
