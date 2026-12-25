# Baba Yaga v3 — Alive Engine

> Premium 3D Event-Driven Command HUD for the OpenClaw Gateway. A frameless,
> transparent Electron desktop shell powered by React, Three.js, Tailwind CSS,
> Zustand, and Framer Motion.

[![Electron](https://img.shields.io/badge/Electron-31-47848F?logo=electron)](https://electronjs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-000000?logo=three.js)](https://threejs.org)
[![Zustand](https://img.shields.io/badge/Zustand-5-000000)](https://zustand-demo.pmnd.rs)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-0055FF)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Baba Yaga v3** is a custom agent command interface — a heads-up display (HUD)
that connects to the local OpenClaw gateway over WebSocket
(`ws://127.0.0.1:18789`) and visualizes real-time agent state.

---

## What it does

| Feature | Description |
|---------|-------------|
| **3D audio-reactive orb** | Particle sphere that breathes, spins, and distorts with mic input. Color shifts by system state: cyan (idle), green (listening), orange (thinking), white/cyan (responding). |
| **Chat overlay** | Glassmorphic message stream with user vs. system bubbles and auto-scroll. |
| **System ticker** | Bottom telemetry bar showing gateway link status, rolling logs, and target node (`127.0.0.1:18789`). |
| **Frameless window controls** | Minimize/terminate buttons dragged through Electron IPC (`preload.js` → `main.js`). |
| **State management** | Zustand store with OpenClaw bindings + mic audio pipeline. |

---

## Project structure

```
baba_yaga_v3/
├── .github/
│   └── workflows/
│       └── ci.yml                # Node.js lint + Vite build check
├── CONTRIBUTING.md               # Contribution guide
├── CODE_OF_CONDUCT.md            # Contributor Covenant v2.1
├── LICENSE                       # MIT
├── README.md                     # This file
├── SECURITY.md                   # Private vulnerability reporting
├── index.html                    # Shell HTML + CSP
├── main.js                       # Electron main process — window + IPC
├── preload.js                    # ContextBridge — WebSocket to OpenClaw, exposed as window.babaYagaAPI
├── package.json                  # Electron 31 + React 18 + Vite 5 + Three.js + Zustand + Framer Motion
├── package-lock.json
├── vite.config.js                # Vite config (relative base for Electron, React plugin)
├── tailwind.config.js            # Matrix-themed design tokens
└── src/
    ├── main.jsx                  # React root — App + window controls
    ├── index.css                 # Tailwind directives + app-region drag CSS
    ├── store/useStore.js         # Zustand store — OpenClaw bindings + mic audio pipeline
    └── components/
        ├── ChatOverlay.jsx       # Glassmorphic chat message stream
        ├── OrbCanvas.jsx         # 3D audio-reactive particle sphere (Three.js)
        └── TerminalTicker.jsx    # Bottom telemetry bar with gateway status
```

---

## Setup

```bash
# Clone
git clone https://github.com/BabaYaga0010/baba_yaga_v3.git
cd baba-yaga-v3

# Install dependencies
npm install        # electron, react, react-dom, three, zustand, framer-motion, vite, tailwindcss, ...

# Development
npm run dev        # Vite dev server

# Production build
npm run build      # Outputs to dist/

# Run Electron
npm start          # electron .
```

---

## CI

GitHub Actions runs on every push and pull request:
- Node.js: `npm ci`, `node --check` on main.js/preload.js/src/*.jsx, `npm run build`

View results: [Actions tab](https://github.com/BabaYaga0010/baba_yaga_v3/actions)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and commit
conventions. All contributors follow the
[Code of Conduct](CODE_OF_CONDUCT.md).

---

## License

MIT — see [LICENSE](LICENSE).
