// Cat Hotel Review: One Line, No Mercy — make.fun entry
// Writes a single line (at most 159 characters) to /output/entry.txt.
// The line is the funniest one-line hotel review a cat would leave
// for its human, rating the food, the bed, the staff and the service.

import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The staff snores like a broken radiator, eats half my salmon, and hogs my heated bed. Four stars. Generous.";

// Guard the gate: one line, 1 to 159 characters, never only whitespace,
// and no leading or trailing whitespace padding the count.
if (
  review.length < 1 ||
  review.length > 159 ||
  review.includes("\n") ||
  review.trim().length === 0 ||
  review !== review.trim()
) {
  throw new Error(
    `review is ${review.length} chars; must be one line of 1-159 chars`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
