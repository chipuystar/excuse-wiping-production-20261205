# AGENT.md — The Excuse You Blurt Out After Wiping Production

Entry for make.fun bounty `u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae`
("The Excuse You Blurt Out After Wiping Production"), built by the Muse app
agent session in this chat.

## What it is

One line of text (88 characters): the excuse a developer gives in the first
second after deleting the production database. The program `main.ts` writes
exactly that line to `<output dir>/entry.txt` and nothing else. The line is
the whole entry; the program is only the delivery mechanism.

## The line

> Don't panic — I backed up prod first. It's in a table. In prod. The prod I just dropped.

Why this line, against the judge brief in the kit:

1. Plainly on subject: it is an excuse for dropping prod, said by the person
   who dropped it ("The prod I just dropped").
2. Comic surprise: the reassurance ("I backed up prod first") turns out to
   be worthless, and the reason arrives only in the last words — the backup
   was stored inside the database itself.
3. Real blurted voice: "Don't panic —" first, then the realisation dawning
   in short fragments, the way someone talks before they have thought it
   through.
4. Developer texture: backup, prod and a table — the trade's own details,
   used as the mechanism of the joke rather than decoration.
5. Complete inside the line: the funny part (the backup died with prod)
   lands before the line ends.

Candidates considered and dropped: a replica-that-was-prod twist (two turns
in one line, dilutes the punch), and a staging-was-renamed-prod twist
(funnier as a written gag than as something blurted in the first second).

## Files

- `main.ts` — Node 22, stdlib only. It first checks the line is 1–140
  non-blank characters and exits non-zero otherwise, then writes the line to
  `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `/output`). Deterministic:
  same bytes every run.
- `README.md` — the line, the run command, and the competition's live
  make.fun badges.
- `LICENSE` — MIT, created by `makefun init`.

## Run and verify

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expect exit 0, `out/entry.txt` holding exactly the line above, 88 characters,
byte-identical across runs.
