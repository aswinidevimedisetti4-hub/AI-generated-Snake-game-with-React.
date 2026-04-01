import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono selection:bg-pink-500/50 overflow-hidden relative static-noise">
      {/* Background Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%] pointer-events-none z-50" />

      <main className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-6xl font-pixel tracking-tighter uppercase glitch-text">
            <span className="text-cyan-400">NEON</span>
            <span className="text-pink-500">_SNAKE</span>
          </h1>
          <div className="flex items-center justify-center gap-4 text-[10px] font-pixel text-cyan-500/40 uppercase tracking-[0.2em]">
            <span>[STATUS: ONLINE]</span>
            <span className="w-1 h-1 bg-cyan-500 animate-ping" />
            <span>[VERSION: 2.0.4-BETA]</span>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-12 w-full max-w-5xl">
          {/* Left: Music Player & Logs */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-auto space-y-8"
          >
            <MusicPlayer />
            
            <div className="p-4 bg-black border-2 border-cyan-500/30 font-pixel text-[8px] space-y-2">
              <h4 className="text-pink-500 uppercase mb-2 underline">SYSTEM_LOGS:</h4>
              <p className="text-cyan-500/60 animate-pulse">{">"} INITIALIZING_NEURAL_LINK...</p>
              <p className="text-cyan-500/60">{">"} LOADING_AUDIO_BUFFERS...</p>
              <p className="text-cyan-500/60">{">"} SNAKE_CORE_LOADED: OK</p>
              <p className="text-cyan-500/60">{">"} GLITCH_ENGINE: ACTIVE</p>
            </div>
          </motion.div>

          {/* Center: Snake Game */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <SnakeGame />
            {/* Decorative Borders */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-pink-500" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-pink-500" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-pink-500" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-pink-500" />
          </motion.div>

          {/* Right: Machine Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden xl:flex flex-col gap-8 w-64"
          >
            <div className="p-4 bg-black border-2 border-pink-500/30 font-pixel text-[8px]">
              <h4 className="text-cyan-400 uppercase mb-4">HARDWARE_TELEMETRY</h4>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>CORE_TEMP</span>
                  <span className="text-pink-500">42°C</span>
                </div>
                <div className="flex justify-between">
                  <span>MEM_USAGE</span>
                  <span className="text-pink-500">12.4GB</span>
                </div>
                <div className="flex justify-between">
                  <span>UPTIME</span>
                  <span className="text-pink-500">04:20:69</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-black border-2 border-cyan-500/30 font-pixel text-[8px]">
              <h4 className="text-pink-500 uppercase mb-4">GLOBAL_RANKING</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-cyan-400">
                  <span>01. ROOT</span>
                  <span>9999</span>
                </div>
                <div className="flex justify-between text-cyan-400/60">
                  <span>02. GUEST_01</span>
                  <span>4500</span>
                </div>
                <div className="flex justify-between text-cyan-400/40">
                  <span>03. BOT_ALPHA</span>
                  <span>1200</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 w-full text-center text-[8px] font-pixel text-cyan-500/20 uppercase tracking-[0.5em] z-10">
        [TERMINAL_END] // ACCESS_GRANTED // 2026
      </footer>
    </div>
  );
}
