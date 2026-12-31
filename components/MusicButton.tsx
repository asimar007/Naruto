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
        onClick={toggleAudio}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="absolute right-4 top-4 z-20 cursor-pointer touch-manipulation rounded-full bg-orange-500/80 p-2.5 transition-transform duration-200 hover:scale-110 hover:bg-orange-500 active:scale-95"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isPlaying ? (
            <>
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </>
          ) : (
            <polygon points="5 3 19 12 5 21 5 3" />
          )}
        </svg>
      </button>
    </>
  );
}
