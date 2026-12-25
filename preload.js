const { contextBridge, ipcRenderer } = require('electron');

// Track active WebSocket instance to OpenClaw
let openClawSocket = null;
let eventListeners = {
  onMessage: [],
  onStateChange: [],
  onStatus: []
};

// Connect to OpenClaw WebSocket Control Plane
function connectToOpenClaw() {
  const GATEWAY_URL = 'ws://127.0.0.1:18789';
  
  if (openClawSocket && (openClawSocket.readyState === WebSocket.OPEN || openClawSocket.readyState === WebSocket.CONNECTING)) {
    return;
  }

  notifyStatus('CONNECTING');

  openClawSocket = new WebSocket(GATEWAY_URL);

  openClawSocket.onopen = () => {
    notifyStatus('ONLINE');
    // Send initial client authentication/pairing frame if needed
    openClawSocket.send(JSON.stringify({ type: 'CLIENT_HELLO', source: 'BABA_YAGA_V3_HUD' }));
  };

  openClawSocket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      
      // Broadcast full data frame to all generic message subscribers
      eventListeners.onMessage.forEach(callback => callback(data));

      // INTERCEPT OPENCLAW DATA PROTOCOL FOR VISUAL STATE MANAGEMENT
      // 1. Voice Activity Detection (VAD) from user mic
      if (data.type === 'VAD_DETECTED' || data.event === 'vad_start') {
        notifyStateChange(data.isActive ? 'LISTENING' : 'IDLE');
      }
      // 2. LLM Processing / Neural routing triggers
      else if (data.type === 'LLM_PROCESSING_START' || data.event === 'agent_thinking') {
        notifyStateChange('THINKING');
      }
      // 3. Text-to-Speech Chunk or Active Agent voice stream
      else if (data.type === 'TTS_STREAM_CHUNK' || data.event === 'agent_speaking') {
        notifyStateChange('RESPONDING');
      }
      // 4. Fallback recovery reset
      else if (data.event === 'agent_idle' || data.type === 'SESSION_RESET') {
        notifyStateChange('IDLE');
      }
    } catch (err) {
      console.error('[HUD PRELOAD] Failed to parse OpenClaw frame:', err);
    }
  };

  openClawSocket.onclose = () => {
    notifyStatus('OFFLINE');
    notifyStateChange('IDLE');
    // Automated Easing Retry Policy: Reconnect to gateway after 3 seconds
    setTimeout(connectToOpenClaw, 3000);
  };

  openClawSocket.onerror = (error) => {
    console.error('[HUD PRELOAD] OpenClaw WebSocket Error:', error);
  };
}

// Helper broadcasters
function notifyStatus(status) {
  eventListeners.onStatus.forEach(callback => callback(status));
}

function notifyStateChange(state) {
  eventListeners.onStateChange.forEach(callback => callback(state));
}

// Expose safe APIs directly into the global browser window object (window.babaYagaAPI)
contextBridge.exposeInMainWorld('babaYagaAPI', {
  // Window Hardware Execution Hooks
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  closeWindow: () => ipcRenderer.send('window-close'),

  // OpenClaw Core Communication Engine
  initializeGateway: () => connectToOpenClaw(),
  
  sendPayload: (payload) => {
    if (openClawSocket && openClawSocket.readyState === WebSocket.OPEN) {
      openClawSocket.send(JSON.stringify(payload));
      return true;
    }
    return false;
  },

  // Event Subscription Hooks for React Components
  subscribeToMessages: (callback) => {
    eventListeners.onMessage.push(callback);
    return () => { eventListeners.onMessage = eventListeners.onMessage.filter(cb => cb !== callback); };
  },

  subscribeToState: (callback) => {
    eventListeners.onStateChange.push(callback);
    return () => { eventListeners.onStateChange = eventListeners.onStateChange.filter(cb => cb !== callback); };
  },

  subscribeToStatus: (callback) => {
    eventListeners.onStatus.push(callback);
    return () => { eventListeners.onStatus = eventListeners.onStatus.filter(cb => cb !== callback); };
  }
});