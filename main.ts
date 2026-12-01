// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// One first-person line from the machine: it was put on delicate, then
// handed muddy hiking boots. The laugh is the machine's wounded trust:
// a washer that remembers every cycle and now trusts no one.

const ENTRY =
  "You put me on delicate, then threw in your muddy hiking boots — I have trust issues now.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
