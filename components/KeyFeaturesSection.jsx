"use client";

import { motion } from "framer-motion";
import {
  Ban,
  Zap,
  WifiOff,
  RotateCcw,
  Trophy,
  Video,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Ban,
    title: "No Ads",
    description:
      "Sometimes ads appear on the screen when you are using the app. They can also disturb you while doing lessons. The unlocked premium plan removes these ads. You can finish one lesson and go to the next one without ads showing in between. This way, you can keep doing your lessons without stopping again and again.",
  },
  {
    number: "02",
    icon: Zap,
    title: "Unlimited Energy",
    description:
      "Users get a Duolingo Plus unlimited Legendary for lessons. The premium unlocked version lets you keep practicing without having to worry about the energy getting low. You can spend more time on lessons, even on a lazy Sunday. Getting a few answers wrong does not stop you from continuing your learning.",
  },
  {
    number: "03",
    icon: WifiOff,
    title: "Offline Lessons",
    description:
      "Weak internet on a train or bus can be an issue when you want to study. You can still use some lessons without a live connection. Just open the app online first and let the lessons load. After that, you can do your lessons while travelling.",
  },
  {
    number: "04",
    icon: RotateCcw,
    title: "Mistake Practice",
    description:
      "Everyone forgets words sometimes, and there are also words that take time to learn. Duolingo Plus free trial saves the mistakes you make for another practice session. You can open those questions again and give them another try. Some words need more practice before you can remember them easily.",
  },
  {
    number: "05",
    icon: Trophy,
    title: "Legendary Levels",
    description:
      "Even when you finish a unit, there are still more levels waiting for you. Legendary levels have harder tasks, and you get fewer clues in them. Users can try these levels again whenever they want. Passing them is also a way to see how your vocabulary and grammar skills are getting better.",
  },
  {
    number: "06",
    icon: Video,
    title: "Video Calls",
    description:
      "Lily is a Duolingo character who talks to you through video calls. You listen to what she says and answer her in your own words. You can also use these calls when you want to practice speaking. It gives you a chance to speak during your lessons. This feature works in multiple courses.",
  },
];

export default function KeyFeaturesSection() {
  return (
    <section id="key-features" className="bg-white">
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
  Key Features of <span className="text-[#58CC02]">Duolingo Plus</span> App
</motion.h2>
      <div className="mt-2 h-[3px] w-14 bg-[#58CC02]" />
          {/* 2-Column Compact Grid with Clean Padding & Bottom Borders */}
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
            {features.map(({ number, icon: Icon, title, description }, index) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.04, 0.2) }}
                className="border-b border-slate-200/80 pb-7 text-left"
              >
                {/* Top Row: Green Icon Left, Number Right */}
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 shrink-0 stroke-[2] text-[#46A302]" />
                  <span className="text-[11px] font-medium tracking-wider text-[#9C9A94]">
                    {number}
                  </span>
                </div>

                {/* Feature Title */}
                <h3 className="mt-3 text-[15px] font-bold tracking-tight text-[#1E1E1C]">
                  {title}
                </h3>

                {/* Feature Copy */}
                <p className="mt-2 text-[13.5px] font-normal leading-[1.7] text-[#5C5B58]">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}