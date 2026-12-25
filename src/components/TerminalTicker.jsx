import React from 'react';
import { useStore } from '../store/useStore';

export default function TerminalTicker() {
  const logs = useStore((state) => state.logs);
  const status = useStore((state) => state.status);

  // Dynamic status mapping for sci-fi utility metrics
  const getStatusStyle = () => {
    switch (status) {
      case 'ONLINE': 
        return { text: 'text-matrix-green', glow: 'bg-matrix-green/80' };
      case 'CONNECTING': 
        return { text: 'text-matrix-orange', glow: 'bg-matrix-orange/80' };
      case 'OFFLINE':
      default: 
        return { text: 'text-matrix-red', glow: 'bg-matrix-red/80' };
    }
  };

  const styleMap = getStatusStyle();

  return (
    <div className="w-full h-full flex items-center justify-between px-4 font-mono text-xs select-none pointer-events-auto">
      
      {/* LOCAL NETWORK SOCKET TELEMETRY */}
      <div className="flex items-center space-x-3 border-r border-matrix-border/60 pr-4 h-full">
        <span className="text-[10px] tracking-widest text-matrix-muted uppercase">
          // LINK_GATEWAY:
        </span>
        <div className="flex items-center space-x-2">
          <div className={`w-1.5 h-1.5 rounded-full ${styleMap.glow} animate-pulse`} />
          <span className={`font-bold tracking-widest text-[11px] ${styleMap.text}`}>
            {status}
          </span>
        </div>
      </div>

      {/* HORIZONTAL CONTINUOUS MARQUEE LOGGER */}
      <div className="flex-1 overflow-hidden relative mx-4 h-full flex items-center">
        {/* Soft edge masking for smooth infinite scroll transparency */}
        <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-matrix-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-matrix-bg to-transparent z-10 pointer-events-none" />
        
        <div className="flex whitespace-nowrap space-x-16 animate-ticker-scroll hover:[animation-play-state:paused] cursor-crosshair">
          {/* We compile and clone the tail logs array to secure a fluid, gapless scroll loop */}
          {(logs.length > 0 ? [...logs, ...logs] : ['[SYS] Idle monitoring active... Waiting for OpenClaw telemetry tokens.'])
            .slice(-20)
            .map((logString, index) => (
              <span 
                key={index} 
                className="text-matrix-muted text-[11px] hover:text-matrix-cyan transition-colors duration-150 tracking-wide"
              >
                {logString}
              </span>
            ))
          }
        </div>
      </div>

      {/* PHYSICAL INTERFACE HARDWARE PORT METRICS */}
      <div className="text-matrix-muted text-[10px] tracking-widest border-l border-matrix-border/60 pl-4 h-full flex items-center">
        NODE_TARGET: <span className="text-matrix-cyan font-bold ml-1.5">127.0.0.1:18789</span>
      </div>

    </div>
  );
}