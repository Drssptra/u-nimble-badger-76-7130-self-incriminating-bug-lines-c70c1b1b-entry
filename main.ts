import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BUG: App won't unsend the resignation I wrote as a joke, attached my CV to, and sent to prove a point";

// Self-incriminating bug line: the reporter is confessing, not complaining — keep it one tight line.
if (!line.startsWith("BUG: ") || line.trim() !== line || line.includes("\n") || line.length > 160) {
  throw new Error("entry must be one trimmed BUG: line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
