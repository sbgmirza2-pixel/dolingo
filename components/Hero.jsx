"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download, BookOpen, Globe, Ban, WifiOff } from "lucide-react";
import SharePopover from "./SharePopover";

const highlights = [
  {
    icon: Globe,
    title: "40+ Languages",
    subtitle: "Learn popular languages",
  },
  {
    icon: Ban,
    title: "No Ads",
    subtitle: "Learn without distractions",
  },
  {
    icon: WifiOff,
    title: "Works Offline",
    subtitle: "Lessons anytime, anywhere",
  },
];

export default function Hero() {
  return (
    <section className="overflow-x-clip bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:py-14">
        <div className="max-w-3xl text-left">
          {/* Fraunces Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 }}
            className="font-display text-[34px] font-bold leading-[1.1] tracking-tight text-[#1E1E1C] sm:text-5xl lg:text-[54px]"
          >
            Duolingo <span className="text-[#58CC02]">Plus</span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 max-w-2xl text-[14.5px] font-normal leading-[1.7] tracking-[-0.005em] text-[#5C5B58] sm:mt-5 sm:text-[16.5px] sm:leading-[1.72]"
          >
            Duolingo Plus is a language learning app that people can use on
            Android phones. It offers Spanish, French, English and many other
            languages through small lessons. You practice by reading,
            listening, speaking and writing. All language courses are free,
            but users also get ads and some limits while using them. Super
            Duolingo is another option for those who want to learn without
            ads. It makes it easier to learn a new language as part of your
            daily routine.
          </motion.p>

          {/* Action Buttons + Share Popover */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-3.5"
          >
            <div className="flex w-full items-center gap-2.5 sm:w-auto sm:gap-3.5">
              <Link
                href="/download"
                className="inline-flex flex-1 touch-manipulation items-center justify-center gap-2 rounded-lg bg-[#58CC02] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_#46A302] transition hover:bg-[#61E002] active:translate-y-0.5 active:shadow-none sm:flex-initial sm:px-5 sm:text-[15px]"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download Now
              </Link>

              <div className="shrink-0 sm:hidden">
                <SharePopover align="left" />
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <Link
                href="#download-and-install"
                className="inline-flex flex-1 touch-manipulation items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E1E1C] shadow-[0_3px_0_#E2E8F0] transition hover:bg-slate-50 active:translate-y-0.5 active:shadow-none sm:flex-initial sm:px-5 sm:text-[15px]"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-[#58CC02]" />
                Installation Guide
              </Link>

              <div className="hidden sm:inline-flex">
                <SharePopover align="left" />
              </div>
            </div>
          </motion.div>

          {/* Compact & Subtle Feature Strip */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 grid max-w-2xl grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 sm:pt-5"
          >
            {highlights.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-2.5 sm:gap-2">
                <Icon className="h-4 w-4 shrink-0 stroke-[2.2] text-[#58CC02] sm:h-3.5 sm:w-3.5" />
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#1E1E1C]">
                    {title}
                  </p>
                  <p className="text-[11px] font-normal text-[#7A7975]">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}