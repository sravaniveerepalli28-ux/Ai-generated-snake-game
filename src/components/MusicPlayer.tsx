import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: '0x01', title: 'AI_GEN_DIRGE_v1.wav', url: 'https://actions.google.com/sounds/v1/science_fiction/sci_fi_drone.ogg' },
  { id: '0x02', title: 'NEURAL_STATIC_99.mp3', url: 'https://actions.google.com/sounds/v1/science_fiction/alien_breath.ogg' },
  { id: '0x03', title: 'VOID_EMISSION.flac', url: 'https://actions.google.com/sounds/v1/science_fiction/spaceship_engine.ogg' }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md border-2 border-cyan-500 bg-black/80 p-4 shadow-[0_0_15px_rgba(0,255,255,0.3)] relative overflow-hidden tear">
      {/* Decorative corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-4 border-l-4 border-fuchsia-500"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-4 border-r-4 border-fuchsia-500"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-4 border-l-4 border-fuchsia-500"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-4 border-r-4 border-fuchsia-500"></div>

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop={false}
      />

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-fuchsia-500 mb-1 tracking-widest animate-pulse">AUDIO_SUBSYSTEM</p>
            <h3 className="text-cyan-400 text-xl glitch" data-text={TRACKS[currentTrack].title}>
              {TRACKS[currentTrack].title}
            </h3>
            <p className="text-sm text-cyan-700 mt-1">TRACK {currentTrack + 1} OF {TRACKS.length}</p>
          </div>
          <div className="text-fuchsia-500 text-sm font-bold">
            {isPlaying ? <span className="glitch" data-text="[ ACTIVE ]">[ ACTIVE ]</span> : '[ IDLE ]'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-3 w-full bg-cyan-900/50 relative border border-cyan-900">
          <div
            className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
          {/* Playhead glitch effect */}
          <div 
            className="absolute top-0 h-full w-1 bg-fuchsia-500 shadow-[0_0_5px_rgba(255,0,255,1)]"
            style={{ left: `calc(${progress}% - 2px)` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex gap-4">
            <button onClick={prevTrack} className="text-cyan-500 hover:text-fuchsia-500 transition-colors cursor-pointer">
              <SkipBack size={24} />
            </button>
            <button onClick={togglePlay} className="text-cyan-400 hover:text-fuchsia-400 transition-colors shadow-[0_0_10px_rgba(0,255,255,0.2)] cursor-pointer">
              {isPlaying ? <Pause size={28} /> : <Play size={28} />}
            </button>
            <button onClick={nextTrack} className="text-cyan-500 hover:text-fuchsia-500 transition-colors cursor-pointer">
              <SkipForward size={24} />
            </button>
          </div>
          <button onClick={toggleMute} className="text-cyan-700 hover:text-cyan-400 transition-colors cursor-pointer">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
