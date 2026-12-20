"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="group fixed right-4 bottom-4 z-40 inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#58CC02]/55 bg-gradient-to-b from-[#8CE043]/85 via-[#58CC02]/80 to-[#46A302]/85 text-white shadow-[0_3px_0_#46A302,inset_0_1px_1px_rgba(255,255,255,0.7)] backdrop-blur-md transition duration-200 hover:border-[#61E002] hover:shadow-[0_4px_14px_rgba(88,204,2,0.32),inset_0_1px_2px_rgba(255,255,255,0.85)] active:translate-y-0.5 active:shadow-none sm:right-6 sm:bottom-6"
    >
      {/* Top glass reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0.5 top-0 h-1/2 rounded-t-lg bg-gradient-to-b from-white/50 to-transparent"
      />
      <ChevronUp className="relative z-10 h-4 w-4 stroke-[2.5] drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]" />
    </button>
  );
}