"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, PlayCircle, Share2, Mail } from "lucide-react";

const legalAndInfoLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "DMCA", href: "/dmca" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const socialLinks = [
  { label: "Website", href: "/", icon: Globe },
  { label: "Video Guides", href: "https://youtube.com", icon: PlayCircle },
  { label: "Share", href: "/#download-and-install", icon: Share2 },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="border-t border-slate-200/80 bg-white text-[#1E1E1C]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-6 text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-display text-2xl font-bold tracking-tight text-[#1E1E1C]"
            >
              <span>Duolingo</span>
              <span className="text-[#58CC02]">Plus</span>
            </Link>

            <p className="mt-3 max-w-md text-[13.5px] leading-[1.72] text-[#5C5B58]">
              Learn languages with short daily lessons, offline practice,
              ad-free study tips, installation steps, and release notes for
              Android learners.
            </p>
          </div>

          {/* Information & Legal Pages + Social Icons */}
          <div className="md:col-span-6 text-left md:flex md:flex-col md:items-end">
            <div className="w-full md:max-w-xs">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#46A302] uppercase">
                Information & Legal
              </p>
              <ul className="mt-4 space-y-2.5">
                {legalAndInfoLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[13.5px] font-medium text-[#5C5B58] transition-colors hover:text-[#46A302]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-[#FAFAFA] text-[#5C5B58] transition-all hover:border-[#58CC02] hover:bg-[#58CC02]/10 hover:text-[#46A302]"
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Line */}
        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200/70 pt-6 text-left sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[#7A7975]">
            © {year} Duolingo Plus Guide. All rights reserved.
          </p>
          <p className="text-[12px] text-[#8E8D88]">
            For informational purposes only. All trademarks belong to their
            respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}