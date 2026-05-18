const sponsors = [
  {
    name: "Sponsor 1",
    logo: "/assets/inter-logo.png",
  },
  {
    name: "Sponsor 2",
    logo: "/assets/inter-logo.png",
  },
  {
    name: "Sponsor 3",
    logo: "/assets/inter-logo.png",
  },
  {
    name: "Sponsor 4",
    logo: "/assets/inter-logo.png",
  },
  {
    name: "Sponsor 5",
    logo: "/assets/inter-logo.png",
  },
  {
    name: "Sponsor 6",
    logo: "/assets/inter-logo.png",
  },
];
export default function AboutSponsorSliderSection() {
  const track = [...sponsors, ...sponsors];
  return (
    <section className="py-10 border-y border-white/5 bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <span className="font-mono text-gray-light/20 text-[10px] tracking-[0.5em] uppercase">
          Apoiadores & Parceiros
        </span>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Left/right fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-linear-to-r from-navy to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-linear-to-l from-navy to-transparent pointer-events-none" />

        <div
          className="flex items-center gap-12 w-max"
          style={{
            animation: "scroll-sponsors 30s linear infinite",
          }}
        >
          {track.map((sponsor, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-28 h-16 opacity-30 hover:opacity-70 transition-opacity duration-300 shrink-0"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-sponsors {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
