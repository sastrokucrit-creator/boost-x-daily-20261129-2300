// boost-x-daily-20261129-2300 — entry program.
// Job: carry POSTS.json from this repository into the grader's output
// directory, byte for byte. Nothing this program writes is scored; the
// house reads POSTS.json from the repository and the posts themselves
// from X, then writes its own counts to /output/posts.counts.json.
// Standard library only. No network. Deterministic: the same input
// always produces the same output bytes, so two runs are identical.
// Grader contract (from the kit's RULES.txt): this program runs twice
// and must finish with exit code 0 each time, writing the same bytes
// both times. It must never delete the output directory itself — the
// grader bind-mounts /output, and removing the mount point fails the
// run (EBUSY). It only creates the directory if missing and writes
// one file into it. If POSTS.json is absent, fail loudly instead of
// silently writing nothing: a missing post list is a broken entry.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const postsPath = join(repoRoot, "POSTS.json");
if (!existsSync(postsPath)) {
  throw new Error(`POSTS.json not found at ${postsPath}`);
}
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
