# Baba Yaga v3 — Alive Engine

Premium 3D Event-Driven Command HUD for the OpenClaw Gateway. A frameless, transparent Electron desktop shell powered by React, Three.js, Tailwind CSS, Zustand, and Framer Motion.

## What it is

Baba Yaga v3 is a custom agent command interface — a heads-up display (HUD) that connects to the local OpenClaw gateway over WebSocket (`ws://127.0.0.1:18789`) and visualizes real-time agent state:

- **3D audio-reactive orb** (`OrbCanvas`) — a particle sphere that breathes, spins, and distorts with microphone input. Color shifts by system state: cyan (idle), green (listening), orange (thinking), white/cyan (responding).
- **Chat overlay** (`ChatOverlay`) — glassmorphic message stream with user vs. system bubbles and auto-scroll.
- **System ticker** (`TerminalTicker`) — bottom telemetry bar showing gateway link status, rolling logs, and the target node (`127.0.0.1:18789`).
- **Frameless window controls** — minimize/terminate buttons dragged through Electron IPC (`preload.js` → `main.js`).

## Tech stack

| Layer | Tool |
|-------|------|
| Shell | Electron 31 |
| UI framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| 3D graphics | Three.js 0.169 |
| State | Zustand 5 |
| Animation | Framer Motion 11 |

## Project structure

```
baba_yaga_v3/
├── main.js              # Electron main process — window + IPC
├── preload.js           # ContextBridge — WebSocket to OpenClaw, exposed as window.babaYagaAPI
├── index.html           # Shell HTML + CSP
├── vite.config.js       # Vite config (relative base for Electron, React plugin)
├── tailwind.config.js   # Matrix-themed design tokens
├── package.json         # Scripts: dev / build / preview / start
├── src/
│   ├── main.jsx         # React root — App + window controls
│   ├── index.css        # Tailwind directives + app-region drag CSS
│   ├── store/useStore.js# Zustand store — OpenClaw bindings + mic audio pipeline
│   └── components/
│       ├── OrbCanvas.jsx        # Three.js audio-reactive 3D orb
│       ├── ChatOverlay.jsx      # Framer Motion message stream
│       └── TerminalTicker.jsx   # Bottom telemetry + log marquee
└── dist/                # Production build output (gitignored)
```

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start Vite dev server on `:3000` (Electron loads `http://localhost:3000`) |
| `npm run build` | Production Vite build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm start` | Launch Electron (`electron .`) |

## Getting started

```bash
# Install dependencies
npm install

# Run in development (Vite HMR + Electron)
npm run dev

# Build for production
npm run build

# Run the packaged app
npm start
```

### Development flow

1. `npm run dev` boots Vite on `localhost:3000`.
2. Electron's `main.js` detects `isDev` and loads `http://localhost:3000`, opening DevTools automatically.
3. Edit files in `src/` — Vite hot-reloads the renderer; Electron does not need restarting for renderer changes.

### Production build

`npm run build` emits static assets into `dist/` with relative paths (`base: './'`) so Electron can load them via `file://` after packaging.

## OpenClaw integration

The preload script (`preload.js`) opens a WebSocket to `ws://127.0.0.1:18789` and bridges messages into the renderer through `window.babaYagaAPI`:

- `initializeGateway()` — connect and send `CLIENT_HELLO`
- `sendPayload(payload)` — send JSON frames to the gateway
- `subscribeToMessages(cb)`, `subscribeToState(cb)`, `subscribeToStatus(cb)` — receive gateway events
- `minimizeWindow()` / `closeWindow()` — IPC window controls

The Zustand store (`useStore.js`) binds these subscriptions to `status` (`CONNECTING`/`ONLINE`/`OFFLINE`) and `appState` (`IDLE`/`LISTENING`/`THINKING`/`RESPONDING`), which drive the orb color and ticker telemetry.

## Audio pipeline

`initAudio()` requests microphone access via `getUserMedia`, builds an `AudioContext` → `AnalyserNode` (FFT 128), and feeds frequency data to the orb vertex shader each frame. When the system is `THINKING` or `RESPONDING`, synthetic vectors are used instead of live mic input to suppress self-hearing loopback.

## Security notes

- `nodeIntegration: false` and `contextIsolation: true` in `main.js` — the renderer never touches Node directly; all OS/IPC access goes through the isolated preload script.
- All secrets stay out of the frontend. The app only talks to its local OpenClaw gateway; no provider keys or tokens are embedded.
- The app is a local desktop tool — nothing is sent to external providers.

## License

MIT — Anas / Custom Agent Command Interface
