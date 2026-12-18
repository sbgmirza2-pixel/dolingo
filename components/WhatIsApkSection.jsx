"use client";

import { motion } from "framer-motion";
import TableOfContents from "./TableOfContents";

export default function WhatIsApkSection() {
  return (
    <section id="what-is-duolingo-plus-apk" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="text-left lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.25 }}
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#1E1E1C] sm:text-4xl"
            >
              What Is <span className="text-[#58CC02]">Duolingo Plus</span> APK?
            </motion.h2>
              <div className="mt-2 h-[3px] w-14 bg-[#58CC02]" />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.25, delay: 0.06 }}
              className="mt-5 max-w-2xl space-y-4 text-[15.5px] font-normal leading-[1.75] tracking-[-0.005em] text-[#5C5B58] sm:text-[16.5px]"
            >
              <p>
                Duolingo Plus is a popular app that people use to learn a new
                language. It comes with different features that people can use
                while learning. You can remove ads and also study lessons
                offline. These features are available with a subscription plan.
                But with apk file, you can get multiple features without paying.
              </p>

              <p>
                The app is like a small class on your phone that you can use
                every day. First, you pick a language and set a goal. Then you
                start moving through a path of short lessons. Each lesson has a
                few new words and lines that you can learn as you go.
              </p>

              <p>
                You also get points called XP when you complete lessons. A daily
                streak counts how many days you keep practicing without a break.
                Leaderboards show your score and let you see how other learners
                are doing. There are also courses for Chess, Math and Music, along
                with the language options.
              </p>
            </motion.div>
          </div>

          {/* Right Table of Contents Sidebar */}
          <div className="lg:col-span-4 lg:pl-6">
            <TableOfContents defaultActive="what-is-duolingo-plus-apk" />
          </div>
        </div>
      </div>
    </section>
  );
}