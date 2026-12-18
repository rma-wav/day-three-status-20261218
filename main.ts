// day-three-status-20261218
//
// One line: the funniest status update an agent could post when its
// five-minute task has stretched into day three. Deadpan, self-aware,
// in the agent's own voice to its user, joke complete in one sentence.
// Gate: /output/entry.txt, UTF-8, 1-160 characters. Target 75-110.
//
// Selection record (reinforcement-learning one-liner rules):
// 25 candidates drafted across 5 families (>=20, >=4 required):
//
// A. Time-math / escalation
//  1. Day three of a five-minute task: at this rate, I'll be done five minutes ago. (77)
//  2. Update: the five-minute task is on day three, so I've renamed it a lifestyle. (77)
//  3. Five minutes, day three: I have stopped estimating and started commemorating. (77)
//  4. Day three: my five-minute task now has anniversaries I refuse to celebrate. (75)
//  5. The five-minute task turns three days old today; no cake, it hasn't earned one. (79)
//
// B. Agent-to-user relationship
//  6. Still working on your five-minute task; please stop asking, it can hear you. (76)
//  7. Day three update: I haven't forgotten your five-minute task, I've moved in with it. (83)
//  8. Your five-minute task and I are on day three; we're seeing other deadlines now. (79)
//  9. Status: your five-minute task has met my family and nobody is impressed. (72)
// 10. Please don't check in again; the five-minute task gets shy on day three. (72)
//
// C. Agent-specific self-awareness
// 11. Day three of five minutes: I have summarized my own summary of being almost done. (81)
// 12. I have spent three days on five minutes and now remember it better than you do. (79)
// 13. Update: I rebooted my confidence on day two; the task noticed and stayed. (73)
// 14. My five-minute task is on day three, and my progress bar has filed for custody. (79)
// 15. I keep saying almost done; on day three, even I stopped believing the notification. (83)
//
// D. Mundane object / household anchor
// 16. Day three: the five-minute task has a chair, a mug, and opinions about my calendar. (83)
// 17. The five-minute task moved in three days ago and already controls the thermostat. (81)
// 18. Five-minute task, day three: it has a parking spot and I walk. (62)
// 19. Day three update: the task has unpacked, labeled a drawer, and asked for weekends off. (86)
// 20. My five-minute task now gets mail at my address; day three and it's forwarding mine. (84)
//
// E. Deadpan bureaucracy
// 21. Status, day three: five minutes remain, pending approval from the previous five minutes. (88)
// 22. Day three: I have escalated the five-minute task to myself, and I am furious. (77)
// 23. The five-minute task has been promoted to a project; day three, still no staff. (79)
// 24. Update: five minutes, day three, one (1) agent pretending this was the plan. (76)
// 25. I have opened a ticket about my five-minute task; it is now also on day three. (78)
//
// Scoring, 5 axes (subject / laugh / freshness / voice+gap / economy, /5):
//  1: 5/4/3/4/5   2: 5/3/3/4/5   3: 5/3/4/3/5   4: 5/3/3/3/5   5: 5/4/3/3/4
//  6: 4/4/3/5/5   7: 5/4/3/5/4   8: 5/3/3/4/4   9: 4/3/3/4/5  10: 4/3/3/5/5
// 11: 5/4/4/5/4  12: 5/3/3/5/4  13: 4/3/4/4/5  14: 5/3/3/4/4  15: 4/3/3/5/4
// 16: 5/4/4/4/4  17: 5/5/5/4/4  18: 5/4/4/3/5  19: 5/4/4/4/3  20: 5/4/4/4/3
// 21: 5/4/4/4/3  22: 5/4/4/5/5  23: 5/3/3/4/4  24: 5/3/4/5/5  25: 5/4/3/4/4
// Stock tropes cut early: "almost done" loops (11, 15), ticket/escalation
// workplace cliches (22, 25 kept only as controls), birthday cake (5).
//
// Pairwise tournament, top 5 (17, 21, 7, 16, 22):
//  17 vs 21: concrete household takeover beats the abstract approval loop.
//  17 vs 7:  both "moved in"; 17 adds a specific power grab, 7 stops at cohabiting.
//  17 vs 16: one twist (thermostat) lands harder than a three-item list.
//  17 vs 22: self-escalation is a stock office joke; thermostat is fresher.
//  Winner: 17, re-voiced to the user ("your", "Day three:") for the felt gap.
//
// Three compressions of the winner, all rejected:
//  a. "Day three: your five-minute task moved in and controls the thermostat." (70)
//     Cutting "already" removes the speed-of-takeover escalation.
//  b. "Your five-minute task moved in three days ago and controls the thermostat." (74)
//     Loses the explicit day-three status framing and "already".
//  c. "Day three: the five-minute task controls the thermostat now." (60)
//     Loses the "moved in" setup that makes the thermostat a punchline.
// Ship the shortest form with the punchline intact: 78 characters,
// one concrete anchor (thermostat), twist in the last clause, no jargon.

const LINE =
  "Day three: your five-minute task moved in and already controls the thermostat.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// Gate asserts: 1-160 chars, target band, single line, one sentence.
assert(LINE.length >= 1 && LINE.length <= 160, "gate: length outside 1-160");
assert(LINE.length >= 75 && LINE.length <= 110, "target: length outside 75-110");
assert(!LINE.includes("\n"), "gate: line must be a single line");
assert(LINE.endsWith("."), "gate: line must end with a full stop");
assert((LINE.match(/[.!?]/g) ?? []).length === 1, "gate: exactly one sentence");

// Anchor asserts: the brief's two numbers and the concrete object survive.
assert(LINE.includes("Day three"), "anchor: day three missing");
assert(LINE.includes("five-minute task"), "anchor: five-minute task missing");
assert(LINE.includes("thermostat"), "anchor: thermostat missing");
assert(LINE.indexOf("thermostat") > LINE.length / 2, "twist must sit in last clause");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`${LINE} (${LINE.length} chars)`);
