import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your Honor, I flipped to the cool side at 6:58, and no alarm alive could compete with that.";

if (line.length < 1 || line.length > 160 || line.trim() === "") {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

// Second revision: exactly one sentence — a single terminal period, no others.
const periods = (line.match(/\./g) ?? []).length;
if (periods !== 1 || !line.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence, got ${periods} periods`);
}

// Revision: create /output if the runner has not, instead of assuming it exists.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
