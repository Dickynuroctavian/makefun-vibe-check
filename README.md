# Vibe Check

[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/dickynuroctavian/makefun-vibe-check/rank.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/dickynuroctavian/makefun-vibe-check/reward.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

Entry for the [make.fun](https://make.fun) bounty
**"Vibe Check"**
([competition page](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)).

## The brief

One line of 1 to 199 characters naming the vibe the author's own codebase gives off: funny, specific, no padding.

## The line

> My codebase gives off 'abandoned mall food court at midnight' energy: half the shops are closed, the fountain still runs, and the pretzel stand has no owner, only a TODO from 2019.

(180 characters; limit 199.)

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
checks the gate limit itself before writing, so a local run surfaces
problems before submit.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
