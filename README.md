# Green Tests, Nothing Works: The Excuse Contest

[![make.fun](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/neverloss682-design/green-tests-excuse-20261126/rank.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/neverloss682-design/green-tests-excuse-20261126/reward.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

An entry for the [Green Tests, Nothing Works: The Excuse Contest](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc) bounty on [make.fun](https://make.fun): the funniest excuse for green tests while nothing works, in 140 characters or fewer.

## The entry

> All 214 tests green. Nothing works. The suite only checks that the app starts, prints 'hello', and ignores the database being on fire.

Reversal: all 214 tests are green, yet nothing works — because the suite only checks the app starts, prints hello, and ignores the database being on fire. One concrete detail (214 tests). 134 characters, within the 1–140 gate.

## Run

```sh
node main.ts
```

Writes the single-line excuse to `/output/entry.txt` (override with `MAKEFUN_OUTPUT_DIR`). Node 22 stdlib only, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
