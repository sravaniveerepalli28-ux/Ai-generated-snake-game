import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-mono flex flex-col items-center justify-center p-4 relative">
      {/* Global Scanlines & Noise */}
      <div className="scanlines"></div>
      <div className="static-noise"></div>

      {/* Background decorative elements */}
      <div className="absolute top-4 left-4 text-sm text-cyan-800 opacity-70 hidden md:block">
        <p className="animate-pulse">SYS.VER: 9.4.22_BETA</p>
        <p>MEM: 0x00FF2A</p>
        <p>STATUS: <span className="text-fuchsia-500">UNSTABLE</span></p>
      </div>

      <div className="absolute bottom-4 right-4 text-sm text-fuchsia-800 opacity-70 text-right hidden md:block">
        <p>NEURAL_LINK: <span className="text-cyan-500">ESTABLISHED</span></p>
        <p>LATENCY: 12ms</p>
        <p className="glitch" data-text="WARNING: DATA_CORRUPTION">WARNING: DATA_CORRUPTION</p>
      </div>

      <header className="mb-8 text-center z-10 w-full mt-10">
        <h1 className="text-5xl md:text-7xl font-bold glitch text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500" data-text="NEURAL_SNAKE_OS">
          NEURAL_SNAKE_OS
        </h1>
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="text-fuchsia-500 text-lg tracking-[0.3em]">SCORE_REGISTER:</span>
          <span className="text-3xl text-cyan-300 shadow-[0_0_10px_rgba(0,255,255,0.5)] px-3 py-1 border border-cyan-800 bg-black/50">
            {score.toString().padStart(5, '0')}
          </span>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row gap-8 items-center justify-center w-full max-w-6xl z-10">
        <div className="flex-1 flex justify-center w-full">
          <SnakeGame onScore={setScore} />
        </div>

        <div className="flex-1 flex flex-col gap-6 w-full items-center lg:items-start">
          <div className="w-full max-w-md border border-fuchsia-900 bg-black/60 p-4 text-sm text-cyan-600 shadow-[0_0_10px_rgba(255,0,255,0.1)] relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-fuchsia-500/20 animate-pulse"></div>
            <p className="text-fuchsia-500 mb-2 text-lg glitch" data-text=">> DIRECTIVES:">&gt;&gt; DIRECTIVES:</p>
            <ul className="list-none space-y-2">
              <li>&gt; USE [W,A,S,D] OR [ARROWS] TO NAVIGATE</li>
              <li>&gt; CONSUME MAGENTA DATA PACKETS</li>
              <li>&gt; AVOID SYSTEM WALLS AND SELF-INTERSECTION</li>
              <li>&gt; PRESS [SPACE] TO PAUSE EXECUTION</li>
            </ul>
          </div>

          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
