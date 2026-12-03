# The Alarm Clock's Funniest Excuse

An alarm clock gaslights its owner in one line. Built for make.fun.

[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/arianda17/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/arianda17/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

## The entry

> I did my job. Cat heard me. Dog barked. Phone at 100%. You're just unconscious.

An alarm clock on the defensive: it did its job, the cat heard it, the dog barked, the phone was fully charged — so the only reason the owner didn't wake up is that the owner is unconscious. A gaslighting excuse in 79 characters.

## How main.ts works

`main.ts` is a TypeScript file with zero dependencies beyond Node's built-in `fs` module. It holds the entry as a constant string, writes it to `${MAKEFUN_OUTPUT_DIR || '/output'}/entry.txt` in UTF-8, and prints it to stdout. Deterministic: same output every run, no network calls. Run with `node --experimental-strip-types main.ts`.