<div align="center">

# Baba Yaga v3 — Neural Command HUD

**Premium 3D Event-Driven Command HUD for OpenClaw Gateway**

A frameless, transparent Electron desktop shell powered by React, Three.js, Tailwind CSS, Zustand, and Framer Motion. Connects to the local OpenClaw gateway over WebSocket (`ws://127.0.0.1:18789`) and visualizes real-time agent state.

<br />

[![Electron](https://img.shields.io/badge/Electron-31-47848F?logo=electron)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000)](https://threejs.org/)
[![Zustand](https://img.shields.io/badge/Zustand-5-000000)](https://zustand-demo.pmnd.rs/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-0055FF)](https://www.framer.com/motion/)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

# Baba Yaga v3 — Alive Engine

> Premium 3D Event-Driven Command HUD for the OpenClaw Gateway. A frameless,
> transparent Electron desktop shell powered by React, Three.js, Tailwind CSS,
> Zustand, and Framer Motion. Connects to the local OpenClaw gateway over
> WebSocket (`ws://127.0.0.1:18789`) and visualizes real-time agent state.

[![Electron](https://img.shields.io/badge/Electron-31-47848F?logo=electron)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-000000?logo=three.js)](https://threejs.org/)
[![Zustand](https://img.shields.io/badge/Zustand-5-000000)](https://zustand-demo.pmnd.rs/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-0055FF)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI](https://github.com/BabaYaga0010/baba_yaga_v3/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/BabaYaga0010/baba_yaga_v3/actions/workflows/ci.yml)
[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-v2.1-ff69b4.svg)](CODE_OF_CONDUCT.md)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Components](#components)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [OpenClaw Integration](#openclaw-integration)
- [CI/CD Pipeline](#ci-cd-pipeline)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Code of Conduct](#code-of-conduct)
- [Security Policy](#security-policy)
- [License](#license)
- [Support](#support)

---

## Overview

**Baba Yaga v3** (codename: **Alive Engine**) is a custom agent command
interface — a heads-up display (HUD) that connects to the local OpenClaw
gateway over WebSocket and visualizes real-time agent state in a premium
3D event-driven interface.

Built with Electron 31, React 18, Vite 5, Tailwind CSS, Three.js, Zustand,
and Framer Motion, v3 is the modern successor to the `baba_yaga*` HUD
line, replacing vanilla JS with a full React/Vite/Tailwind stack.

---

## Features

| Feature | Description |
|---------|-------------|
| **3D audio-reactive orb** | Particle sphere (Three.js) that breathes, spins, and distorts with microphone input |
| **State-reactive colors** | Orb color shifts by system state: cyan (idle), green (listening), orange (thinking), white/cyan (responding) |
| **Chat overlay** | Glassmorphic message stream with user vs. system bubbles and auto-scroll |
| **System ticker** | Bottom telemetry bar showing gateway link status, rolling logs, and target node |
| **Frameless window controls** | Minimize/terminate buttons dragged through Electron IPC |
| **Zustand state store** | Centralized OpenClaw bindings + mic audio pipeline |
| **Framer Motion animations** | Smooth transitions and micro-interactions throughout |
| **Tailwind CSS design system** | Matrix-themed design tokens with dark aesthetic |

---

## Components

| Component | File | Purpose |
|-----------|------|---------|
| **OrbCanvas** | `src/components/OrbCanvas.jsx` | 3D audio-reactive particle sphere (Three.js) |
| **ChatOverlay** | `src/components/ChatOverlay.jsx` | Glassmorphic chat message stream |
| **TerminalTicker** | `src/components/TerminalTicker.jsx` | Bottom telemetry bar with gateway status |
| **useStore** | `src/store/useStore.js` | Zustand store — OpenClaw bindings + mic audio pipeline |
| **main.jsx** | `src/main.jsx` | React root — App + window controls |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   React Frontend (Vite + Tailwind)          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  App.jsx    │  │ OrbCanvas   │  │  ChatOverlay        │ │
│  │  (router)   │  │ (Three.js)  │  │  (glassmorphic msgs)│ │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         │                │                     │             │
│         └────────────────┴─────────────────────┘             │
│              Zustand store (useStore.js)                     │
│              OpenClaw bindings + mic audio pipeline          │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼ (contextBridge)
┌─────────────────────────────────────────────────────────────┐
│                   Electron Main (main.js + preload.js)      │
│  ┌─────────────┐  ┌─────────────────────────────────────┐ │
│  │ BrowserWindow│  │   WebSocket to OpenClaw             │ │
│  │   (frameless │  │   ws://127.0.0.1:18789              │ │
│  │   + trans.)  │  │   exposed as window.babaYagaAPI     │ │
│  └──────┬──────┘  └─────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

Data flow:

1. `preload.js` exposes `window.babaYagaAPI` via `contextBridge` — WebSocket methods to OpenClaw
2. React components call `window.babaYagaAPI` methods to send/receive messages
3. Zustand store (`useStore.js`) holds OpenClaw connection state + mic audio pipeline
4. `OrbCanvas` reacts to audio input and system state (color shifts by state)
5. `ChatOverlay` displays incoming/outgoing messages with auto-scroll
6. `TerminalTicker` shows gateway link status and rolling logs

---

## Project Structure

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
├── preload.js                    # ContextBridge — WebSocket to OpenClaw
├── package.json                  # Electron 31 + React 18 + Vite 5 + Three.js + Zustand + Framer Motion
├── package-lock.json
├── tests/
│   └── verify.js                 # Node smoke test (3 checks, all passing)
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

## Prerequisites

- **Node.js 18 or higher**
- **npm** (bundled with Node.js)
- An OpenClaw WebSocket gateway running at `ws://127.0.0.1:18789`

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/BabaYaga0010/baba_yaga_v3.git
cd baba-yaga-v3
```

### 2. Install dependencies

```bash
npm install
```

This installs:

- `electron` ^31.3.0 (devDependency)
- `react` ^18.3.1, `react-dom` ^18.3.1
- `vite` ^5.4.10, `@vitejs/plugin-react` ^4.3.3
- `three` ^0.169.0
- `zustand` ^5.0.1
- `framer-motion` ^11.11.11
- `tailwindcss` ^3.4.14, `autoprefixer`, `postcss`, `tailwind-merge`

### 3. Run

```bash
# Development (Vite dev server)
npm run dev

# Production build (outputs to dist/)
npm run build

# Preview production build
npm run preview

# Run Electron
npm start         # electron .
```

---

## OpenClaw Integration

Baba Yaga v3 connects to the local OpenClaw gateway:

- **WebSocket URL**: `ws://127.0.0.1:18789`
- **Exposed API**: `window.babaYagaAPI` (via `preload.js` contextBridge)
- **Connection state**: Tracked in Zustand store (`useStore.js`)
- **Audio pipeline**: Mic input drives the OrbCanvas visualization

Ensure your OpenClaw daemon is running on `127.0.0.1:18789` before starting
the app, or the WebSocket will show as disconnected until it becomes
available.

---

## CI/CD Pipeline

Every push and pull request to `main` runs on GitHub Actions:

| Step | Description |
|------|-------------|
| Validate `package.json` | Ensure the file is parseable JSON |
| `npm ci` | Install dependencies from lockfile |
| `node --check` | Syntax-check `main.js`, `preload.js` |
| `npm run build` | Vite production build to `dist/` |

A local smoke test (`tests/verify.js`) runs the same checks:

```
OK   main.js
OK   preload.js
OK   package.json
3/3 checks OK
```

View results: [Actions tab](https://github.com/BabaYaga0010/baba_yaga_v3/actions)

---

## Roadmap

- [x] Electron + React + Vite + Three.js stack
- [x] 3D audio-reactive orb (Three.js)
- [x] Glassmorphic chat overlay
- [x] Zustand state management
- [x] Framer Motion animations
- [ ] OpenClaw WebSocket message handling (inbound/outbound)
- [ ] Microphone audio pipeline integration
- [ ] Additional HUD widgets (system metrics, agent list)
- [ ] Theme switching (matrix / dark / light)
- [ ] Plugin system for custom widgets

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for:

- Fork / branch / commit / PR workflow
- Local checks (`npm ci`, `node --check`, `npm run build`)
- Conventional commit prefixes (`fix:`, `feat:`, `docs:`, `chore:`, `refactor:`, `test:`)

All contributors are expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Code of Conduct

This project adheres to the [Contributor Covenant v2.1](CODE_OF_CONDUCT.md).
Please read it before contributing.

---

## Security Policy

Please do **not** open public GitHub issues for security vulnerabilities. See
[SECURITY.md](SECURITY.md) for private vulnerability reporting instructions.

---

## License

MIT License — see [LICENSE](LICENSE).

---

## Support

- **Issues**: Use the [issue templates](.github/ISSUE_TEMPLATE/) for bug reports
  and feature requests
- **Pull requests**: Use the [PR template](.github/pull_request_template.md)
- **Security**: Contact the maintainer directly (see SECURITY.md)

---

*Built with Electron 31, React 18, Vite 5, Tailwind CSS, Three.js, Zustand,
and Framer Motion. A premium 3D event-driven command HUD for the OpenClaw
Gateway.*