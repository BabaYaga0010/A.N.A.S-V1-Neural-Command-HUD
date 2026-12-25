import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Core Operational States
  status: 'OFFLINE',       // CONNECTING | ONLINE | OFFLINE
  appState: 'IDLE',        // IDLE | LISTENING | THINKING | RESPONDING | ALERT
  messages: [],            // Array of parsed communication records { sender, text, id }
  logs: ['[SYS] Initializing Baba Yaga v3 operational environment...'],

  // Hardware Audio Pipeline Memory
  audioContext: null,
  analyser: null,
  dataArray: null,
  micStream: null,

  // Action: Direct State Mutators
  setStatus: (status) => set({ status }),
  setAppState: (appState) => set({ appState }),

  // Action: Appends tactical rolling framework logs
  addLog: (message) => set((state) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const formattedLog = `[${timestamp}] ${message}`;
    return { logs: [...state.logs.slice(-29), formattedLog] }; // Truncates list to ensure zero memory exhaustion
  }),

  // Action: Intercepts and maps raw OpenClaw IPC data flows
  initOpenClaw: () => {
    if (!window.babaYagaAPI) {
      get().addLog('[WARN] Local hardware environment missing context APIs.');
      return;
    }

    // Bind to socket connection status shifts
    window.babaYagaAPI.subscribeToStatus((networkStatus) => {
      set({ status: networkStatus });
      get().addLog(`NETWORK PROTOCOL STATE -> ${networkStatus}`);
    });

    // Bind to automated neural state conversions
    window.babaYagaAPI.subscribeToState((calculatedState) => {
      set({ appState: calculatedState });
      get().addLog(`ORB GRAPHICS PATTERN -> COMPILING_${calculatedState}`);
    });

    // Bind to raw message streams (tokens, text blocks, or tooling responses)
    window.babaYagaAPI.subscribeToMessages((payload) => {
      if (!payload) return;

      // Detect character string payloads (text chunks or definitive responses)
      if (payload.text || payload.content) {
        const messageChunk = payload.text || payload.content;
        const senderLabel = (payload.sender === 'user' || payload.role === 'user') ? 'USER' : 'AI_GATEWAY';

        set((state) => {
          const messageHistory = [...state.messages];
          const lastMessage = messageHistory[messageHistory.length - 1];

          // Token Stream Reconstruction: Append incoming chunks to the active text field
          if (payload.isChunk && lastMessage && lastMessage.sender === senderLabel) {
            const revisedMessage = { ...lastMessage, text: lastMessage.text + messageChunk };
            messageHistory[messageHistory.length - 1] = revisedMessage;
            return { messages: messageHistory };
          } else {
            // New interaction entity boundary
            return {
              messages: [...messageHistory.slice(-49), {
                id: Date.now(),
                sender: senderLabel,
                text: messageChunk
              }]
            };
          }
        });
      }

      // Collect auxiliary diagnostic statements from background tooling
      if (payload.log || payload.systemNotice) {
        const inlineLog = payload.log || payload.systemNotice;
        if (typeof inlineLog === 'string') get().addLog(inlineLog);
      }
    });
    
    get().addLog('[SUCCESS] OpenClaw data stream interceptors bound.');
  },

  // Action: Boots and binds physical microphone input
  initAudio: async () => {
    if (get().audioContext) return; // Prevent double allocation bottlenecks

    try {
      const inputMediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const nativeAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const hardwareSourceNode = nativeAudioCtx.createMediaStreamSource(inputMediaStream);
      const frequencyAnalyserNode = nativeAudioCtx.createAnalyser();

      // Configure Fast Fourier Transform size (Small array for crisp 60fps vector calculations)
      frequencyAnalyserNode.fftSize = 128;
      const allocationLength = frequencyAnalyserNode.frequencyBinCount;
      const localDataBuffer = new Uint8Array(allocationLength);

      hardwareSourceNode.connect(frequencyAnalyserNode);

      set({
        audioContext: nativeAudioCtx,
        analyser: frequencyAnalyserNode,
        dataArray: localDataBuffer,
        micStream: inputMediaStream
      });

      get().addLog('[SUCCESS] Acoustic microphone stream secured.');
    } catch (audioError) {
      get().addLog(`[ERROR] Audio interface denied: ${audioError.message}`);
      console.error('[HUD STORE] Media capture block error:', audioError);
    }
  },

  // Processor Selector: Reads frequency parameters securely avoiding loopback feedback
  getAudioData: () => {
    const { analyser, dataArray, appState } = get();
    if (!analyser || !dataArray) return null;

    // AUDIO MUTEX LAYER (Self-Hearing Loopback Suppression)
    if (appState === 'RESPONDING') {
      const oscillatorTime = performance.now() * 0.006;
      // Synthesize clean mathematical response vectors matching output audio frequencies
      for (let index = 0; index < dataArray.length; index++) {
        dataArray[index] = Math.abs(Math.sin(index * 0.4 + oscillatorTime)) * 75 + 40;
      }
      return dataArray;
    }

    if (appState === 'THINKING') {
      const computationalTime = performance.now() * 0.02;
      // Construct geometric high-frequency vibrations indicating deep processing loops
      for (let index = 0; index < dataArray.length; index++) {
        dataArray[index] = (Math.sin(index * 0.85 + computationalTime) * 12) + 15;
      }
      return dataArray;
    }

    if (appState === 'IDLE') {
      // Attenuate to silent ambient baseline vectors
      dataArray.fill(0);
      return dataArray;
    }

    // True Capture: Access hardware audio data only during verified user speech phases
    analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }
}));