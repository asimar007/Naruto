"use client";

import { useRef, useState } from "react";

export function MusicButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // Rejected when the browser blocks playback; isPlaying follows the events.
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <>
      {/* Volume is baked into the file: iOS ignores audio.volume. */}
      <audio
        ref={audioRef}
        src="/naruto.m4a"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        aria-pressed={isPlaying}
        className={`grid size-12 cursor-pointer touch-manipulation place-items-center rounded-full border border-gold/60 shadow-[0_8px_18px_-6px_rgba(40,6,2,0.6)] transition-[translate,scale,background-color,color] duration-200 hover:-translate-y-0.5 active:scale-95 ${
          isPlaying ? "bg-gold text-lacquer" : "bg-lacquer text-gold"
        }`}
      >
        {/* Suzu shrine bell; it sways while the music plays */}
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={isPlaying ? "bell-sway" : ""}
        >
          <path d="M12 2.5v2.5" />
          <circle cx="12" cy="14" r="7" />
          <path d="M5.4 12h13.2" />
          <path d="M12 16.5v4.5" />
          <circle cx="12" cy="16.5" r="1.1" fill="currentColor" />
        </svg>
      </button>
    </>
  );
}
