import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 px-8 flex items-center justify-between glass-panel border-x-0 border-t-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-neon-cyan" />
          </div>
          <span className="text-xl font-black italic tracking-tighter uppercase">Neon Rhythm</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full border border-neon-lime/30 text-[10px] font-mono font-bold text-neon-lime uppercase tracking-widest bg-neon-lime/5">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse" />
            System Online
          </div>
          <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center overflow-hidden border-2 border-neon-cyan/30">
            <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=pilot" alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Sidebar - Meta (Visible on large screens) */}
        <aside className="hidden lg:flex w-72 h-full flex-col p-8 glass-panel border-y-0 border-l-0 overflow-y-auto">
          <div className="space-y-12">
            <div>
              <h4 className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 mb-6 font-bold">Game Status</h4>
              <ul className="space-y-4">
                <li className="flex items-center justify-between group cursor-pointer p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-neon-cyan neon-glow-cyan" />
                    <span className="text-sm font-medium text-white/60">Snake Engine v2.4</span>
                  </div>
                </li>
                <li className="flex items-center justify-between group cursor-pointer p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="text-sm font-medium text-white/60">Offline Sync</span>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 mb-6 font-bold">Music AI Log</h4>
              <div className="space-y-4 font-mono text-[11px] text-white/40">
                <p><span className="text-neon-cyan">[OK]</span> Neural frequency mapped</p>
                <p><span className="text-neon-pink">[!]</span> Sub-bass latency optimized</p>
                <p><span className="text-neon-cyan">[OK]</span> Stream: 1248kbps / Pure</p>
              </div>
            </div>
            
            <div className="pt-8">
              <div className="glass-panel p-6 rounded-2xl border-neon-cyan/20">
                <Radio className="w-6 h-6 text-neon-cyan mb-4 animate-pulse" />
                <h5 className="text-sm font-bold text-white mb-1">Global Broadcast</h5>
                <p className="text-xs text-white/40 leading-relaxed">Connecting to the grid-stream. High score rewards active.</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Center - Snake Game */}
        <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto custom-scrollbar">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl"
          >
            <SnakeGame />
          </motion.div>
        </div>

        {/* Music Player Bar (Anchored at Bottom for all) */}
      </main>
      
      <footer className="w-full glass-panel border-x-0 border-b-0 backdrop-blur-3xl z-50">
        <MusicPlayer />
      </footer>
      
      {/* Ambient background glows */}
      <div className="fixed top-1/4 -left-32 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-neon-pink/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
