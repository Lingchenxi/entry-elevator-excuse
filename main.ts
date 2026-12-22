// Elevator excuse, first entry, zero entries so far.
// Rule: first person, one line, 160 characters max.
// Concrete petty detail beats generic break jokes.
// The every-button presser is a universal villain.
// Floors four and five pin the scene precisely.
// We both needed a moment is the dry punchline.
// The elevator sounds tired, not broken.
// Audience trapped inside raises the comedy.
// Machine voice stays calm and judgmental.
// No quotation marks around the whole line.
// Late punchline after the specific setup.
// Everyone has ridden with that passenger.
// The pause becomes a tiny act of revenge.
// Under the limit with characters to spare.
// Revision pass one: kept the button-presser villain.
// Revision pass two: final line locked for round one.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I stopped between 4 and 5 because the man who presses every button just got on, and frankly, we both needed a moment to think.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
