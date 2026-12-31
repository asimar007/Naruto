import Image from "next/image";
import { MusicButton } from "./MusicButton";
import { QuoteCard } from "./QuoteCard";

const quotes = [
  "Believe it!",
  "Hard work is worthless for those that don't believe in themselves.",
  "If you don't like your destiny, don't accept it. Instead, have the courage to change it the way you want it to be!",
  "When you give up, your dreams and everything else, they're gone.",
  "People's lives don't end when they die, it ends when they lose faith.",
  "The moment people come to know love, they run the risk of carrying hate.",
];

export default function NarutoInspiration() {
  return (
    <div className="relative h-dvh overflow-hidden">
      {/* Background image, optimized by Next.js and darkened for readability */}
      <Image
        src="/naruto.webp"
        alt="Naruto in a dynamic pose"
        fill
        className="object-cover object-center brightness-60"
        sizes="100vw"
        preload
      />

      {/* Content layer */}
      <div className="absolute inset-0 z-10 flex flex-col p-4 sm:p-6 md:p-8">
        <MusicButton />

        {/* NARUTO badge */}
        <div
          className="slide-in mb-3 shrink-0 -rotate-12 self-start rounded-full bg-orange-500 px-3 py-1 sm:mb-4 sm:px-4 sm:py-2"
          style={{ "--slide-from": "-80px" } as React.CSSProperties}
        >
          <h1 className="text-xl font-bold leading-tight text-white drop-shadow-lg sm:text-2xl md:text-3xl lg:text-4xl">
            NARUTO
          </h1>
        </div>

        {/* Quotes: own scroll box, focusable so keyboard users can scroll it */}
        <div
          tabIndex={0}
          aria-label="Quotes"
          className="flex-1 overflow-y-auto overflow-x-hidden"
        >
          <div className="flex flex-col gap-4 py-2 pb-6 sm:gap-5">
            {quotes.map((quote, index) => (
              <QuoteCard key={index} quote={quote} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
