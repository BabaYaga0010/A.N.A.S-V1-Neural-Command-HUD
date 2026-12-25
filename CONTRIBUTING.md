# Contributing to Baba Yaga v3

Thanks for your interest in improving **Baba Yaga v3** — a premium 3D
event-driven command HUD for the OpenClaw Gateway, built with Electron,
React, Three.js, Tailwind CSS, Zustand, and Framer Motion.

## How to contribute

1. Fork the repo and create your branch from `main`.
2. Use a descriptive branch name, e.g. `fix/orb-animation` or
   `feature/chat-scroll`.
3. Make small, focused commits — one logical change per commit.
4. Run the local checks before pushing.
5. Open a pull request against `main`.

## Local checks

```bash
npm ci
node --check main.js && node --check preload.js
npm run build
```

## Commit style

Use conventional commit prefixes: `fix:`, `feat:`, `docs:`, `chore:`,
`refactor:`, `test:`.

## Reporting issues

Use the issue templates. Security issues: do not open public issues —
contact the maintainer directly.

## License

MIT. By contributing, you agree your contributions are licensed under MIT.
