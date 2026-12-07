"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download, Sparkles, Globe, Ban, WifiOff } from "lucide-react";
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
    <section className="flex min-h-[calc(100vh-84px)] items-center bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-3xl text-left">
          {/* Fraunces Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 }}
            className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#1E1E1C] sm:text-5xl lg:text-[54px]"
          >
            Duolingo <span className="text-[#58CC02]">Plus</span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-5 max-w-2xl text-[15.5px] font-normal leading-[1.72] tracking-[-0.005em] text-[#5C5B58] sm:text-[16.5px]"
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
            className="mt-6 flex flex-wrap items-center justify-start gap-3.5"
          >
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#58CC02] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_#46A302] transition hover:bg-[#61E002] active:translate-y-0.5 active:shadow-none sm:text-[15px]"
            >
              <Download className="h-4 w-4" />
              Download Now
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E1E1C] shadow-[0_3px_0_#E2E8F0] transition hover:bg-slate-50 active:translate-y-0.5 active:shadow-none sm:text-[15px]"
            >
              <Sparkles className="h-4 w-4 text-[#58CC02]" />
              See Features
            </Link>

            <SharePopover align="left" />
          </motion.div>

          {/* Compact & Subtle Feature Strip */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-7 flex max-w-2xl flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 pt-5"
          >
            {highlights.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#58CC02]" />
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