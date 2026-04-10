"use client";

import { MapPin, Phone, Clock, Mail, ExternalLink } from "lucide-react";
import { useScrollReveal } from "@/lib/hooks";

const HOURS = [
  { day: "Poniedziałek – Piątek", time: "10:00 – 19:00" },
  { day: "Sobota", time: "9:00 – 20:00", highlight: true },
  { day: "Niedziela", time: "9:00 – 20:00", highlight: true },
  { day: "Sezon", time: "Maj – Wrzesień" },
];

export default function ContactSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.2);
  const { ref: infoRef, isVisible: infoVisible } = useScrollReveal(0.15);
  const { ref: mapRef, isVisible: mapVisible } = useScrollReveal(0.1);

  return (
    <section id="kontakt" className="py-28 px-4 md:px-8 bg-[#F0F9FF] relative overflow-hidden">

      {/* Background accent */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-[#0C4A6E] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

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
            Znajdź nas
          </span>
          <h2 className="font-[family-name:var(--font-barlow-condensed)] font-black text-6xl md:text-7xl text-[#0C4A6E] uppercase mb-4">
            Kontakt
          </h2>
          <p className="font-[family-name:var(--font-barlow)] text-slate-500 text-lg max-w-lg mx-auto">
            Jesteśmy w sercu Puszczy Zielonka. Przyjedź, zadzwoń lub napisz — zawsze chętnie pomożemy.
          </p>
        </div>

        {/* Main card grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Info column */}
          <div
            ref={infoRef as React.RefObject<HTMLDivElement>}
            className="space-y-5"
            style={{
              opacity: infoVisible ? 1 : 0,
              transform: infoVisible ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0EA5E9] transition-colors duration-300">
                <MapPin className="w-6 h-6 text-[#0EA5E9] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl text-[#0C4A6E] mb-1">Adres</div>
                <div className="font-[family-name:var(--font-barlow)] text-slate-600 leading-relaxed">
                  Złotniczki 12<br />
                  62-010 Pobiedziska<br />
                  <span className="text-[#0EA5E9] font-medium">Puszcza Zielonka</span>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316] transition-colors duration-300">
                <Phone className="w-6 h-6 text-[#F97316] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl text-[#0C4A6E] mb-1">Telefon</div>
                <a
                  href="tel:+48663524788"
                  className="font-[family-name:var(--font-barlow)] font-semibold text-xl text-[#0EA5E9] hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  663 524 788
                </a>
                <div className="font-[family-name:var(--font-barlow)] text-slate-400 text-sm mt-0.5">lub <a href="tel:+48667203057" className="hover:text-[#0EA5E9] transition-colors cursor-pointer">667 203 057</a> · SMS też działa</div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0EA5E9] transition-colors duration-300">
                <Mail className="w-6 h-6 text-[#0EA5E9] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl text-[#0C4A6E] mb-1">Email</div>
                <a
                  href="mailto:szuwarek.kajaki@interia.pl"
                  className="font-[family-name:var(--font-barlow)] text-[#0EA5E9] hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  szuwarek.kajaki@interia.pl
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0EA5E9] transition-colors duration-300">
                  <Clock className="w-6 h-6 text-[#0EA5E9] group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <div className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl text-[#0C4A6E] mb-3">Godziny otwarcia</div>
                  <div className="space-y-2">
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between items-center font-[family-name:var(--font-barlow)] text-sm">
                        <span className="text-slate-500">{h.day}</span>
                        <span className={`font-semibold ${h.highlight ? "text-[#0EA5E9]" : "text-[#0C4A6E]"}`}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div
              className="rounded-2xl p-6 text-white"
              style={{ background: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)" }}
            >
              <div className="font-[family-name:var(--font-barlow-condensed)] font-black text-2xl uppercase mb-2">Rezerwacja</div>
              <p className="font-[family-name:var(--font-barlow)] text-sky-100 text-sm mb-4">
                Zarezerwuj sprzęt telefonicznie lub pojaw się na miejscu. Sprzęt dla grup prosimy rezerwować z wyprzedzeniem.
              </p>
              <a
                href="tel:+48663524788"
                className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-[family-name:var(--font-barlow-condensed)] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-200 cursor-pointer hover:scale-105 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                663 524 788
              </a>
              <a
                href="tel:+48667203057"
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-[family-name:var(--font-barlow-condensed)] font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full transition-all duration-200 cursor-pointer text-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                667 203 057
              </a>
            </div>
          </div>

          {/* Map */}
          <div
            ref={mapRef as React.RefObject<HTMLDivElement>}
            style={{
              opacity: mapVisible ? 1 : 0,
              transform: mapVisible ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.9s cubic-bezier(0.22,1,0.36,1) 0.15s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.15s",
            }}
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl h-full min-h-96 relative">
              {/* Aerial photo as map placeholder */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80')" }}
              />
              <div className="absolute inset-0 bg-[#0C4A6E]/40 backdrop-blur-[1px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl mx-6">
                  <div className="w-14 h-14 rounded-full bg-[#0EA5E9] flex items-center justify-center mx-auto mb-4 animate-pulse-ring">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div className="font-[family-name:var(--font-barlow-condensed)] font-black text-2xl text-[#0C4A6E] uppercase mb-1">
                    Szuwarek
                  </div>
                  <div className="font-[family-name:var(--font-barlow)] text-slate-500 text-sm mb-4">
                    Złotniczki 12, Pobiedziska
                  </div>
                  <a
                    href="https://maps.google.com/?q=Złotniczki+12+Pobiedziska"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-[family-name:var(--font-barlow-condensed)] font-bold text-sm uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors duration-200 cursor-pointer"
                  >
                    Otwórz w Mapach
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
