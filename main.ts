// One Instant Noodle Pack, One Genius Upgrade
// Writes a single plain-text sentence (max 180 chars) describing the one
// best real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl.

import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Crack an egg into the simmering broth and let it poach until the golden yolk spills, turning the soup silky, glossy, and restaurant-grade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log("chars:", entry.length);
