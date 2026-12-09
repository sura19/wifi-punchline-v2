// Wi-Fi Password Punchline Sprint — entry program.
//
// Writes one single-line joke about Wi-Fi passwords to /output/entry.txt.
// The joke is written by hand, not generated: the password is a dead
// goldfish's name, so every guest has to speak it out loud to get online.
// No network, no randomness, no other runtime.
//
// The line is built from its two beats so the turn stays visible in the
// code: the setup names the password, the snap is the ritual it forces
// on guests. The gate check below mirrors the competition gate (1-140
// characters, not only white space) so a bad line fails here, loudly,
// instead of reaching the judge.

import { mkdirSync, writeFileSync } from "node:fs";

// Setup: what the password is. Snap: what saying it forces guests to do.
const SETUP = "Our Wi-Fi password is my dead goldfish's name";
const SNAP = "every guest has to say 'Bubbles' out loud just to check email.";

// One line, 110 characters. The em dash is the beat between setup and
// snap: the punchline turns on the password itself, the login guests
// must speak aloud.
const ENTRY = `${SETUP} \u2014 ${SNAP}`;

if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
