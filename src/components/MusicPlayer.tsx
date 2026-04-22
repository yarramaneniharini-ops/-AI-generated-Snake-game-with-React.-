import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { PLAYLIST, Track } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = PLAYLIST[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
    }
  }, [currentTrack]);

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-8">
      <audio 
        ref={audioRef} 
        onTimeUpdate={onTimeUpdate} 
        onLoadedMetadata={onLoadedMetadata}
        onEnded={handleNext}
      />
      
      <div className="glass-panel rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
        {/* Animated background pulse */}
        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 to-neon-pink/5 opacity-50 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative flex flex-col md:flex-row items-center gap-8 z-10">
          {/* Cover Art */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <motion.div 
               key={currentTrack.id}
               initial={{ rotate: -10, opacity: 0 }}
               animate={{ rotate: 0, opacity: 1 }}
               className="w-full h-full rounded-xl overflow-hidden glass-panel flex items-center justify-center p-2"
            >
              <img src={currentTrack.coverUrl} alt={currentTrack.title} className="w-full h-full object-cover rounded-lg" />
            </motion.div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-dark-bg border border-white/10 flex items-center justify-center">
              <Music2 className="w-4 h-4 text-neon-cyan" />
            </div>
          </div>

          {/* Controls & Info */}
          <div className="flex-1 w-full space-y-6">
            <div className="flex flex-col">
              <motion.h3 
                key={currentTrack.title}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-2xl font-bold text-white tracking-tight"
              >
                {currentTrack.title}
              </motion.h3>
              <span className="text-white/50 text-sm uppercase tracking-widest font-mono">{currentTrack.artist}</span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-neon-cyan to-neon-pink neon-glow-cyan"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-white/30">
                <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Transport */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={handlePrev} className="p-2 text-white/40 hover:text-white transition-colors">
                  <SkipBack className="w-6 h-6" />
                </button>
                <button 
                  onClick={togglePlay}
                  className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-neon-cyan hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-neon-cyan" /> : <Play className="w-6 h-6 fill-neon-cyan ml-1" />}
                </button>
                <button onClick={handleNext} className="p-2 text-white/40 hover:text-white transition-colors">
                  <SkipForward className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                <Volume2 className="w-4 h-4 text-white/40" />
                <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden group/vol cursor-pointer">
                  <div className="w-3/4 h-full bg-white/40 group-hover/vol:bg-neon-cyan transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
