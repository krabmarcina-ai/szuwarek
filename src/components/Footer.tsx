import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0C4A6E] text-white">

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 grid md:grid-cols-3 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <svg viewBox="0 0 36 36" className="w-10 h-10" fill="none">
              <path d="M4 26c5-8 14-8 18 0s9 8 9 0" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M4 21c5-8 14-8 18 0s9 8 9 0" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
              <path d="M18 6 L18 22 M11 11 L18 6 L25 11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-[family-name:var(--font-barlow-condensed)] font-black text-3xl uppercase tracking-widest">
              Szuwarek
            </span>
          </div>
          <p className="font-[family-name:var(--font-barlow)] text-sky-300 text-sm leading-relaxed max-w-xs">
            Wypożyczalnia kajaków i rowerków wodnych w sercu Puszczy Zielonka — Złotniczki 12, Pobiedziska.
          </p>
          <div className="mt-6 flex gap-3">
            {/* Facebook */}
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0EA5E9] flex items-center justify-center transition-colors duration-200 cursor-pointer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0EA5E9] flex items-center justify-center transition-colors duration-200 cursor-pointer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl uppercase tracking-wider mb-5 text-white">
            Nawigacja
          </h4>
          <ul className="space-y-3 font-[family-name:var(--font-barlow)] text-sky-300 text-sm">
            {[
              ["#oferta", "Oferta"],
              ["#jak-to-dziala", "Jak to działa"],
              ["#opinie", "Opinie klientów"],
              ["#kontakt", "Kontakt i lokalizacja"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-[#0EA5E9] group-hover:bg-[#38BDF8] transition-colors" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-[family-name:var(--font-barlow-condensed)] font-bold text-xl uppercase tracking-wider mb-5 text-white">
            Dane kontaktowe
          </h4>
          <div className="space-y-4 font-[family-name:var(--font-barlow)] text-sky-300 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#38BDF8] flex-shrink-0 mt-0.5" />
              <span>Złotniczki 12<br/>62-010 Pobiedziska, Puszcza Zielonka</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
              <a href="tel:+48663524788" className="hover:text-white transition-colors cursor-pointer">663 524 788</a>
              <span className="text-sky-500">·</span>
              <a href="tel:+48667203057" className="hover:text-white transition-colors cursor-pointer">667 203 057</a>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#38BDF8] flex-shrink-0 mt-0.5" />
              <span>Codziennie 9:00–20:00<br/>Sezon: Maj–Wrzesień</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-barlow)] text-sky-400 text-sm">
            © {new Date().getFullYear()} Szuwarek — Złotniczki k. Poznania
          </p>
          <p className="font-[family-name:var(--font-barlow)] text-sky-500 text-xs">
            Kajaki i rowerki wodne · Puszcza Zielonka
          </p>
        </div>
      </div>
    </footer>
  );
}
