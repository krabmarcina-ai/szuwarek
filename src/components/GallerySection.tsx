"use client";

import { useScrollReveal } from "@/lib/hooks";

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    alt: "Kajaki na jeziorze o wschodzie słońca",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1572980762268-6adfb851cf80?w=600&q=80",
    alt: "Kajakarz na spokojnej wodzie",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Widok z kajaka na jezioro",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    alt: "Rower wodny na jeziorze",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551524163-d2d94e3f0c3a?w=600&q=80",
    alt: "Rodzina na wodzie",
    span: "",
  },
];

export default function GallerySection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.2);

  return (
    <section className="py-28 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className="text-center mb-14"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          <span className="inline-block font-[family-name:var(--font-barlow)] text-[#0EA5E9] text-sm tracking-[0.4em] uppercase mb-4">
            Zdjęcia
          </span>
          <h2 className="font-[family-name:var(--font-barlow-condensed)] font-black text-6xl md:text-7xl text-[#0C4A6E] uppercase">
            Galeria
          </h2>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-52">
          {PHOTOS.map((photo, i) => {
            const { ref, isVisible } = useScrollReveal(0.1);
            return (
              <div
                key={i}
                ref={ref as React.RefObject<HTMLDivElement>}
                className={`${photo.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "scale(1)" : "scale(0.93)",
                  transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C4A6E]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 text-white font-[family-name:var(--font-barlow-condensed)] font-bold uppercase tracking-wide text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.alt}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
