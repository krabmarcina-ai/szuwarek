"use client";

import { Phone, Package, Smile } from "lucide-react";
import { useScrollReveal } from "@/lib/hooks";

const STEPS = [
  {
    icon: Phone,
    number: "01",
    title: "Zadzwoń lub przyjdź",
    description:
      "Skontaktuj się z nami telefonicznie lub po prostu przyjedź do nas w Złotniczkach. Żadnych skomplikowanych rezerwacji online.",
    color: "#0EA5E9",
  },
  {
    icon: Package,
    number: "02",
    title: "Wybierz sprzęt",
    description:
      "Kajak jednosobowy, dwuosobowy, rower wodny — dobierzemy sprzęt do Twoich potrzeb i poziomu doświadczenia.",
    color: "#0284C7",
  },
  {
    icon: Smile,
    number: "03",
    title: "Płyń i ciesz się!",
    description:
      "Odbierasz sprzęt, zakładasz kamizelkę i wypływasz na wodę. Wracasz kiedy chcesz. Prosto, szybko, bez stresu.",
    color: "#F97316",
  },
];

export default function HowItWorksSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.2);

  return (
    <section id="jak-to-dziala" className="py-28 px-4 md:px-8 bg-white relative overflow-hidden">

      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#0EA5E9]" />

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-3"
          style={{ background: "radial-gradient(circle, #E0F2FE 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className="text-center mb-20"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          <span className="inline-block font-[family-name:var(--font-barlow)] text-[#0EA5E9] text-sm tracking-[0.4em] uppercase mb-4">
            Proste i szybkie
          </span>
          <h2 className="font-[family-name:var(--font-barlow-condensed)] font-black text-6xl md:text-7xl text-[#0C4A6E] uppercase mb-4">
            Jak to działa?
          </h2>
          <p className="font-[family-name:var(--font-barlow)] text-slate-500 text-lg max-w-lg mx-auto">
            Trzy kroki dzielą Cię od wyjazdu na wodę.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">

          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px bg-gradient-to-r from-[#0EA5E9]/30 via-[#0284C7]/50 to-[#F97316]/30 pointer-events-none" />

          {STEPS.map((step, i) => {
            const { ref, isVisible } = useScrollReveal(0.2);
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                ref={ref as React.RefObject<HTMLDivElement>}
                className="relative text-center group"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(50px)",
                  transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.15}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.15}s`,
                }}
              >
                {/* Icon circle */}
                <div className="relative mx-auto mb-6 w-32 h-32 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    style={{ background: step.color }}
                  />
                  <div
                    className="absolute inset-3 rounded-full opacity-15 group-hover:opacity-25 transition-opacity duration-300"
                    style={{ background: step.color }}
                  />
                  <div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${step.color}20`, border: `2px solid ${step.color}40` }}
                  >
                    <Icon className="w-9 h-9" style={{ color: step.color }} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Number */}
                <div
                  className="font-[family-name:var(--font-barlow-condensed)] font-black text-7xl mb-2 select-none leading-none"
                  style={{ color: `${step.color}20` }}
                >
                  {step.number}
                </div>

                {/* Title */}
                <h3
                  className="font-[family-name:var(--font-barlow-condensed)] font-bold text-2xl text-[#0C4A6E] uppercase mb-3"
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-[family-name:var(--font-barlow)] text-slate-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom photo */}
        <div className="mt-20 rounded-3xl overflow-hidden relative h-64 md:h-80 shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C4A6E]/80 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div>
              <p className="font-[family-name:var(--font-barlow)] text-sky-200 text-sm tracking-widest uppercase mb-2">Gotowy?</p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] font-black text-4xl md:text-5xl text-white uppercase mb-4">
                Czekamy na Ciebie!
              </h3>
              <a
                href="tel:+48600000000"
                className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-[family-name:var(--font-barlow-condensed)] font-bold uppercase tracking-widest px-8 py-3 rounded-full transition-all duration-200 cursor-pointer hover:scale-105 shadow-xl shadow-orange-600/30"
              >
                <Phone className="w-4 h-4" />
                Zadzwoń teraz
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
