"use client";

import { Check, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/lib/hooks";
import { useTilt } from "@/lib/hooks";

const kayakFeatures = [
  "Kajaki jednosobowe i dwuosobowe",
  "Wiosła i kamizelki ratunkowe w komplecie",
  "Krótki instruktaż bezpłatnie",
  "Mapy trasy i wskazówki bezpieczeństwa",
];

const bikeFeatures = [
  "2–4 osoby, w tym miejsce dla dzieci",
  "Opcja ze zjeżdżalnią wodną",
  "Bardzo stabilna konstrukcja",
  "Idealne dla osób bez doświadczenia",
];

function OfferCard({
  title,
  tagline,
  image,
  badge,
  badgeColor,
  features,
  price,
  delay,
}: {
  title: string;
  tagline: string;
  image: string;
  badge: string;
  badgeColor: string;
  features: string[];
  price: string;
  delay: string;
}) {
  const { ref: cardRef, isVisible } = useScrollReveal(0.15);
  const tilt = useTilt(6);

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}`,
      }}
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={tilt.style}
        className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
      >
        {/* Photo */}
        <div className="relative h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${image}')` }}
            role="img"
            aria-label={title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C4A6E]/80 via-transparent to-transparent" />
          <div className={`absolute top-4 right-4 ${badgeColor} text-white font-[family-name:var(--font-barlow-condensed)] font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg`}>
            {badge}
          </div>
          <div className="absolute bottom-4 left-5">
            <h3 className="font-[family-name:var(--font-barlow-condensed)] font-black text-4xl text-white uppercase tracking-wide">
              {title}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="font-[family-name:var(--font-barlow)] text-slate-600 leading-relaxed mb-6">
            {tagline}
          </p>

          <ul className="space-y-2.5 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 font-[family-name:var(--font-barlow)] text-slate-700">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-[#0EA5E9]" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-end justify-between pt-4 border-t border-slate-100">
            <div>
              <span className="font-[family-name:var(--font-barlow)] text-slate-400 text-sm">od</span>
              <span className="font-[family-name:var(--font-barlow-condensed)] font-black text-5xl text-[#0C4A6E]"> {price}</span>
              <span className="font-[family-name:var(--font-barlow)] text-slate-400 text-sm"> / godz.</span>
            </div>
            <a
              href="#kontakt"
              className="group/btn flex items-center gap-2 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-[family-name:var(--font-barlow-condensed)] font-bold text-sm uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-200 cursor-pointer hover:scale-105 shadow-lg shadow-sky-500/20"
            >
              Zarezerwuj
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OfferSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.2);

  return (
    <section id="oferta" className="py-28 px-4 md:px-8 bg-[#F0F9FF] relative overflow-hidden">

      {/* Decorative bg shape */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />

      <div className="max-w-6xl mx-auto">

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
            Co oferujemy
          </span>
          <h2 className="font-[family-name:var(--font-barlow-condensed)] font-black text-6xl md:text-7xl text-[#0C4A6E] uppercase mb-4">
            Nasza oferta
          </h2>
          <p className="font-[family-name:var(--font-barlow)] text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            Wybierz swój sposób na wodną przygodę. Mamy sprzęt dla każdego — od dzieci po dorosłych.
          </p>
          <div
            className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#0EA5E9] animate-draw-line"
            style={{ animationDelay: "0.3s" }}
          />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <OfferCard
            title="Kajaki"
            tagline="Jedynki i dwójki dla każdego poziomu. Idealne na wycieczki po jeziorze, rodzinne popołudnie lub aktywny wypad ze znajomymi."
            image="https://images.unsplash.com/photo-1572980762268-6adfb851cf80?w=900&q=80"
            badge="Bestseller"
            badgeColor="bg-[#F97316]"
            features={kayakFeatures}
            price="30 zł"
            delay="0s"
          />
          <OfferCard
            title="Rowery wodne"
            tagline="Stabilne i bezpieczne – idealne dla rodzin z dziećmi. Pedałujesz po spokojnej wodzie bez żadnego doświadczenia."
            image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80"
            badge="Rodzinne"
            badgeColor="bg-[#0EA5E9]"
            features={bikeFeatures}
            price="40 zł"
            delay="0.15s"
          />
        </div>

        {/* Pricing tiers banner */}
        <div
          className="mt-10 bg-[#0C4A6E] rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0C4A6E 0%, #0369A1 50%, #0C4A6E 100%)",
          }}
        >
          <div className="grid md:grid-cols-3 text-white">
            {[
              { value: "1–2 godz.", label: "Wycieczka", sub: "Idealna na popołudnie" },
              { value: "Cały dzień", label: "Pakiet dzienny", sub: "Oszczędź nawet 20%", highlight: true },
              { value: "10+ osób", label: "Grupy zorganizowane", sub: "Specjalne rabaty grupowe" },
            ].map((tier, i) => (
              <div
                key={i}
                className={`text-center px-8 py-10 ${
                  tier.highlight
                    ? "bg-white/10 border-x border-white/10"
                    : ""
                }`}
              >
                <div className={`font-[family-name:var(--font-barlow-condensed)] font-black text-4xl mb-1 ${tier.highlight ? "text-[#F97316]" : "text-[#38BDF8]"}`}>
                  {tier.value}
                </div>
                <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl uppercase mb-1">
                  {tier.label}
                </div>
                <div className="font-[family-name:var(--font-barlow)] text-sky-300 text-sm">
                  {tier.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
