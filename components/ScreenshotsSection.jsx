"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const screenshots = [
  { src: "/screenshot.webp", alt: "screenshot" },
  { src: "/screenshot%201.webp", alt: "screenshot 1" },
  { src: "/screenshot%202.webp", alt: "screenshot 2" },
  { src: "/screenshot%203.webp", alt: "screenshot 3" },
  { src: "/screenshot%204.webp", alt: "screenshot 4" },
  { src: "/screenshot%205.webp", alt: "screenshot 5" },
  { src: "/screenshot%206.webp", alt: "screenshot 6" },
  { src: "/screenshot%207.webp", alt: "screenshot 7" },
  { src: "/screenshot%208.webp", alt: "screenshot 8" },
];

export default function ScreenshotsSection() {
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <section  id= "screen-shots"className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <style jsx>{`
        .green-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #58cc02 #f4fbef;
        }
        .green-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .green-scrollbar::-webkit-scrollbar-track {
          background: #f4fbef;
          border-radius: 9999px;
        }
        .green-scrollbar::-webkit-scrollbar-thumb {
          background: #58cc02;
          border-radius: 9999px;
        }
        .green-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #46a302;
        }
      `}</style>

      <div className="mb-6 flex items-end justify-between border-b border-slate-200 pb-2.5 text-left">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-3xl">
            Screen<span className="text-[#58CC02]">shots</span>
          </h2>
          <div className="mt-2 h-[3px] w-14 bg-[#58CC02]" />
        </div>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll left"
          className="absolute top-1/2 -left-3 z-10 hidden -translate-y-1/2 rounded-lg border border-[#58CC02]/40 bg-white p-2 text-[#1E1E1C] shadow-xs transition hover:border-[#58CC02] hover:text-[#46A302] sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="green-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3"
        >
          {screenshots.map((item) => (
            <figure
              key={item.alt}
              className="w-60 shrink-0 snap-start rounded-lg border border-[#58CC02]/35 bg-white p-2.5 ring-1 ring-[#58CC02]/15 sm:w-64"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="mx-auto max-h-[460px] w-full rounded-md object-contain"
              />
            </figure>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll right"
          className="absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 rounded-lg border border-[#58CC02]/40 bg-white p-2 text-[#1E1E1C] shadow-xs transition hover:border-[#58CC02] hover:text-[#46A302] sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}