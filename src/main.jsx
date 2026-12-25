import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import OrbCanvas from './components/OrbCanvas';
import ChatOverlay from './components/ChatOverlay';
import TerminalTicker from './components/TerminalTicker';
import './index.css';

function App() {
  // Initialize OpenClaw websocket socket stream immediately when the hardware view mounts
  useEffect(() => {
    if (window.babaYagaAPI) {
      window.babaYagaAPI.initializeGateway();
    }
  }, []);

  // System Window Header Bar Controls
  const handleMinimize = () => window.babaYagaAPI?.minimizeWindow();
  const handleClose = () => window.babaYagaAPI?.closeWindow();

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-matrix-bg select-none">
      
      {/* FRAMELESS WINDOW CONTROLS BAR (Sleek Tactical Top Layer) */}
      <header className="absolute top-0 left-0 w-full h-10 flex justify-between items-center px-4 z-50 pointer-events-none">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-matrix-cyan animate-subtle-pulse" />
          <span className="font-mono text-xs tracking-widest text-matrix-cyan opacity-70">
            BABA_YAGA // V3.0_ALIVE
          </span>
        </div>
        
        {/* Enable click interactions exclusively for the management buttons */}
        <div className="flex items-center space-x-4 pointer-events-auto">
          <button 
            onClick={handleMinimize}
            className="font-mono text-xs text-matrix-muted hover:text-matrix-cyan transition-colors duration-200 px-2 py-1"
            title="Minimize System"
          >
            // MIN
          </button>
          <button 
            onClick={handleClose}
            className="font-mono text-xs text-matrix-muted hover:text-matrix-red transition-colors duration-200 px-2 py-1"
            title="Terminate Interface"
          >
            // TERM
          </button>
        </div>
      </header>

      {/* CORE GRAPHICS LAYER: The 3D Audio-Reactive Vector Mesh */}
      <div className="absolute inset-0 z-10">
        <OrbCanvas />
      </div>

      {/* TEXT INTERACTIVE LAYER: Glassmorphic Floating Messaging Stream */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <ChatOverlay />
      </div>

      {/* SYSTEM DIAGNOSTICS LAYER: Bottom Running Edge Ticker */}
      <div className="absolute bottom-0 left-0 w-full h-8 z-30 border-t border-matrix-border bg-matrix-panel backdrop-blur-sm">
        <TerminalTicker />
      </div>

    </div>
  );
}

// Bootstrap the application into the index.html target node
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);