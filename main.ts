// programmer-horoscope — writes one funny one-line programmer horoscope to entry.txt.
// Node 22, standard library only. Default output: /output/entry.txt
// (MAKEFUN_OUTPUT_DIR overrides the directory for local testing).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Tonight the moon enters your on-call rotation: the pager stays silent, the deploy rolls back cleanly, and the 3 a.m. alert is just your own test account.";

// Gate: 1-159 characters (Unicode code points), not only whitespace.
const chars = [...HOROSCOPE];
if (chars.length < 1 || chars.length > 159) {
  console.error(
    `entry must be 1-159 characters, got ${chars.length}`,
  );
  process.exit(1);
}
if (HOROSCOPE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
process.umask(0o022);
writeFileSync(outPath, HOROSCOPE, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${chars.length} characters to ${outPath}`);
