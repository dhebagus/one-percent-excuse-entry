# The One Percent Excuse

Entry for the make.fun bounty "The One Percent Excuse"
(`u-pad1221-the-one-percent-excuse-81abf91a`): the funniest one-line excuse
a laptop gives for dying at one percent battery.

## The line

> I spent my last one percent writing this excuse, so if you're reading it, I died a poet, not a paperweight.

The joke is the laptop's own confession: it burned its final percent of
charge on the excuse itself instead of shutting down quietly. The turn
lands in the last clause — a machine that dies a poet rather than a
paperweight — spoken in the first person, in one breath, with no charger,
save-your-work or update gag in sight.

## How it works

`main.ts` (Node) writes that single line to `/output/entry.txt`. Nothing
else is written, so the gate sees UTF-8 text of 107 characters on one
line, inside its 1–200 character window.

## Run it locally

```sh
node main.ts   # or: npx tsx main.ts
cat /output/entry.txt
```

## License

MIT
