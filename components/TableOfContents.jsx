"use client";

import { useState, useEffect } from "react";

const tocItems = [
  { id: "what-is-duolingo-plus-apk", label: "What Is Duolingo Plus APK?" },
  { id: "app-information", label: "App Information" },
  { id: "key-features", label: "Key Features" },
  { id: "download-and-install", label: "Download & Install" },
  { id: "screen-shots", label: "Screenshots" },
  { id: "how-to-use", label: "How to Use the App" },
  { id: "whats-new", label: "What's New in 6.106.7" },
  { id: "faqs", label: "FAQs" },
  { id: "conclusion", label: "Conclusion" },
];

const NAVBAR_OFFSET = 96; // Sticky navbar ki height + thoda sa breathing room

export default function TableOfContents({ defaultActive = "what-is-duolingo-plus-apk" }) {
  const [activeId, setActiveId] = useState(defaultActive);

  useEffect(() => {
    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + NAVBAR_OFFSET + 44;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
          setActiveId(sections[i].id);
          return;
        }
      }
      setActiveId(defaultActive);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [defaultActive]);

  const handleNavClick = (e, id) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const y =
        target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <aside aria-label="On this page" className="lg:sticky lg:top-24">
      <p className="text-[11px] font-bold tracking-[0.14em] text-[#7A7975] uppercase">
        On This Page
      </p>

      <nav className="mt-4 border-l border-slate-200">
        <ul className="space-y-2.5">
          {tocItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id} className="relative">
                {/* Active Green Left Indicator */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.5px] top-0.5 h-4 w-[2.5px] rounded-full bg-[#58CC02]"
                  />
                )}

                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`block pl-4 text-[13.5px] leading-snug transition-colors ${
                    isActive
                      ? "font-semibold text-[#1E1E1C]"
                      : "font-normal text-[#7A7975] hover:text-[#1E1E1C]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
