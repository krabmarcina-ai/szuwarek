"use client";

import { Star } from "lucide-react";
import { useScrollReveal } from "@/lib/hooks";

const TESTIMONIALS = [
  {
    name: "Anna K.",
    location: "Poznań",
    text: "Byliśmy tu z całą rodziną – dzieci zachwycone! Rower wodny ze zjeżdżalnią to hit lata. Miła, pomocna obsługa i sprzęt w doskonałym stanie. Na pewno wrócimy!",
    initials: "AK",
    color: "#0EA5E9",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&q=80",
  },
  {
    name: "Marek W.",
    location: "Mosina",
    text: "Świetne miejsce tuż pod Poznaniem! Spędziliśmy tu całą sobotę z grupą znajomych na kajakach. Ceny uczciwe, kajaki solidne, jezioro przepiękne. Polecam każdemu!",
    initials: "MW",
    color: "#F97316",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  },
  {
    name: "Zofia P.",
    location: "Luboń",
    text: "Przyszłam z koleżanką na kajaki po raz pierwszy w życiu. Pan od razu pokazał jak trzymać wiosło i którędy płynąć. Czułam się w pełni bezpiecznie. Wróciłam tydzień później!",
    initials: "ZP",
    color: "#0284C7",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  },
];

// Marquee logos / brands strip
const MARQUEE_ITEMS = [
  "Rodziny z dziećmi",
  "Grupy znajomych",
  "Imprezy firmowe",
  "Randki na wodzie",
  "Weekendowe wypady",
  "Urodziny na jeziorze",
  "Kajaki i rowery",
  "Złotniczki k. Poznania",
];

export default function TestimonialsSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.2);

  return (
    <section id="opinie" className="py-28 bg-[#F0F9FF] relative overflow-hidden">

      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 pointer-events-none animate-orb"
        style={{ background: "radial-gradient(circle, #0EA5E9, transparent)", filter: "blur(40px)" }} />
      <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-10 pointer-events-none animate-orb"
        style={{ background: "radial-gradient(circle, #38BDF8, transparent)", filter: "blur(30px)", animationDelay: "5s" }} />

      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className="text-center mb-16"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          <span className="inline-block font-[family-name:var(--font-barlow)] text-[#0EA5E9] text-sm tracking-[0.4em] uppercase mb-4">
            Co mówią klienci
          </span>
          <h2 className="font-[family-name:var(--font-barlow-condensed)] font-black text-6xl md:text-7xl text-[#0C4A6E] uppercase mb-4">
            Opinie
          </h2>

          {/* Stars row */}
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-7 h-7 text-[#F97316]" fill="#F97316" />
            ))}
          </div>
          <p className="font-[family-name:var(--font-barlow)] text-slate-500 text-lg">
            Ponad <strong className="text-[#0C4A6E]">500 zadowolonych klientów</strong> w każdym sezonie.
          </p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => {
            const { ref, isVisible } = useScrollReveal(0.15);
            return (
              <div
                key={t.name}
                ref={ref as React.RefObject<HTMLDivElement>}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden cursor-default"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
                  transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.12}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.12}s`,
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                  style={{ background: `linear-gradient(90deg, ${t.color}, ${t.color}80)` }}
                />

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} className="w-4 h-4 text-[#F97316]" fill="#F97316" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-[family-name:var(--font-barlow)] text-slate-600 leading-relaxed mb-6 italic text-[15px]">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-[#0C4A6E] text-lg">
                      {t.name}
                    </div>
                    <div className="font-[family-name:var(--font-barlow)] text-slate-400 text-sm">
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-20 py-5 bg-[#0C4A6E] overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6 font-[family-name:var(--font-barlow-condensed)] font-bold text-lg uppercase tracking-widest text-sky-300">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
