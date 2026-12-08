# captcha-one-liner

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/kerry2803/captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/kerry2803/captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

The funniest single line a CAPTCHA could say to a human proving they are not a robot.

> You typed your password perfectly on the first try. No human does that. Try again, but worse.

## Run it

```sh
node main.ts
```

Writes one line (93 characters, no trailing newline) to `/output/entry.txt`.

## How it was chosen

10 original candidates, pairwise mock-judge tournament with Gemini
(gemini-3.5-flash-lite, the real judge criteria from RULES.txt, king-of-the-hill,
9 matches, 18 calls). Winner C5 beat C2 7-0, then C6, C7, C8 and C9 6-0 each,
and C10 8-0. Full mock judge on the winner: VERDICT: SUBMIT.
Full candidates and results: see the builder report in the workspace, not in this repo.

---

<sub>Entered in the make.fun bounty "Funniest CAPTCHA One-Liner".</sub>
