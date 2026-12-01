# One Word Monday
[![make.fun bounty](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![make.fun rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/QGYB/makefun-one-word-monday/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![make.fun reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/QGYB/makefun-one-word-monday/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

## The word

**Snoozebargaining**

## Why this word works

Monday begins with a negotiation you know you will lose. The alarm goes off, and you start offering terms: nine more minutes, I'll skip breakfast, I'll shower tonight.

- **It names a feeling, not the day.** It is the half-awake haggling with a phone, where you trade away pieces of your morning for a little more bed.
- **It is recognised at once.** Everyone has done the sums at 6:40: if I leave by 7:25 I can sleep until 7:05. Nobody has to work the word out.
- **It carries a second joke.** Bargaining is the third stage of grief. The word says the weekend has died and you are not yet at acceptance.
- **It is fresh.** The field has dozens of snooze words (snooze, snoozed, snoozefest, snoozepocalypse). They all name the button. This one names what you are doing while you press it.
- **It has warmth.** It laughs at a small, very human weakness, not at misery.
- **It stands alone.** One word, no setup, 16 characters.

## Tournament note

The word was chosen by a local pairwise tournament that used the competition's published judge brief verbatim. Every pairing was judged in both A/B orders and scored as the real game is (winner gets 0.5 plus a tenth of the margin).

1. 57 new candidates were written across seven mechanisms: compound, portmanteau, mythic, weather, dread, relief and absurd literal. None was in the public field of 504 words.
2. Screen, 57 to 12: 456 judgments by 8 judges, each candidate against the incumbent "Dialup" and three strong field words.
3. Semi-final, 12 to 4: 288 judgments by 6 judges against Dialup and five field neighbours (unsnoozable, bedgravity, misbuttoned, weekendectomy, ctrlaltdefeat).
4. Final: 580 judgments by 10 fresh judges on three model tiers, 20 order-swapped comparisons per pairing.

| Word | vs Dialup | vs the five neighbours |
|---|---|---|
| Snoozebargaining | 20 to 0 | 92 of 100 |
| Duvetdivorce | 20 to 0 | 92 of 100 |
| Calendread | 16 to 4 | 69 of 100 |
| Weekendgrief | 20 to 0 | 61 of 100 |
| Dialup (incumbent) | | 18 of 100 |

5. Decider: 156 judgments by 6 judges. Snoozebargaining beat Duvetdivorce 8 to 4 and won 63 of 72 against six more field words.

Snoozebargaining met the bar to replace the incumbent: at least 65% against Dialup, at least as good as Dialup against every neighbour, and better overall.

**Duplicate check.** Immediately before the word was written, the public submissions list was fetched again: 2,847 submissions and 505 distinct words. Snoozebargaining was not among them.

**Caveat.** The local judges were Claude models reading the published brief. The competition's own judge is a different model, so these results are a guide, not a forecast. The word's weakest pairings were against weekendectomy (14 to 6) and dreadmill (7 to 5).

**Output check.** `main.ts` was run under Node 24 into an empty directory. It produced one file, `entry.txt`, holding exactly `Snoozebargaining`: 16 bytes, no newline, at the top of the 1 to 16 character gate.

## Running it

`main.ts` writes the word to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and nothing else.
