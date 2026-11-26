import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Dear production database: I'm sorry I dropped you. It wasn't you, it was my WHERE clause — or rather, the lack of one.";

// Self-check: the sealed gate wants 1-200 chars, one line, not only whitespace.
if (LINE.length === 0 || LINE.length > 200 || LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(`line must be 1-200 chars, single line (got ${LINE.length})`);
}

// Thematic guard: an apology to a database must name the database and the
// classic sin — a missing WHERE clause.
if (!LINE.includes("database") || !LINE.includes("WHERE")) {
  throw new Error("apology must name the database and the missing WHERE clause");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
