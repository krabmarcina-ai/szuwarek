"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useScrollY, useCountUp, useScrollReveal } from "@/lib/hooks";

const BUBBLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${5 + Math.random() * 90}%`,
  size: `${4 + Math.random() * 10}px`,
  duration: `${10 + Math.random() * 20}s`,
  delay: `${Math.random() * 12}s`,
  drift: `${(Math.random() - 0.5) * 100}px`,
}));

const HEADLINE = ["Wyrusz", "na wodę"];

export default function HeroSection() {
  const scrollY = useScrollY();
  const [mounted, setMounted] = useState(false);
  const [lineVisible, setLineVisible] = useState([false, false]);
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal(0.3);

  const count1 = useCountUp(500, 2000, statsVisible);
  const count2 = useCountUp(15, 1500, statsVisible);

  useEffect(() => {
    setMounted(true);
    const timers = HEADLINE.map((_, i) =>
      setTimeout(() => {
        setLineVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, 400 + i * 350)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const parallaxY = scrollY * 0.3;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* Background photo — kayaking on lake */}
      <div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80')",
          transform: `translateY(${parallaxY}px) scale(1.12)`,
        }}
        role="img"
        aria-label="Kajak na spokojnym jeziorze"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C4A6E]/80 via-[#0369A1]/60 to-[#0C4A6E]/90" />

      {/* Animated water wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none">
        <div className="animate-wave flex" style={{ width: "200%", height: "100%" }}>
          <svg viewBox="0 0 1440 80" className="w-1/2 h-full flex-shrink-0" preserveAspectRatio="none" fill="none">
            <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,0 1440,40 L1440,80 L0,80 Z" fill="rgba(240,249,255,0.15)"/>
          </svg>
          <svg viewBox="0 0 1440 80" className="w-1/2 h-full flex-shrink-0" preserveAspectRatio="none" fill="none">
            <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,0 1440,40 L1440,80 L0,80 Z" fill="rgba(240,249,255,0.15)"/>
          </svg>
        </div>
      </div>

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/6 w-96 h-96 rounded-full pointer-events-none animate-orb"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(50px)" }} />
      <div className="absolute bottom-1/3 right-1/5 w-80 h-80 rounded-full pointer-events-none animate-orb"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)", filter: "blur(60px)", animationDelay: "4s" }} />

      {/* Floating bubbles */}
      {mounted && BUBBLES.map((b) => (
        <span
          key={b.id}
          className="bubble"
          style={{
            left: b.left,
            bottom: 0,
            width: b.size,
            height: b.size,
            "--duration": b.duration,
            "--delay": b.delay,
            "--drift": b.drift,
          } as React.CSSProperties}
        />
      ))}

      {/* Water ripple decorations */}
      <div className="absolute bottom-20 right-12 pointer-events-none hidden lg:block">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 water-ripple" style={{ animationDelay: "0s" }} />
          <div className="absolute inset-2 water-ripple" style={{ animationDelay: "0.8s" }} />
          <div className="absolute inset-4 water-ripple" style={{ animationDelay: "1.6s" }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full">

        {/* Overline */}
        <p
          className="text-[#38BDF8] font-[family-name:var(--font-barlow)] text-xs tracking-[0.5em] uppercase mb-6"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.2s forwards" }}
        >
          Złotniczki 12, Puszcza Zielonka — sezon maj–wrzesień
        </p>

        {/* Main headline */}
        <h1 className="font-[family-name:var(--font-barlow-condensed)] leading-none mb-6 select-none">
          {HEADLINE.map((line, i) => (
            <span
              key={i}
              className={`block font-black uppercase ${
                i === 1
                  ? "text-6xl md:text-9xl lg:text-[10rem] animate-water-text"
                  : "text-6xl md:text-9xl lg:text-[10rem] text-white"
              }`}
              style={{
                opacity: lineVisible[i] ? 1 : 0,
                transform: lineVisible[i] ? "translateY(0)" : "translateY(60px)",
                transition: "opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              {line}
            </span>
          ))}
        </h1>

        {/* Divider */}
        <div
          className="flex items-center justify-center gap-4 mb-6"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 1s forwards" }}
        >
          <div className="h-px w-16 bg-[#38BDF8] opacity-60" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
          <p className="text-sky-200 text-xs tracking-[0.35em] uppercase font-[family-name:var(--font-barlow)]">
            Kajaki · Rowerki wodne · Puszcza Zielonka
          </p>
          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
          <div className="h-px w-16 bg-[#38BDF8] opacity-60" />
        </div>

        {/* Subtext */}
        <p
          className="text-sky-100/80 font-[family-name:var(--font-barlow)] text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-10"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 1.2s forwards" }}
        >
          Wypożycz kajak lub rowerek wodny i odkryj piękno Puszczy Zielonka.
          Jesteśmy w samym sercu natury — Złotniczki 12, Pobiedziska.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 1.4s forwards" }}
        >
          <a
            href="#oferta"
            className="group relative inline-flex items-center gap-2 px-10 py-4 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-[family-name:var(--font-barlow-condensed)] font-bold text-xl uppercase tracking-widest rounded-full transition-all duration-200 cursor-pointer shadow-2xl shadow-orange-600/30 hover:shadow-orange-600/50 hover:scale-105 animate-pulse-ring"
          >
            <span>Sprawdź ofertę</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#jak-to-dziala"
            className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/40 hover:border-white/80 text-white font-[family-name:var(--font-barlow-condensed)] font-semibold text-xl uppercase tracking-widest rounded-full transition-all duration-200 cursor-pointer hover:bg-white/10 backdrop-blur-sm"
          >
            Jak to działa?
          </a>
        </div>

        {/* Stats */}
        <div
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className="flex items-center justify-center gap-8 md:gap-16"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 1.6s forwards" }}
        >
          <div className="text-center">
            <div className="font-[family-name:var(--font-barlow-condensed)] font-black text-5xl text-white">
              {statsVisible ? count1 : 0}+
            </div>
            <div className="text-sky-300 text-xs tracking-widest uppercase font-[family-name:var(--font-barlow)] mt-1">zadowolonych klientów</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="font-[family-name:var(--font-barlow-condensed)] font-black text-5xl text-white">
              {statsVisible ? count2 : 0}+
            </div>
            <div className="text-sky-300 text-xs tracking-widest uppercase font-[family-name:var(--font-barlow)] mt-1">jednostek sprzętu</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="font-[family-name:var(--font-barlow-condensed)] font-black text-5xl text-white">
              5★
            </div>
            <div className="text-sky-300 text-xs tracking-widest uppercase font-[family-name:var(--font-barlow)] mt-1">średnia ocen</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#oferta"
        className="absolute bottom-8 left-1/2 flex flex-col items-center gap-2 text-sky-300 hover:text-white transition-colors duration-200 cursor-pointer animate-scroll-pulse"
        aria-label="Przewiń w dół"
      >
        <span className="font-[family-name:var(--font-barlow)] text-[10px] tracking-[0.4em] uppercase">Odkryj</span>
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
}
