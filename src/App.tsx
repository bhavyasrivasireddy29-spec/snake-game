import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';

export default function App() {
  return (
    <div id="app-root" className="flex flex-col w-screen min-h-screen bg-[#050505] text-[#ffffff] font-mono overflow-hidden">
      
      {/* Top bar container */}
      <div id="top-bar" className="h-[60px] border-b border-[#00ff9d] flex justify-between items-center px-10 shadow-[0_0_15px_rgba(0,255,157,0.3)] shrink-0">
        <div className="text-[1.2rem] font-bold tracking-[4px] uppercase text-[#00ff9d]">
          Synth//Snake v1.0
        </div>
      </div>

      <div id="main-layout" className="flex-1 grid grid-cols-[280px_1fr] w-full h-[calc(100vh-160px)]">
        {/* Sidebar */}
        <div id="sidebar" className="border-r border-[rgba(0,255,157,0.1)] bg-[#0a0a0a] p-[30px] flex flex-col gap-[20px] shrink-0 h-full">
          <div className="text-[0.7rem] uppercase text-[#666666] tracking-[2px] mb-[10px]">
            Current Playlist
          </div>
          {TRACKS.map((track, i) => (
            <div key={i} className={`p-[15px] border border-transparent transition-all duration-200 cursor-default ${i === 0 ? 'border-[#00ff9d] bg-[rgba(0,255,157,0.05)]' : ''}`}>
              <div className="text-[0.9rem] mb-[4px] truncate">{track.title}</div>
              <div className="text-[0.7rem] text-[#666666] truncate">{track.artist}</div>
            </div>
          ))}
          <div className="mt-auto text-[0.6rem] text-[#666666] leading-[1.5]">
            SYSTEM STATUS: OPTIMAL<br/>
            DRIVE: NEON_SYNTH_01<br/>
            BITRATE: 320KBPS
          </div>
        </div>

        {/* Game Viewport */}
        <div id="game-viewport" className="flex-1 flex justify-center items-center relative overflow-hidden h-full"
          style={{ background: 'radial-gradient(circle at center, #111 0%, #050505 100%)' }}
        >
          <SnakeGame />
        </div>
      </div>

      {/* Player bar */}
      <div id="player-bar" className="h-[100px] shrink-0 flex items-center justify-center p-0 border-t border-[#00ff9d] bg-[#0a0a0a] w-full">
        <MusicPlayer />
      </div>

    </div>
  );
}
