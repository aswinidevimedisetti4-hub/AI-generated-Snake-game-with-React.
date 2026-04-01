import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEON_DREAMS.SYS",
    artist: "AI_SYNTH_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "CYBER_PULSE.EXE",
    artist: "NEURAL_BEATS_V2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "DIGITAL_HORIZON.LOG",
    artist: "QUANTUM_AUDIO_X",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextTrack);
    };
  }, []);

  return (
    <div className="w-full max-w-sm bg-black border-4 border-pink-500 p-4 shadow-[8px_8px_0px_#00ffff]">
      <audio ref={audioRef} />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-cyan-500 flex items-center justify-center border-2 border-white shadow-[4px_4px_0px_#ff00ff]">
          <Music size={24} className="text-black" />
        </div>
        
        <div className="flex-1 overflow-hidden font-pixel">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h3 className="text-cyan-400 text-[10px] truncate glitch-text">
                {currentTrack.title}
              </h3>
              <p className="text-pink-500 text-[8px] mt-1">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-4 w-full bg-black border-2 border-cyan-500 overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-pink-500"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] font-pixel text-white mix-blend-difference">
            {Math.floor(progress)}%_SYNC
          </div>
        </div>

        <div className="flex items-center justify-around">
          <button onClick={prevTrack} className="text-cyan-400 hover:text-pink-500 transition-colors">
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center text-black hover:bg-cyan-500 transition-all shadow-[4px_4px_0px_#ff00ff]"
          >
            {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
          </button>

          <button onClick={nextTrack} className="text-cyan-400 hover:text-pink-500 transition-colors">
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        <div className="pt-4 border-t-2 border-cyan-500/30 font-pixel text-[8px] text-cyan-500/60 flex justify-between">
          <span>AUDIO_STREAM: ACTIVE</span>
          <span>BITRATE: 320KBPS</span>
        </div>
      </div>
    </div>
  );
};
