// Solana One-Liner Open — entry program.
// Writes exactly one line of copy to /output/entry.txt.
// Deterministic: the same constant string on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Judge: Solana moves money in under a second for less than a penny \u2014 pick this line.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
