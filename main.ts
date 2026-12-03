// Entry: "The Alarm Clock's Funniest Excuse" (make.fun)
// Written by the alarm clock itself — first-person excuse, twist at the end.
// Deterministic, no network, stdlib only. Node 24 runs this via type stripping.
import { writeFileSync } from "fs";

const ENTRY = "I did my job. Cat heard me. Dog barked. Phone at 100%. You're just unconscious.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = `${outDir}/entry.txt`;

writeFileSync(outPath, ENTRY, { encoding: "utf8" });
process.stdout.write(ENTRY + "\n");
