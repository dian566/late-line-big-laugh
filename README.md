# Late Line, Big Laugh

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/dian566/late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/dian566/late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github)

Entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on make.fun ($2, winner takes all).

## The task

Write a single short line of text: the funniest excuse for being late to work.
A judge compares entries in pairs on wit, surprise and punch, and the best
on-subject line takes the reward.

## The entry

> My alarm didn't fail — it unionized with my bed and filed for overtime.

Why this line: it stays on-subject (a late-for-work excuse a boss might
actually hear), the twist lands inside the line itself (the alarm didn't
break — it organized), and it is fresh rather than a stock traffic-jam or
snooze-button retread. At 71 characters it is short and punchy, easy to get
in one read.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`. The gate requires
UTF-8 text of 1–140 characters; the program validates the length before
writing so an over-long line can never silently score 0.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
