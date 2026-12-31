import { MusicButton } from "@/components/MusicButton";
import { Omikuji } from "@/components/Omikuji";

const quotes = [
  "Believe it!",
  "Hard work is worthless for those that don't believe in themselves.",
  "If you don't like your destiny, don't accept it. Instead, have the courage to change it the way you want it to be!",
  "When you give up, your dreams and everything else, they're gone.",
  "People's lives don't end when they die, it ends when they lose faith.",
  "The moment people come to know love, they run the risk of carrying hate.",
];

export default function Home() {
  return (
    <main className="relative grid min-h-dvh place-items-center px-5 pt-28 pb-12 sm:px-8">
      {/* Shrine plaque */}
      <h1 className="absolute top-5 left-5 border border-gold/60 bg-lacquer px-2 py-3 text-lg tracking-[0.25em] text-gold [text-orientation:upright] [writing-mode:vertical-rl] sm:top-8 sm:left-8">
        NARUTO
      </h1>
      <div className="absolute top-5 right-5 sm:top-8 sm:right-8">
        <MusicButton />
      </div>

      <Omikuji quotes={quotes} />
    </main>
  );
}
