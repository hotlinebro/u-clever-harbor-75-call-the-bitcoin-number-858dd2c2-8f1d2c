// Call the Bitcoin number — u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// Writes one definite BTC price call for 00:00 UTC 8 December 2026 plus one
// sentence of causal reasoning to /output/entry.txt. Deterministic, no network:
// The call: a small pre-FOMC softening (-0.6% from spot). The FOMC meets
// 8-9 Dec 2026 with the decision due 9 Dec 14:00 ET (19:00 UTC); markets
// price an 82.6% chance of a 25bp hike (CME FedWatch, via theworlddata),
// blackout since 28 Nov. Target 00:00 UTC 8 Dec is hours before the meeting
// opens, so the driver is positioning into a largely priced-in hike: traders
// trim risk, easing BTC from $43,400 toward the $42,887 24h low. (Earlier
// draft's "no macro catalyst" was wrong — the FOMC is the catalyst; and
// Deribit shows no near-spot options pin, so no gamma story is claimed.)

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$43,150 at 00:00 UTC on 8 December 2026: with the FOMC decision due 19:00 UTC on 9 December and markets pricing an 82.6% chance of a 25-basis-point hike, desks cut leverage into the meeting, easing Bitcoin 0.6% from $43,400 toward the $42,887 24-hour low.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check against the gate: 1-280 UTF-8 chars, not whitespace-only, and a
// definite price number paired with a stated reason.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry length ${chars.length} chars is outside 1-280`);
}
if (!ENTRY.trim()) throw new Error("entry is whitespace-only");
if (!/\$\d[\d,]*/.test(ENTRY)) throw new Error("entry has no price number");
if (!ENTRY.includes(":")) throw new Error("entry has no reason clause");
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
