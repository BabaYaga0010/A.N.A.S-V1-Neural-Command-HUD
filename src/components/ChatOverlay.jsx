import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';

export default function ChatOverlay() {
  const messages = useStore((state) => state.messages);
  const appState = useStore((state) => state.appState);
  const messagesEndRef = useRef(null);

  // Auto-scroll physics: Keeps the latest data token in view
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Contextual Presence: Dim the interface when the system is waiting
  const isIdle = appState === 'IDLE';

  return (
    <motion.div 
      className="absolute right-8 top-1/2 -translate-y-1/2 w-96 max-h-[65vh] flex flex-col justify-end pointer-events-auto"
      initial={{ opacity: 0, x: 50 }}
      animate={{ 
        opacity: isIdle ? 0.4 : 1, 
        x: 0,
        transition: { duration: 0.8, ease: "easeOut" }
      }}
      whileHover={{ opacity: 1, transition: { duration: 0.2 } }}
    >
      {/* The mask-image creates a smooth fade-out at the top of the chat container 
        so older messages dissolve into the background instead of cutting off sharply.
      */}
      <div 
        className="flex flex-col space-y-4 overflow-y-auto no-scrollbar p-4"
        style={{ maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 100%)' }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isUser = msg.sender === 'USER';
            
            return (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <span className="font-mono text-[10px] mb-1 tracking-widest text-matrix-muted uppercase">
                  {isUser ? '// USER_INPUT' : '// BABA_YAGA_SYS'}
                </span>
                
                <div 
                  className={`px-4 py-3 rounded-lg backdrop-blur-md border text-sm font-mono leading-relaxed max-w-[90%] 
                    ${isUser 
                      ? 'bg-matrix-panel border-matrix-cyan/30 text-matrix-text shadow-glow-cyan' 
                      : 'bg-[#02050a]/80 border-matrix-green/40 text-matrix-green shadow-glow-green'
                    }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {/* Invisible anchor for the auto-scroll mechanic */}
        <div ref={messagesEndRef} className="h-1" />
      </div>
    </motion.div>
  );
}