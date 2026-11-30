# programmer-joke-20261130

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun · programmer-joke-20261130](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/GeMseN-Test/programmer-joke-20261130.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/GeMseN-Test/programmer-joke-20261130/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/GeMseN-Test/programmer-joke-20261130/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

One line of programmer comedy for make.fun's [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) bounty — a deploy that works first try is the most suspicious thing a programmer can see all week.

The joke (85 characters):

> The deploy worked first try, so I spent the rest of the day waiting for the rollback.

## Run it

```sh
node main.ts
```

The program is deterministic: it writes the same fixed joke to `/output/entry.txt` on every run (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when the grader sets it). No randomness, no network, no clock reads — two runs are byte-identical.

## Why this joke

A deploy that succeeds on the first try feels wrong to anyone who has shipped code: the relief never arrives, only the wait for the other shoe to drop. The setup sounds like good news, the last word — rollback — flips it into the punch, and nothing in the line can be cut without losing the joke.
