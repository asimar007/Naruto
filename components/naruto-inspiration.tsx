"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { QuoteCard } from "./quote-card";

const quotes = [
  "Believe it!",
  "Hard work is worthless for those that don't believe in themselves.",
  "If you don't like your destiny, don't accept it. Instead, have the courage to change it the way you want it to be!",
  "When you give up, your dreams and everything else, they're gone.",
  "People's lives don't end when they die, it ends when they lose faith.",
  "The moment people come to know love, they run the risk of carrying hate.",
];

export default function NarutoInspiration() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
    if (audio.paused) {
      // Rejected when the browser blocks playback; isPlaying follows the events.
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden">
      {/* Background image — optimized by Next.js */}
      <Image
        src="/naruto.jpg"
        alt="Naruto in a dynamic pose"
        fill
        className="object-cover object-center brightness-75"
        sizes="100vw"
        preload
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-black/20" />

      {/* isPlaying tracks the element's own events, so it can't drift out of
          sync when play() is rejected by the browser. */}
      <audio
        ref={audioRef}
        src="/naruto.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Content layer */}
      <div className="absolute inset-0 z-10 flex flex-col p-4 sm:p-6 md:p-8">
        {/* Audio toggle */}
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

        {/* NARUTO badge */}
        <div
          className="slide-in mb-3 shrink-0 -rotate-12 self-start rounded-full bg-orange-500 px-3 py-1 sm:mb-4 sm:px-4 sm:py-2"
          style={{ "--slide-from": "-80px" } as React.CSSProperties}
        >
          <h1 className="text-xl font-bold leading-tight text-white drop-shadow-lg sm:text-2xl md:text-3xl lg:text-4xl">
            NARUTO
          </h1>
        </div>

        {/* Quotes — scrollable, no overflow clipping content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="flex flex-col gap-4 py-2 pb-6 sm:gap-5">
            {quotes.map((quote, index) => (
              <div
                key={index}
                className="slide-in"
                style={
                  {
                    "--slide-from": index % 2 === 0 ? "-60px" : "60px",
                    animationDelay: `${index * 0.15}s`,
                  } as React.CSSProperties
                }
              >
                <QuoteCard quote={quote} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
