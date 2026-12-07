import { mkdirSync, writeFileSync } from "node:fs";

// Roast: the 'fully autonomous' agent files 14 tickets a day and books a meeting to plan its roadmap.
const auto = "Our 'fully autonomous' agent files 14 tickets a day, asks what 'done' means,";
const plan = "and books a meeting to plan its own roadmap.";
const entry = [auto, plan].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
