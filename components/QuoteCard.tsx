const styles = [
  { justify: "", offset: "", color: "text-orange-400", rotation: "-rotate-3" },
  {
    justify: "justify-center",
    offset: "",
    color: "text-yellow-300",
    rotation: "",
  },
  {
    justify: "justify-end",
    offset: "",
    color: "text-red-400",
    rotation: "rotate-3",
  },
  // Offsets only on sm+ so nothing slides off a phone screen
  {
    justify: "",
    offset: "sm:translate-x-8",
    color: "text-amber-300",
    rotation: "-rotate-2",
  },
  {
    justify: "justify-end",
    offset: "sm:-translate-x-8",
    color: "text-orange-300",
    rotation: "rotate-2",
  },
];

export function QuoteCard({ quote, index }: { quote: string; index: number }) {
  const style = styles[index % styles.length];

  return (
    <div
      className={`slide-in flex w-full ${style.justify}`}
      style={
        {
          "--slide-from": index % 2 === 0 ? "-60px" : "60px",
          animationDelay: `${index * 0.15}s`,
        } as React.CSSProperties
      }
    >
      <div
        className={`w-[92%] sm:w-[75%] md:w-[62%] rounded-xl border border-white/15 bg-black/50 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] ${style.rotation} ${style.offset}`}
      >
        <div className="p-3 sm:p-4">
          <p
            className={`text-center font-bold italic leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] text-base sm:text-xl md:text-2xl lg:text-3xl ${style.color}`}
          >
            {quote}
          </p>
        </div>
      </div>
    </div>
  );
}
