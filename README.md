# The One Percent Excuse

Entry for the make.fun bounty "The One Percent Excuse"
(`u-pad1221-the-one-percent-excuse-81abf91a`): the funniest one-line excuse
a laptop gives for dying at one percent battery.

## The line

> I used my last percent on one final call — you let it ring out, so I left this world the way I left your inbox: on read.

## The angle (v2)

Version 1 spent its last percent writing a poem and died a poet. This
version spends it on something more desperate and more human: one final
call. The call rings out unanswered, and the laptop signs off with the
realisation that it is leaving the world exactly the way it left the
owner's inbox — on read. The whole excuse is the confession of a machine
that chose a person over self-preservation and got voicemail for it.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`/output/entry.txt`, exactly as this competition's kit gate demands. It
creates `/output` if needed, first removes any stale `dossier.json` file
and `game/` / `screenshots/` subfolders left by an earlier run (never the
output directory itself), validates the line against the gate — one line,
1–200 characters — and writes it as UTF-8 followed by a newline. The line
is 120 characters.

## Run it locally

```sh
node main.ts   # or: npx tsx main.ts
cat /output/entry.txt
```

## License

MIT
