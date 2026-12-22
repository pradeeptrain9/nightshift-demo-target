# nightshift-demo-target

A small sample library **seeded with safe SonarQube code smells** on purpose, so the
[Night Shift](https://github.com/pradeeptrain9/nightshift) crew — and Tirion via Vortex — have
honest, low-risk work to fix during the demo.

Behaviour is covered by tests (`npm test`); the fixes are cleanups that must not change behaviour.

## Seeded smells (all CODE_SMELL, safe to auto-fix)

| File | Rule | Smell |
| --- | --- | --- |
| `src/strings.mjs` | S1481 | unused local `original` |
| `src/strings.mjs` | S3923 | identical `if`/`else` branches in `titleCase` |
| `src/strings.mjs` | S1116 | extra empty statement (double `;`) in `truncate` |
| `src/numbers.mjs` | S1481 | unused local `fallback` |
| `src/numbers.mjs` | S125 | commented-out code block in `sum` |

Security/blocker issues are intentionally **absent** — the crew leaves those for a human, so the
demo only auto-fixes the dull stuff.

## Use it

Interactive (Shot 1 — Tirion + SonarQube on camera):
```bash
cd nightshift-demo-target
tirion
# prompt: "Fix the SonarQube code smells in this repo. Smallest change each, no behaviour change. Keep npm test green."
```

Or point the crew at it:
```bash
node ../nightshift/src/shift.mjs --repo "$(pwd)" --minutes 360
```
