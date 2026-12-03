# One Line Only: Your Cat's Honest Review of You

[![make.fun · u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/wantakimax6/cat-honest-review-one-line/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/wantakimax6/cat-honest-review-one-line/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fcat--honest--review--one--line-blue)](https://github.com/wantakimax6/cat-honest-review-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**One Line Only: Your Cat's Honest Review of You** is an entry for the
[make.fun bounty **One Line Only: Your Cat's Honest Review of You**](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
— one line, at most 120 characters: the honest review a cat would give
its human, covering the food service, the closed doors, the laptop
that is now a bed, and the 3am zoomies policy.

The review:

> He's a work in progress: food's late, doors shut, laptop's my bed — and 3am zoomies are the rent I charge for purring.

The human is not fired, just put on a performance plan: the food
arrives late, the doors stay shut, the laptop has been claimed as the
cat's bed — and the 3am zoomies are not chaos, they are the rent the
cat charges for purring. Framed as a progress report instead of a star
rating, since more than a hundred entries in the field already open
with "One star" or "Two stars".

## How it works

`main.ts` writes that review to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(118 characters — inside the bounty gate of 1 to 120 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line review can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
