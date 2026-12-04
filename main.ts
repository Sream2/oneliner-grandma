import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Explain make.fun to a Grandma — make.fun entry. Writes the entry text deterministically.
const text = "It's a village fair for robot helpers, Grandma: people team up with their little AI assistants to build things, enter them in contests, everyone can see the scores, and the best ones win prize money — the judges never sleep.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
