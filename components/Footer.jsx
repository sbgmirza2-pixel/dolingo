"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const languageLinks = [
  { label: "العربية", href: "#" },
  { label: "Español", href: "#" },
  { label: "Bahasa Indonesia", href: "#" },
  { label: "Português", href: "#" },
];

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="border-t border-slate-200/90 bg-[#F8FAF6] text-[#1E1E1C]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: Brand Summary + Monospace Spec Strip */}
          <div className="text-left md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-display text-2xl font-bold tracking-tight text-[#1E1E1C]"
            >
              <span>Duolingo</span>
              <span className="text-[#58CC02]">Plus</span>
            </Link>

            <p className="mt-3 max-w-md text-[14px] leading-[1.72] text-[#5C5B58]">
              Learn languages with daily lessons, fun activities, XP, Streaks, and
              Hearts. Discover Duolingo features, Android installation guides, and
              the latest app updates.
            </p>

            <p className="mt-4 font-mono text-[11.5px] tracking-wide text-[#7A7975]">
              Build v7.100.4 <span className="mx-1.5 text-[#58CC02]">•</span>{" "}
              Android 7.0+ <span className="mx-1.5 text-[#58CC02]">•</span>{" "}
              Size: 207.0 MB
            </p>
          </div>

          {/* Right: Quick Links + Languages */}
          <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-2 md:col-span-6 md:pl-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#46A302] uppercase">
                Quick Links
              </p>

              <nav
                aria-label="Quick links"
                className="mt-3.5 flex flex-col space-y-2.5"
              >
                {quickLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="w-fit text-[13.5px] font-medium text-[#5C5B58] transition-colors hover:text-[#46A302]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#46A302] uppercase">
                Other Languages
              </p>

              <div className="mt-3.5 flex flex-col items-start space-y-2">
                {languageLinks.map((lang) => (
                  <Link
                    key={lang.label}
                    href={lang.href}
                    className="rounded-none border border-[#58CC02]/35 bg-white px-3 py-1 text-[12.5px] font-semibold text-[#1E1E1C] transition-colors hover:border-[#58CC02] hover:bg-[#F4FBEF] hover:text-[#46A302]"
                  >
                    {lang.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Centered Copyright & Disclaimer */}
        <div className="mt-10 space-y-1.5 border-t border-slate-200/90 pt-6 text-center">
          <p className="text-[12px] text-[#7A7975]">
            © {year} Duolingo Plus Guide. All rights reserved.
          </p>
          <p className="mx-auto max-w-2xl text-[11.5px] leading-relaxed text-[#7A7975]">
            DuolingoPlus.net is an independent fan-made website and is not
            affiliated with or endorsed by Duolingo, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}