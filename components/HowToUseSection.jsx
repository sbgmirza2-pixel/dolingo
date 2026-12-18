"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Languages,
  Target,
  PlayCircle,
  Flame,
  RotateCcw,
  WifiOff,
} from "lucide-react";

const usageSteps = [
  {
    number: "01",
    icon: Smartphone,
    title: "Open the App",
    description:
      "After downloading, open the app on your device. If you are a new user, first create your account to access all features of the app.",
  },
  {
    number: "02",
    icon: Languages,
    title: "Pick Your Language",
    description:
      "It offers you different choices when learning a language. Easily choose one now, and pick another course later.",
  },
  {
    number: "03",
    icon: Target,
    title: "Set a Daily Goal",
    description:
      "You can set a daily big or small goal according to your choice. This feature helps you start with a goal that is easy for you to follow.",
  },
  {
    number: "04",
    icon: PlayCircle,
    title: "Start a Lesson",
    description:
      "Lessons are something people open from their path. They click the first lesson, and then read, listen, speak and type their answers.",
  },
  {
    number: "05",
    icon: Flame,
    title: "Build Your Streak",
    description:
      "Most learners also pay attention to their daily streak. It grows when they practice and finish at least one lesson every day.",
  },
  {
    number: "06",
    icon: RotateCcw,
    title: "Practice Your Mistakes",
    description:
      "Duolingo Plus mistake review shows tricky words for practice section. You can check them again and again.",
  },
  {
    number: "07",
    icon: WifiOff,
    title: "Study Offline",
    description:
      "It allows you to study offline, and not only when the internet is available or weak. Just open the app and open your saved lessons folder.",
  },
];

export default function HowToUseSection() {
  return (
    <section id="how-to-use" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        {/* Left-Aligned Column with Right Breathing Margin */}
        <div className="max-w-3xl text-left">
          {/* Fraunces Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25 }}
            className="font-display text-3xl font-bold leading-tight tracking-tight text-[#1E1E1C] sm:text-4xl"
          >
            How to Use <span className="text-[#58CC02]">Duolingo Plus</span> App
            on Android
          </motion.h2>
          <div className="mt-2 h-[3px] w-14 bg-[#58CC02]" />

          {/* 2-Column Editorial Usage Grid */}
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
            {usageSteps.map(
              ({ number, icon: Icon, title, description }, index) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(index * 0.04, 0.2),
                  }}
                  className="border-b border-slate-200/80 pb-7 text-left"
                >
                  {/* Top Row: Green Icon Left, Number Right */}
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 shrink-0 stroke-[2] text-[#46A302]" />
                    <span className="text-[11px] font-medium tracking-wider text-[#9C9A94]">
                      {number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="mt-3 text-[15px] font-bold tracking-tight text-[#1E1E1C]">
                    {title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-2 text-[13.5px] font-normal leading-[1.7] text-[#5C5B58]">
                    {description}
                  </p>
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}