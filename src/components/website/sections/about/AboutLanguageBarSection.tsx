const words = [
  { word: "Play", lang: "EN", translation: "Jogar" },
  { word: "Parler", lang: "FR", translation: "Falar" },
  { word: "Jugar", lang: "ES", translation: "Jogar" },
  { word: "Learn", lang: "EN", translation: "Aprender" },
  { word: "Spielen", lang: "DE", translation: "Jogar" },
  { word: "Hablar", lang: "ES", translation: "Falar" },
  { word: "Together", lang: "EN", translation: "Juntos" },
  { word: "Apprendre", lang: "FR", translation: "Aprender" },
  { word: "Ganar", lang: "ES", translation: "Ganhar" },
  { word: "Speak", lang: "EN", translation: "Falar" },
  { word: "Lernen", lang: "DE", translation: "Aprender" },
  { word: "Jouer", lang: "FR", translation: "Jogar" },
];

const track = [...words, ...words];

export default function AboutLanguageBarSection() {
  return (
    <section className="py-6 bg-primary overflow-hidden">
      <div
        className="flex items-center gap-0 w-max"
        style={{ animation: "scroll-lang 40s linear infinite" }}
      >
        {track.map((item, i) => (
          <div key={i} className="flex items-center gap-0 shrink-0">
            <div className="group relative flex items-baseline gap-1.5 px-5">
              {/* Foreign word */}
              <span className="font-heading text-base font-bold text-secondary tracking-wider uppercase">
                {item.word}
              </span>
              {/* Lang tag */}
              <span className="font-mono text-[9px] text-secondary/40 tracking-widest uppercase">
                [{item.lang}]
              </span>
              {/* Tooltip: shows translation on hover */}
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-secondary text-primary font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.translation}
              </span>
            </div>
            {/* Divider dot */}
            <span className="text-secondary/30 font-bold text-xs">·</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll-lang {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
