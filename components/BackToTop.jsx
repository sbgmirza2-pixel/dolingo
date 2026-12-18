"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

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
      className="fixed right-4 bottom-4 z-40 inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#58CC02]/45 bg-white text-[#46A302] shadow-[0_2px_0_rgba(88,204,2,0.18)] transition hover:border-[#58CC02] hover:bg-[#F4FBEF] active:translate-y-0.5 active:shadow-none sm:right-6 sm:bottom-6"
    >
      <ArrowUp className="h-4 w-4 stroke-[2.2]" />
    </button>
  );
}