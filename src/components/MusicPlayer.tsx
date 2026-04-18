import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, VolumeX } from 'lucide-react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const track = TRACKS[currentTrack];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log('Autoplay prevented:', e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => {
        console.log('Autoplay prevented:', e);
        setIsPlaying(false);
      });
    }
  }, [currentTrack]);

  return (
    <div id="music-player-container" className="flex items-center justify-between px-10 h-full w-full max-w-full bg-transparent border-none">
      <audio 
        id="audio-element"
        ref={audioRef} 
        src={track.url} 
        onEnded={nextTrack}
        autoPlay={isPlaying}
      />

      <div id="track-info" className="flex items-center gap-5 w-[300px] shrink-0">
        <div className="w-[60px] h-[60px] rounded-[4px]" style={{ background: 'linear-gradient(45deg, #00ff9d, #0062ff)' }} />
        <div>
          <div className="text-[0.9rem] mb-1 text-[#ffffff]">{track.title}</div>
          <div className="text-[0.7rem] text-[#666666]">{track.artist}</div>
        </div>
      </div>

      <div id="playback-controls" className="flex items-center gap-[30px] shrink-0">
        <button 
          id="prev-track-btn"
          onClick={prevTrack}
          className="bg-transparent border border-[#00ff9d] text-[#00ff9d] p-[10px] cursor-pointer rounded-full w-[40px] h-[40px] flex items-center justify-center hover:bg-[#00ff9d]/10 transition-colors"
        >
          <SkipBack className="w-4 h-4 fill-current" />
        </button>
        <button 
          id="toggle-play-btn"
          onClick={togglePlay}
          className="bg-[#00ff9d] text-[#050505] p-[10px] cursor-pointer rounded-full w-[54px] h-[54px] flex items-center justify-center hover:bg-[#00ff9d]/80 transition-colors"
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-1 fill-current" />}
        </button>
        <button 
          id="next-track-btn"
          onClick={nextTrack}
          className="bg-transparent border border-[#00ff9d] text-[#00ff9d] p-[10px] cursor-pointer rounded-full w-[40px] h-[40px] flex items-center justify-center hover:bg-[#00ff9d]/10 transition-colors"
        >
          <SkipForward className="w-4 h-4 fill-current" />
        </button>
      </div>

      <div id="volume-controls" className="flex-1 flex items-center gap-4 mx-10">
        {/* We use the target progress bar styling for our volume control to preserve original functionality while looking thematic */}
        <button id="mute-toggle-btn" onClick={() => setIsMuted(!isMuted)} className="text-[#666666] hover:text-[#00ff9d] transition-colors shrink-0">
          {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <div id="volume-slider-container" className="relative h-[4px] bg-[#222222] rounded-[2px] flex-1 flex items-center">
          <input 
            id="volume-slider"
            type="range" 
            min="0" 
            max="1" 
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="bg-[#00ff9d] shadow-[0_0_10px_#00ff9d] h-full" 
            style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
