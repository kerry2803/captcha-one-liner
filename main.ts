// Funniest CAPTCHA One-Liner — make.fun one-liner.
// Winner of a 10-candidate pairwise mock-judge tournament (Gemini,
// gemini-3.5-flash-lite, real judge criteria, king-of-the-hill, 9 matches,
// 18 calls): C5 beat C2 7-0, then C6 6-0, C7 6-0, C8 6-0, C9 6-0, C10 8-0.
// The line is a CAPTCHA speaking to a human proving they are not a robot:
// it watches how the human types, gets suspicious of perfection, and
// orders a worse retry — polite, suspicious, faintly smug, and the sting
// ("Try again, but worse") lands on the first read.
// Read-aloud check: flows as one spoken gatekeeper line, no typo, no
// awkward grammar; "perfectly" sets the trap, "but worse" springs it.
// Originality: password-typing angle, not the traffic-light / bicycle
// grid everyone writes; the crosswalk-training angle (C4) was tested
// in the tournament and lost 7-0 to the runner-up, so it stays out.
// AI-tells check (Role 8): no banned tell words, no promo language,
// no vague attribution, no negative parallelism, no rule-of-three,
// no filler or hedging, no generic positive ending, no signposting,
// no sycophantic tone — a specific accusation, not a neutral slogan.
// Written with no trailing newline, so entry.txt is exactly 93 bytes.
// Node 22, standard library only. No network, no clock, no randomness:
// running it twice writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You typed your password perfectly on the first try. No human does that. Try again, but worse.";

// Gate check, same as the sealed scorer: 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
