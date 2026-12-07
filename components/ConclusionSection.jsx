"use client";

import { motion } from "framer-motion";

const conclusionPoints = [
  "Learning a new language gets easier when you practice it a little every day.",
  "This app has short lessons, and users can see their progress while learning.",
  "With this app, you can learn without ads and use lessons offline as well.",
  "A few minutes each day can also help you learn more over time.",
  "Download and choose the language you want or start your first lesson with the Duolingo Plus app today.",
];

export default function ConclusionSection() {
  return (
    <section id="conclusion" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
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
            Conclusion
          </motion.h2>

          {/* Editorial Conclusion Card */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25, delay: 0.06 }}
            className="mt-6 max-w-2xl border-l-2 border-[#58CC02] bg-[#FAFDF8] px-5 py-6 sm:px-7 sm:py-7"
          >
            <p className="text-[13.5px] font-normal leading-[1.72] text-[#3F3E3B] sm:text-[14px]">
              Learning a new language gets easier when you practice it a little
              every day. This app has short lessons, and users can see their
              progress while learning. With this app, you can learn without ads
              and use lessons offline as well.
            </p>

            <p className="mt-4 text-[13.5px] font-normal leading-[1.72] text-[#5C5B58] sm:text-[14px]">
              A few minutes each day can also help you learn more over time.
              Download and choose the language you want or start your first
              lesson with the <span className="font-semibold text-[#1E1E1C]">Duolingo Plus</span>{" "}
              app today.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}