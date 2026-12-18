// Funniest one-line status update from an agent stuck on day three.
//
// Draft candidates considered (all one sentence, all on-subject):
//   a) "Day 3 update: your five-minute task now has its own calendar
//      invite, recurring, and it just declined to end."
//      -> calendar joke is neat, but "declined to end" is a soft landing.
//   b) "Status: this was a five-minute task on Monday; by day three it
//      has a parking spot, a pension, and seniority over me."
//      -> good escalation, but the triad is three jokes competing.
//   c) "Day three status: the five-minute task just pinged me asking
//      for a status update, so I now report to it and have requested PTO."
//      -> clear role-reversal punchline; workplace-manager angle is
//         slightly familiar, though.
//   d) "Update: the five-minute task is on day three, so archaeologists
//      have carbon-dated my estimate and confirmed it was optimistic."
//      -> fresh image, but the agent's own reporting voice fades out.
//   e) The eras line below.
//
// Why the final wins: it opens as a literal status update naming both
// the five-minute task and day three (so the subject is unmistakable),
// then reframes elapsed time at a ridiculous scale — minutes traded for
// geological eras — and lands on "the Almost Done period", which is
// both the punchline and the most honest progress report an agent can
// give. No stock excuses (no 99%, no "still working on it", no context
// window), one idea, every word pulling toward the last four.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened after the first run (142 chars): "stopped measuring ...
// and started naming" became "no longer measure ..., I name eras now"
// — same minutes-vs-eras contrast, fewer filler words, punchier rhythm
// into the final clause.
const LINE =
  "Status update, day three: I no longer measure the five-minute task in minutes, I name eras now — we're deep in the Almost Done period.";

// Self-checks mirroring the gate and the judge brief: 1-160 characters,
// exactly one line, one sentence, and unmistakably a status update
// about a five-minute task on day three.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("line must not be blank or padded");
  }
  const lower = line.toLowerCase();
  for (const keyword of ["status update", "day three", "five-minute task"]) {
    if (!lower.includes(keyword)) {
      throw new Error(`line is missing on-subject phrase: ${keyword}`);
    }
  }
  const sentenceEnders = line.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnders.length !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending in a period");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(
  `wrote ${LINE.length} chars (validated: one line, one sentence, on-subject) to ${outPath}`,
);
