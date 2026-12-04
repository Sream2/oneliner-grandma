/**
 * Entry for "Explain make.fun to a Grandma".
 * Emits the explanation into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const explanation = [
  "It's a village fair for robot helpers, Grandma:",
  "people team up with their little AI assistants to build things,",
  "enter them in contests, everyone can see the scores,",
  "and the best ones win prize money — the judges never sleep.",
].join(" ");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${explanation}\n`, "utf8");
process.stdout.write(`entry.txt written (${explanation.length} characters)\n`);
